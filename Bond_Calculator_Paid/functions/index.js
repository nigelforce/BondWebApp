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

function addAnalytics(page) {
  const analytics = `  <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZJJEQ6PFFH"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag("js", new Date());
    gtag("config", "G-ZJJEQ6PFFH");

    document.addEventListener("submit", function (event) {
      if (event.target?.id !== "bond-form") return;
      window.setTimeout(function () {
        const result = document.getElementById("current-result");
        const error = document.getElementById("error");
        if (result && !result.hidden && error?.hidden) {
          gtag("event", "calculation_completed");
        }
      }, 0);
    }, true);

    document.addEventListener("click", function (event) {
      const id = event.target?.closest("button")?.id;
      if (id === "save") gtag("event", "scenario_saved");
      if (id === "remove") gtag("event", "scenario_removed");
      if (id === "refresh") gtag("event", "rates_refresh_requested");
    });
  </script>
`;
  return page.replace("</head>", analytics + "</head>");
}


function addInstallOption(page) {
  const installScript = `
  <style>
    #install-bondclarity {
      position: fixed; right: 16px; bottom: 16px; z-index: 9999;
      min-height: 48px; padding: 10px 16px; border: 0; border-radius: 999px;
      background: #a64f3c; color: #fff; font: 650 15px system-ui, sans-serif;
      box-shadow: 0 4px 18px #302c2930; cursor: pointer;
    }
    #install-bondclarity[hidden] { display: none; }
  </style>
  <button id="install-bondclarity" type="button">Install BondClarity</button>
  <script>
    (() => {
      let installPrompt = null;
      const button = document.getElementById("install-bondclarity");
      if (!button) return;

      window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        installPrompt = event;
        button.hidden = false;
      });

      window.addEventListener("appinstalled", () => {
        installPrompt = null;
        button.hidden = true;
      });

      button.addEventListener("click", async () => {
        if (installPrompt) {
          installPrompt.prompt();
          await installPrompt.userChoice;
          installPrompt = null;
          return;
        }
        const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
        alert(isIOS
          ? 'To install BondClarity: tap Share, then "Add to Home Screen".'
          : 'To install BondClarity, open your browser menu and choose "Install app" or "Add to Home screen".');
      });

      if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
          navigator.serviceWorker.register("/service-worker.js").catch(() => {});
        });
      }
    })();
  </script>`;
  return page.replace("</body>", installScript + "</body>");
}

const freeCalculator = addInstallOption(addAnalytics(addAmortisation(calculator)));
const headers = {
  "Cache-Control": "public, max-age=300, s-maxage=300",
  "Content-Type": "text/html; charset=utf-8",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
};

export function onRequestGet() {
  return new Response(freeCalculator, { headers });
}
