import { resendCode } from "../lib/admin-resend.js";

const firebaseKey = "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo";
const productionOrigin = "https://bond-calculator-sa-paid.pages.dev";

const reply = (body, status = 200) => Response.json(body, {
  status,
  headers: { "Cache-Control": "private, no-store" },
});

export async function onRequestPost({ request, env }) {
  if (new URL(request.url).origin !== productionOrigin ||
      request.headers.get("Origin") !== productionOrigin) {
    return reply({ message: "Open the paid site to use the admin panel." }, 403);
  }

  const adminUid = env.ADMIN_FIREBASE_UID?.trim();
  if (!adminUid || !env.BUYER_ACCESS) {
    return reply({ message: "The admin panel is not configured." }, 503);
  }

  const token = request.headers.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!token || token.length > 8192) {
    return reply({ message: "Sign in to continue." }, 401);
  }

  try {
    const response = await fetch(
      "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + firebaseKey,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: token }),
        signal: AbortSignal.timeout(8000),
      }
    );
    if (response.status === 400 || response.status === 401) {
      return reply({ message: "Your sign-in session expired. Sign in again." }, 401);
    }
    if (!response.ok) throw new Error("Firebase lookup failed");

    const user = (await response.json()).users?.[0];
    if (!user?.emailVerified || user.disabled || user.localId !== adminUid) {
      return reply({ message: "This account does not have admin access." }, 403);
    }

    if (request.headers.get("Content-Type")?.startsWith("application/json")) {
      const input = await request.json().catch(() => null);
      if (input?.action !== "resend") return reply({ message: "Invalid admin action." }, 400);
      return await resendCode(input, env, user.localId, reply);
    }

    const db = env.BUYER_ACCESS;
    const [summary, recent] = await db.batch([
      db.prepare(`
        SELECT COUNT(*) AS total, COUNT(paid_at) AS confirmed
        FROM test_checkout
      `),
      db.prepare(`
        SELECT reference, email, paid_at, created_at
        FROM test_checkout
        ORDER BY created_at DESC, reference DESC
        LIMIT 50
      `),
    ]);

    return reply({ summary: summary.results[0], payments: recent.results });
  } catch {
    return reply({ message: "The admin request could not be completed. Try again shortly." }, 502);
  }
}
