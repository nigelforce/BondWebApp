const byId = id => document.getElementById(id);
const status = byId("status");
const form = byId("signin");
const dashboard = byId("dashboard");
const refresh = byId("refresh");
const signOutButton = byId("signout");
const rows = byId("payments");
const dateTime = new Intl.DateTimeFormat("en-ZA", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Johannesburg",
});

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value.replace(" ", "T") + "Z");
  return Number.isNaN(date.getTime()) ? value : dateTime.format(date);
}

function render({ summary, payments }, resend) {
  byId("total").textContent = summary.total;
  byId("confirmed").textContent = summary.confirmed;
  byId("unconfirmed").textContent = summary.total - summary.confirmed;
  byId("count").textContent = payments.length
    ? "Showing " + payments.length + " of " + summary.total + " checkouts."
    : "No test checkouts recorded yet.";
  byId("table-scroll").hidden = payments.length === 0;
  rows.replaceChildren(...payments.map(payment => {
    const row = document.createElement("tr");
    for (const value of [
      payment.reference, payment.email, payment.paid_at ? "Confirmed" : "Unconfirmed",
      formatDate(payment.created_at), formatDate(payment.paid_at),
      payment.owner_uid ?? "—", payment.paid_at ? payment.blocked_attempts : "—",
    ]) {
      row.insertCell().textContent = value;
    }
    const action = row.insertCell();
    if (payment.paid_at) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary";
      button.textContent = "Resend code";
      button.setAttribute("aria-label", "Resend code by email for " + payment.reference);
      button.addEventListener("click", () => resend(payment, button));
      action.append(button);
    }
    return row;
  }));
  dashboard.hidden = false;
}

async function start() {
  const [{ initializeApp }, firebase] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"),
  ]);
  const app = initializeApp({
    apiKey: "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo",
    authDomain: "bond-calculator-sa.firebaseapp.com",
    projectId: "bond-calculator-sa",
    appId: "1:828650148190:web:5a15da5d2b116b72bcbfcf",
  }, "bond-admin");
  const auth = firebase.initializeAuth(app, { persistence: firebase.inMemoryPersistence });
  const submit = form.querySelector("button");

  async function resend(payment, button) {
    const user = auth.currentUser;
    if (!user || !window.confirm("Email the existing test code to " + payment.email + "?")) return;
    button.disabled = true;
    refresh.disabled = true;
    status.textContent = "Requesting access-code email…";
    try {
      const token = await user.getIdToken();
      if (auth.currentUser !== user) return;
      const response = await fetch("/api/admin-payments", {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ action: "resend", reference: payment.reference }),
        cache: "no-store",
      });
      const result = await response.json();
      if (auth.currentUser === user) status.textContent = result.message;
    } catch {
      if (auth.currentUser === user) {
        status.textContent = "Email status is unknown. Check the email provider before retrying.";
      }
    } finally {
      button.disabled = false;
      refresh.disabled = false;
    }
  }

  async function loadPayments(user) {
    const token = await user.getIdToken();
    const response = await fetch("/api/admin-payments", {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
      cache: "no-store",
    });
    const result = await response.json();
    if (user !== auth.currentUser) return;
    if (!response.ok) {
      dashboard.hidden = true;
      rows.replaceChildren();
      if (response.status === 401 || response.status === 403) {
        await firebase.signOut(auth);
        form.hidden = false;
        signOutButton.hidden = true;
      }
      status.textContent = result.message;
      return;
    }
    render(result, resend);
    status.textContent = "";
  }

  async function refreshPayments() {
    refresh.disabled = true;
    status.textContent = "Loading test payments…";
    try {
      await loadPayments(auth.currentUser);
    } catch {
      dashboard.hidden = true;
      rows.replaceChildren();
      status.textContent = "Payment records could not be loaded. Sign out and try again.";
    } finally {
      refresh.disabled = false;
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    submit.disabled = true;
    status.textContent = "Signing in…";
    const password = byId("password");
    try {
      await firebase.signInWithEmailAndPassword(auth, byId("email").value.trim(), password.value);
      form.hidden = true;
      signOutButton.hidden = false;
      await refreshPayments();
    } catch {
      status.textContent = "Sign-in failed. Check your email and password.";
    } finally {
      password.value = "";
      submit.disabled = false;
    }
  });

  refresh.addEventListener("click", refreshPayments);
  signOutButton.addEventListener("click", async () => {
    dashboard.hidden = true;
    rows.replaceChildren();
    try {
      await firebase.signOut(auth);
      signOutButton.hidden = true;
      form.hidden = false;
      status.textContent = "Signed out.";
    } catch {
      status.textContent = "Sign-out failed. Try again.";
    }
  });
  form.hidden = false;
  status.textContent = "";
}

start().catch(() => {
  status.textContent = "Admin sign-in could not load. Reload the page to try again.";
});
