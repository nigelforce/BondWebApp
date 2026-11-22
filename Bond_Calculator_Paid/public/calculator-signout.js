import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const auth = getAuth(initializeApp({
  apiKey: "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo",
  authDomain: "bond-calculator-sa.firebaseapp.com",
  projectId: "bond-calculator-sa",
  appId: "1:828650148190:web:5a15da5d2b116b72bcbfcf",
}));
const button = document.getElementById("calculator-signout");
button.disabled = false;
button.addEventListener("click", async () => {
  button.disabled = true;
  try {
    await signOut(auth);
    location.replace("/account");
  } catch {
    document.getElementById("signout-status").textContent = "Could not sign out. Please try again.";
    button.disabled = false;
  }
});
window.addEventListener("pageshow", event => {
  if (event.persisted) location.replace("/account");
});
