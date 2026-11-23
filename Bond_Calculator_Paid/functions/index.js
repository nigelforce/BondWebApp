import { calculator } from "../calculator-page.js";

function addAmortisation(page) {
  return page.replace(
    '    function renderResults() {',
    `    function renderAmortisation() {
      byId("amortisation-schedule")?.remove();
      if (!current) return;

      const { principal, payment, months } = calculate(current);
      const monthlyRate = current.rate / 1200;
      const panel = document.createElement("section");
      panel.id = "amortisation-schedule";
      panel.innerHTML = \`
        <details>
          <summary>View amortisation schedule</summary>
          <p class="note">Includes your extra monthly payment. Assumes a constant interest rate and excludes fees.</p>
          <div role="region" aria-label="Amortisation schedule" tabindex="0"
               style="overflow:auto;max-height:24rem">
            <table style="width:100%;white-space:nowrap;text-align:right">
              <thead style="position:sticky;top:0;z-index:1;background:#fffdfa"><tr>
                <th scope="col">Month</th>
                <th scope="col">Payment</th>
                <th scope="col">Principal</th>
                <th scope="col">Interest</th>
                <th scope="col">Balance</th>
              </tr></thead>
              <tbody></tbody>
            </table>
          </div>
        </details>\`;

      const body = panel.querySelector("tbody");
      let balance = principal;
      for (let month = 1; month <= months; month++) {
        const interest = balance * monthlyRate;
        const amountDue = balance + interest;
        const instalment = month === months ? amountDue : Math.min(payment, amountDue);
        const principalPaid = instalment - interest;
        balance = amountDue - instalment;

        const row = body.insertRow();
        row.append(element("th", String(month)));
        row.firstElementChild.scope = "row";
        for (const amount of [instalment, principalPaid, interest, balance]) {
          row.insertCell().textContent = currency.format(amount);
        }
      }

      byId("current-result").parentElement.after(panel);
    }

    function renderResults() {
      renderAmortisation();`
  );
}

const paidCalculator = addAmortisation(calculator).replace(/<\/main>/i, `
  <button id="calculator-signout" type="button" class="secondary" disabled>Sign out</button>
  <p id="signout-status" role="status"></p>
  <footer style="text-align:center;margin:1.5rem 0;color:#5d5265">
  <div>Built by howard testlabs</div>
  <a href="mailto:howard.testlabs@proton.me">howard.testlabs@proton.me</a>
</footer>
  <script type="module" src="/calculator-signout.js"></script>
</main>`);

const origin = "https://bond-calculator-sa-paid.pages.dev";
const firebaseKey = "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo";
const encoder = new TextEncoder();
const headers = {
  "Cache-Control": "private, no-store",
  "Content-Type": "text/html; charset=utf-8",
  "Referrer-Policy": "same-origin",
  "X-Robots-Tag": "noindex",
};
const clearOldCookie = "__Host-bond-access=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0";

function accessError(message, status) {
  return new Response(`<!doctype html><html lang="en-ZA"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Calculator access | Bond Calculator SA</title>
<main><h1>Calculator access</h1><p>${message}</p><a href="/account">Return to your account</a></main></html>`, {
    status,
    headers,
  });
}

export function onRequestGet() {
  return new Response(null, {
    status: 303,
    headers: { ...headers, Location: "/account", "Set-Cookie": clearOldCookie },
  });
}

async function verifiedAccount(idToken) {
  const response = await fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + firebaseKey,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
      signal: AbortSignal.timeout(8000),
    }
  );
  if (response.status === 400 || response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new Error("Firebase lookup failed");
  const user = (await response.json()).users?.[0];
  return user?.emailVerified && !user.disabled && user.localId ? user.localId : null;
}

export async function onRequestPost({ request, env }) {
  if (new URL(request.url).origin !== origin || request.headers.get("Origin") !== origin) {
    return accessError("Open the paid calculator account page to continue.", 403);
  }
  const data = await request.formData().catch(() => null);
  const idToken = data?.get("idToken");
  const code = String(data?.get("code") ?? "").trim().toLowerCase();
  if (typeof idToken !== "string" || !idToken || idToken.length > 8192) {
    return accessError("Sign in with your verified buyer account to open the calculator.", 401);
  }
  if (!/^[a-f0-9]{64}$/.test(code)) {
    return accessError("Check your access code and try again.", 400);
  }

  try {
    const uid = await verifiedAccount(idToken);
    if (!uid) return accessError("Sign in with your verified buyer account to continue.", 401);

    const digest = await crypto.subtle.digest("SHA-256", encoder.encode(code));
    const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    const db = env.BUYER_ACCESS;
    const owner = await db.prepare(`
      SELECT checkout.reference, checkout.buyer_id
      FROM buyer_access AS access
      JOIN test_checkout AS checkout ON checkout.reference = access.payment_reference
      WHERE access.code_hash = ? AND checkout.paid_at IS NOT NULL
    `).bind(hash).first();

    if (owner?.buyer_id === uid) {
      return new Response(paidCalculator, { headers: { ...headers, "Set-Cookie": clearOldCookie } });
    }
    if (owner) {
      await db.prepare(`
        INSERT INTO access_owner_mismatches (payment_reference, attempted_uid)
        VALUES (?, ?)
        ON CONFLICT(payment_reference, attempted_uid) DO UPDATE SET
          attempts = attempts + 1, last_attempt_at = CURRENT_TIMESTAMP
      `).bind(owner.reference, uid).run();
    }
    return accessError("This code could not be used with the signed-in account.", 403);
  } catch {
    return accessError("Access is temporarily unavailable. Please try again.", 503);
  }
}
