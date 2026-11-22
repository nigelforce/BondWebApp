const encoder = new TextEncoder();
const hex = buffer => Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, "0")).join("");

export async function resendCode(input, env, adminUid, reply) {
  if (typeof input.reference !== "string" || !/^BOND-TEST-[a-f0-9-]{36}$/.test(input.reference)) {
    return reply({ message: "Select a valid test payment." }, 400);
  }

  const secret = env.PAYSTACK_TEST_SECRET_KEY;
  const apiKey = env.RESEND_API_KEY;
  const from = env.ACCESS_CODE_FROM_EMAIL;
  if (!secret?.startsWith("sk_test_") || !apiKey || !from) {
    return reply({ message: "Access-code email is not configured." }, 503);
  }

  const db = env.BUYER_ACCESS;
  const payment = await db.prepare(
    "SELECT buyer_id, email FROM test_checkout WHERE reference = ? AND paid_at IS NOT NULL"
  ).bind(input.reference).first();
  if (!payment) return reply({ message: "Only confirmed test payments can receive a code." }, 404);

  // Match the test checkout derivation and confirm that the original code is still registered.
  const key = await crypto.subtle.importKey(
    "raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const code = hex(await crypto.subtle.sign("HMAC", key, encoder.encode("bond-test-access:" + payment.buyer_id)));
  const hash = hex(await crypto.subtle.digest("SHA-256", encoder.encode(code)));
  const access = await db.prepare(`
    SELECT 1 FROM buyer_access AS access
    JOIN test_checkout AS checkout ON checkout.reference = access.payment_reference
    WHERE access.code_hash = ? AND checkout.buyer_id = ? AND checkout.paid_at IS NOT NULL
  `).bind(hash, payment.buyer_id).first();
  if (!access) return reply({ message: "The original access code is no longer registered." }, 409);

  const attempt = crypto.randomUUID();
  const claim = await db.prepare(`
    INSERT INTO admin_code_resends (id, reference, buyer_id, admin_uid)
    SELECT ?, ?, ?, ?
    WHERE NOT EXISTS (
      SELECT 1 FROM admin_code_resends
      WHERE buyer_id = ? AND requested_at > datetime('now', '-1 minute')
    )
  `).bind(attempt, input.reference, payment.buyer_id, adminUid, payment.buyer_id).run();
  if (claim.meta.changes !== 1) {
    return reply({ message: "A resend was already requested. Wait one minute before trying again." }, 429);
  }

  let outcome = "unknown";
  let providerId = null;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "Idempotency-Key": "bond-access-" + attempt,
      },
      body: JSON.stringify({
        from,
        to: [payment.email],
        subject: "Your Bond Calculator SA test access code",
        text: "Here is your existing test access code:\n\n" + code +
          "\n\nOpen https://bond-calculator-sa-paid.pages.dev/ to use it. Keep your code private.",
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok) {
      const result = await response.json();
      if (typeof result.id === "string" && result.id) {
        providerId = result.id;
        outcome = "accepted";
      }
    } else if (response.status >= 400 && response.status < 500) {
      outcome = "rejected";
    }
  } catch {
    // A timeout can occur after the email provider accepted the message.
  }

  try {
    await db.prepare("UPDATE admin_code_resends SET outcome = ?, provider_id = ? WHERE id = ?")
      .bind(outcome, providerId, attempt).run();
  } catch {
    const message = outcome === "accepted"
      ? "Email accepted for delivery. The audit record could not be updated."
      : "Delivery status could not be logged. Check the email provider before retrying.";
    return reply({ message }, outcome === "accepted" ? 200 : 502);
  }
  if (outcome === "accepted") return reply({ message: "Email accepted for delivery." });
  if (outcome === "rejected") return reply({ message: "The email provider rejected the resend." }, 502);
  return reply({ message: "Email status is unknown. Check the email provider before retrying." }, 502);
}
