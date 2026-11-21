const origin = "https://bond-calculator-sa-paid.pages.dev";
const firebaseKey = "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo";
const amount = 2500;
const currency = "ZAR";
const headers = { "Cache-Control": "private, no-store" };
const bytes = value => new TextEncoder().encode(value);
const hex = buffer => [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, "0")).join("");
const reply = (value, status = 200) => Response.json(value, { status, headers });

async function lookupBuyer(token) {
  const response = await fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + firebaseKey,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: token }),
      signal: AbortSignal.timeout(8000),
    }
  );
  if (!response.ok) return null;
  return (await response.json()).users?.[0] ?? null;
}

async function paystack(secret, path, body) {
  const response = await fetch("https://api.paystack.co/transaction/" + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: "Bearer " + secret, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10000),
  });
  const result = await response.json();
  if (!response.ok || result.status !== true) throw new Error("Paystack request failed");
  return result.data;
}

async function accessCode(secret, buyerId) {
  const key = await crypto.subtle.importKey("raw", bytes(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, bytes("bond-test-access:" + buyerId)));
}

export async function onRequestPost({ request, env }) {
  if (request.headers.get("Origin") !== origin || new URL(request.url).origin !== origin) {
    return reply({ message: "Open the main paid account page to test checkout." }, 403);
  }
  const secret = env.PAYSTACK_TEST_SECRET_KEY;
  const tester = env.PAYSTACK_TEST_EMAIL?.trim().toLowerCase();
  if (!secret?.startsWith("sk_test_") || !tester) {
    return reply({ message: "Test checkout is unavailable." }, 503);
  }
  const token = request.headers.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!token || token.length > 8192) return reply({ message: "Sign in again to continue." }, 401);

  try {
    const buyer = await lookupBuyer(token);
    if (!buyer?.emailVerified || !buyer.localId || buyer.email?.toLowerCase() !== tester) {
      return reply({ message: "Test checkout is limited to the authorised verified email." }, 403);
    }
    const input = await request.json().catch(() => null);
    if (!["start", "verify"].includes(input?.action)) return reply({ message: "Invalid checkout request." }, 400);
    const db = env.BUYER_ACCESS;
    const paid = await db.prepare("SELECT reference FROM test_checkout WHERE buyer_id = ? AND paid_at IS NOT NULL LIMIT 1")
      .bind(buyer.localId).first();
    if (paid) return reply({ code: await accessCode(secret, buyer.localId), reference: paid.reference });

    if (input.action === "start") {
      const reference = "BOND-TEST-" + crypto.randomUUID();
      await db.prepare("INSERT INTO test_checkout (reference, buyer_id, email) VALUES (?, ?, ?)")
        .bind(reference, buyer.localId, buyer.email).run();
      const data = await paystack(secret, "initialize", {
        email: buyer.email, amount: String(amount), currency, reference,
        callback_url: origin + "/account",
        channels: ["card"],
      });
      const checkout = new URL(data.authorization_url);
      if (data.reference !== reference || checkout.origin !== "https://checkout.paystack.com") {
        throw new Error("Invalid checkout response");
      }
      return reply({ checkout: checkout.href, reference });
    }

    if (typeof input.reference !== "string" || !/^BOND-TEST-[a-f0-9-]{36}$/.test(input.reference)) {
      return reply({ message: "A test payment reference is required." }, 400);
    }
    const order = await db.prepare("SELECT reference, email FROM test_checkout WHERE reference = ? AND buyer_id = ?")
      .bind(input.reference, buyer.localId).first();
    if (!order) return reply({ message: "That payment does not belong to this account." }, 404);

    const data = await paystack(secret, "verify/" + encodeURIComponent(order.reference));
    if (data.status !== "success") return reply({ message: "Payment is not confirmed yet." }, 409);
    if (data.domain !== "test" || data.reference !== order.reference || data.amount !== amount ||
        data.currency !== currency || data.customer?.email?.toLowerCase() !== order.email.toLowerCase()) {
      return reply({ message: "Payment details did not match this test order." }, 409);
    }

    const code = await accessCode(secret, buyer.localId);
    const hash = hex(await crypto.subtle.digest("SHA-256", bytes(code)));
    await db.batch([
      db.prepare("INSERT INTO buyer_access (code_hash, payment_reference) VALUES (?, ?) ON CONFLICT(code_hash) DO NOTHING")
        .bind(hash, order.reference),
      db.prepare("UPDATE test_checkout SET paid_at = CURRENT_TIMESTAMP WHERE reference = ? AND paid_at IS NULL")
        .bind(order.reference),
    ]);
    return reply({ code, reference: order.reference });
  } catch {
    return reply({ message: "Checkout could not be completed. Please try again." }, 502);
  }
}
