import { calculator } from "../calculator-page.js";

const cookie = "__Host-bond-access";
const tokenPattern = /^[a-f0-9]{64}$/;
const headers = {
  "Cache-Control": "private, no-store",
  "Content-Type": "text/html; charset=utf-8",
  "Referrer-Policy": "same-origin",
  "X-Robots-Tag": "noindex",
};

function accessPage(error = "") {
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icons/bond-180.png">
<title>Bond Calculator SA</title>
<style>
body{font:1rem system-ui,sans-serif;background:#f5f0fa;color:#281d34;margin:0;padding:1.25rem}
main{max-width:28rem;margin:10vh auto;background:white;padding:1.5rem;border-radius:1rem}
input,button{box-sizing:border-box;width:100%;font:inherit;padding:.75rem;margin:.4rem 0;border-radius:.5rem}
input{border:1px solid #786887}button{background:#5a3e73;color:white;border:0;cursor:pointer}
</style><style>
body {
  background: #f7f3ed;
  color: #302c29;
}
main {
  background: #fffdfa;
  border-color: #ded6cc;
}
input {
  background: #fffcf8;
  color: #302c29;
  border: 1px solid #ded6cc;
}
button {
  background: #a64f3c;
  color: white;
  border: 1px solid #a64f3c;
}
input:focus {
  outline: 3px solid #f3e4dc;
  border-color: #a64f3c;
}
</style><main><h1>Bond Calculator SA</h1>
<p>Enter the access code you received after your R25 EFT was confirmed. You can use the same code on another device.</p>
${error ? `<p role="alert">${error}</p>` : ""}
<form action="/" method="post">
<label for="code">Access code</label>
<input id="code" name="code" type="password" maxlength="64" required autocapitalize="off" spellcheck="false">
<button type="submit">Open calculator</button></form></main></html>`;
}

async function authorized(database, token) {
  if (!tokenPattern.test(token)) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  return Boolean(await database.prepare("SELECT 1 FROM buyer_access WHERE code_hash = ?")
    .bind(hash).first());
}

export async function onRequestGet({ request, env }) {
  const stored = request.headers.get("Cookie")?.match(/(?:^|;\s*)__Host-bond-access=([^;]*)/)?.[1] ?? "";
  try {
    return new Response(await authorized(env.BUYER_ACCESS, stored) ? calculator : accessPage(), { headers });
  } catch {
    return new Response(accessPage("Access is temporarily unavailable. Please try again."), { status: 503, headers });
  }
}

export async function onRequestPost({ request, env }) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) {
    return new Response(null, { status: 403, headers });
  }
  const data = await request.formData().catch(() => null);
  const token = String(data?.get("code") ?? "").trim().toLowerCase();
  try {
    if (!(await authorized(env.BUYER_ACCESS, token))) {
      return new Response(accessPage("That access code did not match. Check it and try again."), { status: 401, headers });
    }
    return new Response(null, {
      status: 303,
      headers: {
        ...headers,
        Location: "/",
        "Set-Cookie": `${cookie}=${token}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=2592000`,
      },
    });
  } catch {
    return new Response(accessPage("Access is temporarily unavailable. Please try again."), { status: 503, headers });
  }
}



