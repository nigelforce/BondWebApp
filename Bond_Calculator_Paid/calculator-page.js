<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f7f3ed">
  <link rel="manifest" href="./manifest.webmanifest">
  <link rel="apple-touch-icon" href="./icons/bond-180.png">
  <title>BondClarity</title>
  <style>
    * { box-sizing: border-box; }
    [hidden] { display: none !important; }
    body {
      margin: 0;
      background: #f7f3ed;
      color: #302c29;
      font: 16px/1.5 system-ui, sans-serif;
    }
    main { max-width: 760px; margin: auto; padding: clamp(16px, 5vw, 40px) 14px; }
    h1, h2 { margin: 0; line-height: 1.2; }
    h1 { margin-bottom: 20px; font-size: clamp(1.8rem, 7vw, 2.6rem); letter-spacing: -.035em; }
    h2 { font-size: 1.15rem; }
    section, form, article {
      margin: 0 0 16px;
      padding: clamp(16px, 4vw, 24px);
      border: 1px solid #ded6cc;
      border-radius: 18px;
      background: #fffdfa;
    }
    .grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
    .results { align-items: start; gap: 0 14px; }
    label { display: block; font-weight: 650; }
    input, button, select { font: inherit; min-height: 48px; border-radius: 10px; }
    select { display: block; width: 100%; margin-top: 6px; padding: 9px 12px; border: 1px solid #8a7c70; background: #fffcf8; color: inherit; }
    input {
      display: block;
      width: 100%;
      margin-top: 6px;
      padding: 9px 12px;
      border: 1px solid #8a7c70;
      background: #fffcf8;
      color: inherit;
    }
    button {
      padding: 8px 14px;
      border: 1px solid #a64f3c;
      background: #a64f3c;
      color: white;
      font-weight: 650;
      cursor: pointer;
    }
    button:disabled { opacity: .55; cursor: default; }
    .secondary { background: #fffdfa; color: #a64f3c; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    #bond-form h2 { margin-bottom: 16px; }
    #bond-form button { width: 100%; margin-top: 8px; }
    .prime-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
    #bond-form .prime-options button { padding-inline: 4px; }
    .prime-options button[aria-pressed="true"] { background: #f3e4dc; }
    #prime-adjustment { margin-top: 10px; }
    #bond-form button[type="submit"] { margin-top: 18px; }
    #rates { margin-top: 14px; }
    #rates > div { padding: 10px 12px; border-radius: 10px; background: #f7f3ed; }
    .note, small { color: #6b5f55; }
    .note { font-size: .875rem; }
    section .note, #error { margin-bottom: 0; }
    #status:empty { display: none; }
    #scenario-actions { margin-bottom: 16px; }
    #comparison { background: #f3e4dc; }
    #error { color: #a32424; }
    article { overflow-wrap: anywhere; scroll-margin-top: 14px; }
    dl, ul { margin-bottom: 0; }
    dt { margin-top: 9px; }
    dd { margin: 0; font-weight: 700; font-variant-numeric: tabular-nums; }
    .repayment {
      margin: 0 0 14px;
      padding: 12px 14px;
      border-radius: 12px;
      background: #f3e4dc;
      color: #a64f3c;
    }
    .repayment dt { margin: 0; }
    .repayment dd { font-size: clamp(1.55rem, 6vw, 2.15rem); line-height: 1.25; }
    :focus-visible, #current-result:focus { outline: 3px solid #a64f3c; outline-offset: 3px; }
    a { color: #a64f3c; }
    @media (min-width: 600px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 599px) {
      .actions button { flex: 1 1 100%; }
    }
  
/* BondClarity design preview */
:root { --accent:#a64f3c; --accent-soft:#f3e4dc; --ink:#302c29; }
body { background:#f7f3ed; color:var(--ink); font-family:Inter,ui-sans-serif,system-ui,sans-serif; }
main { max-width:960px; padding:24px 20px 40px; }
.brand { display:flex; align-items:center; gap:10px; font-weight:750; font-size:20px; letter-spacing:-.6px; padding-bottom:24px; border-bottom:1px solid #ded6cc; }
.brand-mark { display:grid; place-items:center; width:36px; height:36px; background:var(--accent); color:white; border-radius:12px; font-size:19px; }
.preview-tag { margin-left:auto; font-size:11px; font-weight:650; letter-spacing:.05em; color:#814331; background:#f3e4dc; padding:5px 9px; border-radius:20px; }
.hero { margin:30px 0 24px; }
.eyebrow { color:#814331; font-size:11px; font-weight:750; letter-spacing:.13em; text-transform:uppercase; }
h1 { font-size:clamp(30px,7vw,44px); max-width:650px; margin:10px 0; letter-spacing:-1.5px; }
.hero p { color:#6b5f55; margin:0; max-width:500px; }
section,form,article { border:1px solid #ded6cc; border-radius:22px; box-shadow:0 6px 24px #302c2904; padding:24px; }
#bond-form h2 { margin-bottom:22px; font-size:18px; }
label { font-size:13px; font-weight:650; color:#62564c; }
input { background:#fffcf8; border-color:#ded6cc; min-height:56px; padding:13px 15px; font-size:18px; font-weight:550; color:var(--ink); border-radius:12px; }
input:focus { border-color:#a64f3c; outline:3px solid #f3e4dc; }
.grid { gap:20px; }
button { border-radius:12px; background:var(--accent); border-color:var(--accent); min-height:50px; }
.secondary { color:var(--accent); background:#fffdfa; border-color:#ded6cc; }
.prime-options { background:#f1eae2; padding:4px; border-radius:12px; gap:4px; margin-top:8px; }
#bond-form .prime-options button { margin:0; min-height:48px; border:0; background:transparent; font-size:17px; font-weight:700; }
#bond-form .prime-options button[aria-pressed="true"] { background:#fffdfa; color:var(--accent); box-shadow:0 2px 6px #302c2912; }
#bond-form button[type="submit"] { margin-top:24px; }
.repayment { background:#f3e4dc; color:var(--accent); padding:22px; border-radius:16px; }
.repayment dt { font-size:13px; font-weight:550; }
.repayment dd { font-size:clamp(32px,8vw,42px); font-weight:750; letter-spacing:-1.5px; margin-top:8px; }
article h2 { margin-bottom:18px; }
dt { font-size:13px; color:#6b5f55; }
dd { font-size:17px; }
#comparison { background:#f3e4dc; }
.note,small { color:#6b5f55; }
footer { font-size:12px; color:#6b5f55; text-align:center; padding:24px 0 0; }
@media(max-width:599px) { main { padding:18px 16px 30px; } section,form,article { padding:20px; } .hero { margin:25px 0; } .grid { gap:18px; } }


/* BondClarity UX refresh — December 2026 */
:root { color-scheme: light; --line:#e5ddd3; --muted:#74685f; --surface:#fffdfa; --surface-alt:#f1eae2; }
body { background:linear-gradient(180deg,#f4eee6 0,#faf8f4 420px,#f7f3ed 100%); }
main { max-width:1120px; padding:24px 28px 52px; }
.brand { position:relative; padding:0 0 18px; font-size:21px; }
.brand-mark { width:40px;height:40px;border-radius:13px; box-shadow:0 5px 14px #a64f3c30; }
.brand::after { content:"HOME FINANCE, MADE CLEAR"; margin-left:auto; color:#81756c; font-size:10px; font-weight:750; letter-spacing:.13em; }
.hero { display:grid; grid-template-columns:minmax(0,1.4fr) minmax(220px,.6fr); align-items:center; gap:32px; margin:38px 0 28px; }
.hero h1 { font-size:clamp(36px,5vw,58px); line-height:1.04; max-width:680px; }
.hero p { font-size:17px; line-height:1.7; max-width:560px; }
.hero-aside { background:#302c29; color:#fffdfa; border-radius:22px; padding:23px; box-shadow:0 14px 36px #302c291c; }
.hero-aside strong { display:block; font-size:15px; margin-bottom:8px; }
.hero-aside p { color:#e6dcd2; font-size:13px; margin:0; }
.hero-aside .mini-steps { display:grid; gap:12px; margin-top:17px; }
.mini-step { display:flex; gap:10px; align-items:center; color:#f8f1e9; font-size:12px; }
.mini-step span { display:grid; place-items:center; flex:0 0 25px; height:25px; border-radius:50%; background:#a64f3c; font-weight:750; }
.trust-strip { display:flex; flex-wrap:wrap; gap:9px 22px; margin:0 0 22px; padding:13px 16px; border:1px solid #e5ddd3; border-radius:14px; background:#fffdfaab; color:#6b5f55; font-size:12px; }
.trust-strip span::before { content:"✓"; color:#a64f3c; font-weight:800; margin-right:7px; }
#bond-form { box-shadow:0 12px 34px #302c290d; }
#bond-form h2 { font-size:21px; letter-spacing:-.4px; }
#bond-form label { color:#554b44; }
#bond-form input,#bond-form select { box-shadow:inset 0 1px 2px #302c2908; }
#bond-form button[type=submit] { min-height:56px; font-size:16px; box-shadow:0 6px 15px #a64f3c2b; }
.results { margin-top:20px; }
article { box-shadow:0 8px 28px #302c290a; }
#current-result { border-color:#e0c9bc; }
.repayment { background:linear-gradient(135deg,#f5e5dc,#f0ded4); }
.cost-breakdown { margin-top:20px; padding-top:16px; border-top:1px solid #e8ded5; }
.cost-breakdown h3 { margin:0 0 10px; font-size:13px; }
.cost-bar { display:flex; overflow:hidden; height:12px; border-radius:20px; background:#e9e1d8; }
.cost-bar-principal { background:#a64f3c; }
.cost-bar-interest { background:#d9b89f; }
.cost-legend { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-top:9px; color:#6b5f55; font-size:12px; }
.cost-legend strong { color:#302c29; }
#comparison { border-color:#e6cfc3; }
#rate-reference { margin-top:22px; }
#rate-reference h2 { margin-bottom:14px; }
#rate-reference #rates > div { border:1px solid #e5ddd3; background:#f8f4ee; }
footer { border-top:1px solid #e5ddd3; margin-top:28px; line-height:1.7; }\n.footer-disclaimer { font-weight:700; }\n.footer-meta { display:flex; justify-content:space-between; align-items:center; gap:16px; width:100%; margin-top:12px; padding-top:12px; border-top:1px solid #e5ddd3; font-size:12px; letter-spacing:.02em; }\n.built-by { color:#74685f; text-align:left; }\n.footer-email { color:#74685f; text-align:right; text-decoration:none; }\n.built-by a { color:#a64f3c; font-weight:750; text-decoration:none; }\n.built-by a:hover,.footer-email:hover { text-decoration:underline; }\n@media(max-width:480px) { .footer-meta { display:flex; flex-direction:row !important; align-items:center; justify-content:space-between; flex-wrap:nowrap; gap:8px; font-size:10px; } .built-by,.footer-email { white-space:nowrap; } .footer-email { text-align:right; } }
.note { line-height:1.65; }
@media(max-width:700px) {
 main { padding:16px 15px 32px; }
 .hero { grid-template-columns:1fr; gap:18px; margin:26px 0 20px; }
 .hero h1 { font-size:clamp(34px,10vw,46px); }
 .hero-aside { padding:18px; }
 .brand::after { font-size:8px; letter-spacing:.08em; }
 .trust-strip { gap:8px 14px; }
}
@media(min-width:760px) {
 #bond-form .grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
 .results { grid-template-columns:repeat(2,minmax(0,1fr)); }
}


/* Property photography + fintech visual layer */
.hero { grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr); }
.hero-visual { position:relative; min-height:360px; height:100%; border-radius:24px; overflow:visible; isolation:isolate; }
.hero-home { display:block; width:100%; height:100%; min-height:360px; max-height:440px; object-fit:cover; border-radius:24px; box-shadow:0 18px 42px #302c2924; }
.hero-visual::after { content:""; position:absolute; inset:35% 0 0; border-radius:0 0 24px 24px; background:linear-gradient(180deg,transparent,#201b18a8); pointer-events:none; }
.visual-caption { position:absolute; z-index:2; left:22px; bottom:24px; max-width:72%; color:#fffdfa; display:grid; gap:5px; text-shadow:0 1px 10px #0005; }
.visual-caption strong { font-size:clamp(17px,2vw,22px); line-height:1.2; }
.visual-kicker { font-size:10px; text-transform:uppercase; letter-spacing:.15em; font-weight:750; color:#f3d9ca; }
.interior-inset { position:absolute; z-index:3; right:-12px; bottom:22px; width:36%; min-width:125px; padding:6px; border:1px solid #fffdfa; border-radius:16px; background:#fffdfa; box-shadow:0 12px 30px #302c2930; transform:rotate(2deg); }
.interior-inset img { display:block; width:100%; aspect-ratio:1.42; object-fit:cover; border-radius:11px; }
.interior-inset span { display:block; padding:6px 3px 2px; color:#554b44; font-size:10px; font-weight:700; }
.visual-mark { position:absolute; z-index:2; top:18px; right:18px; display:flex; align-items:end; gap:4px; width:56px; height:42px; padding:8px; border:1px solid #fff8; border-radius:12px; background:#fffdfaeb; box-shadow:0 6px 20px #302c291c; }
.visual-mark span { display:block; flex:1; border-radius:4px 4px 2px 2px; background:#a64f3c; }
.visual-mark span:nth-child(1) { height:35%; opacity:.55; }
.visual-mark span:nth-child(2) { height:65%; opacity:.75; }
.visual-mark span:nth-child(3) { height:100%; }
.visual-mark i { position:absolute; width:30px; height:2px; background:#302c29; left:11px; top:17px; transform:rotate(-24deg); opacity:.65; }
@media(max-width:700px) {
 .hero { grid-template-columns:1fr; }
 .hero-visual { min-height:270px; margin:2px 10px 0 0; }
 .hero-home { min-height:270px; max-height:320px; }
 .interior-inset { right:-8px; bottom:16px; }
 .visual-caption { left:17px; bottom:19px; }
}

</style>
</head>
<body>
  <main>
    <header class="brand"><span class="brand-mark" aria-hidden="true">⌂</span>BondClarity</header>
    <div class="hero">
      <div><span class="eyebrow">Your home. Your numbers.</span><h1>A clearer picture of your home loan.</h1><p>Understand your monthly repayment, explore mortgage-rate references and see how paying a little extra could change your loan.</p></div>
      <div class="hero-visual" aria-label="Contemporary home and living space">
        <img class="hero-home" src="https://images.unsplash.com/photo-1770756051811-1612ac8bedfa?auto=format&amp;fit=crop&amp;fm=jpg&amp;ixlib=rb-4.1.0&amp;q=80&amp;w=1400" alt="Contemporary white home with clean architectural lines" fetchpriority="high">
        <div class="visual-caption"><span class="visual-kicker">A place to call home</span><strong>Make the numbers part of your plan.</strong></div>
        <div class="interior-inset"><img src="https://images.unsplash.com/photo-1772797583328-f83bc3f94f80?auto=format&amp;fit=crop&amp;fm=jpg&amp;ixlib=rb-4.1.0&amp;q=75&amp;w=700" alt="Bright modern living room with natural light" loading="lazy"><span>Picture what comes next</span></div>
        <div class="visual-mark" aria-hidden="true"><span></span><span></span><span></span><i></i></div>
      </div>
    </div>
    <div class="trust-strip" aria-label="Calculator features"><span>International country support</span><span>Editable interest rates</span><span>Save scenarios on this device</span><span>No lender affiliation</span></div>

    <form id="bond-form" aria-labelledby="form-heading">
      <h2 id="form-heading">Let’s work out your bond</h2>
      <div class="grid">
        <label>Country
          <select id="country" required><option value="ZA">South Africa</option></select>
        </label>
        <label>Property price (<span id="currency-code">ZAR</span>)
          <input id="price" type="number" inputmode="decimal" min="0.01" step="0.01" value="1000000" required>
        </label>
        <label>Deposit (<span class="currency-code">ZAR</span>)
          <input id="deposit" type="number" inputmode="decimal" min="0" step="0.01" value="0">
        </label>
        <div>
          <label>Annual bond interest rate (%)
            <input id="rate" type="number" inputmode="decimal" min="0" max="100" step="any" required>
          </label>
          <div class="prime-options" id="prime-options" role="group" aria-label="Rate relative to prime">
            <button type="button" class="secondary" data-prime-mode="prime" aria-pressed="false" disabled>Prime</button>
            <button type="button" class="secondary" data-prime-mode="plus" aria-pressed="false" disabled>Prime +</button>
            <button type="button" class="secondary" data-prime-mode="minus" aria-pressed="false" disabled>Prime −</button>
          </div>
          <label id="prime-adjustment" hidden>Adjustment (percentage points)
            <input id="prime-offset" type="number" inputmode="decimal" min="0" step="any" value="0.25" required disabled>
          </label>
        </div>
        <label>Bond term (years)
          <input id="years" type="number" inputmode="numeric" min="1" max="50" step="1" value="20" required>
        </label>
        <label>Extra monthly payment (<span class="currency-code">ZAR</span>)
          <input id="extra" type="number" inputmode="decimal" min="0" step="0.01" value="0">
        </label>
      </div>
      <button type="submit">See my repayments →</button>
      <p id="error" role="alert" hidden></p>
    </form>

    <div class="grid results" aria-label="Repayment estimates" aria-live="polite">
      <article id="current-result" tabindex="-1" hidden></article>
      <article id="saved-result" hidden></article>
    </div>

    <article id="comparison" aria-live="polite" hidden></article>
    <p class="note" id="repayment-disclaimer" hidden><strong>For informational purposes only.</strong> Repayments and interest shown are estimates based on the information you enter. Your lender’s actual rate, fees and repayments may differ. This does not constitute financial advice or a loan offer.</p>
    <div class="actions" id="scenario-actions">
      <button id="save" hidden class="secondary" type="button" disabled>Save this scenario</button>
      <button id="remove" class="secondary" type="button" hidden>Remove saved scenario</button>
    </div>
    <p id="status" role="status"></p>

    <section id="rate-reference" aria-labelledby="rates-heading">
      <h2 id="rates-heading">South African benchmark rates</h2>
      <div id="sa-rate-content">
      <div class="grid" id="rates" hidden>
        <div>Repo rate <strong id="repo-value"></strong><br><small id="repo-date"></small></div>
        <div>Prime lending rate <strong id="prime-value"></strong><br><small id="prime-date"></small></div>
      </div>
      <p id="rate-status" role="status">Checking the Reserve Bank feed…</p>
      <button id="refresh" type="button" class="secondary">Refresh rates</button>
      <p class="note">
        Your bank may quote a different rate.
        <a href="https://www.resbank.co.za/en/home/what-we-do/statistics/key-statistics/current-market-rates">South African Reserve Bank</a>
      </p>
      </div>
      <p id="mortgage-rate-info" class="note" role="status" hidden></p>
      <details class="note" style="margin-top:12px">
        <summary><strong>Countries requiring manual interest-rate entry</strong></summary>
        <p>BondClarity currently retrieves reference rates automatically for South Africa, Canada, New Zealand and selected FiatMap-supported countries. For the countries below, enter the annual rate quoted by your bank or lender.</p>
        <p>Australia, Brazil, China, Egypt, Ghana, India, Indonesia, Israel, Japan, Kenya, Malaysia, Mexico, Pakistan, Philippines, Poland, Saudi Arabia, Singapore, South Korea, Switzerland, Thailand, Türkiye, United Arab Emirates and Vietnam.</p>
      </details>
    </section>

    <p class="note">Estimates assume a constant interest rate and monthly payments. Bank fees and transfer costs are excluded.</p>
  <footer><p class="footer-disclaimer"><strong>BondClarity provides estimates for planning and comparison. It is not a lender quote, credit assessment or financial advice. Always confirm rates, fees and repayment terms with your lender.</strong></p><div class="footer-meta" style="display:flex !important; flex-direction:row !important; flex-wrap:nowrap !important; justify-content:space-between !important; align-items:center !important; width:100% !important; gap:8px !important; text-align:left !important;"><div class="built-by" style="display:block !important; flex:0 1 auto !important; white-space:nowrap !important; text-align:left !important; font-size:10px !important;">Built by <a href="https://howard-testlab.pages.dev/" target="_blank" rel="noopener noreferrer">Howard Testlab</a></div><a class="footer-email" href="mailto:howard.testlab@proton.me" style="display:block !important; flex:0 1 auto !important; white-space:nowrap !important; text-align:right !important; font-size:10px !important;">howard.testlab@proton.me</a></div></footer>
  </main>

  <script>
    const byId = id => document.getElementById(id);
    const form = byId("bond-form");
    let selectedCurrency = "ZAR";
    let currency = new Intl.NumberFormat(undefined, { style: "currency", currency: selectedCurrency });
    const rateFormat = new Intl.NumberFormat(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const countrySelect = byId("country");
    let countryRecords = [];
    function formatMoney(amount, code = selectedCurrency) {
      try { return new Intl.NumberFormat(undefined, { style: "currency", currency: code }).format(amount); }
      catch { return code + " " + Number(amount).toLocaleString(); }
    }
    const storageKey = "bond-calculator-sa-scenario";
    const fieldIds = ["price", "deposit", "rate", "years", "extra"];
    let current = null;
    let saved = null;
    let primeRate = null;
    let primeMode = "prime";
    const rateInput = byId("rate");
    const offsetInput = byId("prime-offset");
    const primeButtons = document.querySelectorAll("[data-prime-mode]");

    function validScenario(scenario) {
      return scenario && fieldIds.every(id => Number.isFinite(scenario[id])) &&
        scenario.price > 0 && scenario.deposit >= 0 && scenario.deposit < scenario.price &&
        scenario.rate >= 0 && scenario.rate <= 100 &&
        Number.isInteger(scenario.years) && scenario.years >= 1 && scenario.years <= 50 &&
        scenario.extra >= 0;
    }

    try {
      const stored = JSON.parse(localStorage.getItem(storageKey));
      if (validScenario(stored)) saved = { ...stored, country: stored.country || "ZA", countryName: stored.countryName || "South Africa", currency: stored.currency || "ZAR" };
    } catch {
      // Calculations still work when browser storage is unavailable.
    }

    function duration(months) {
      const years = Math.floor(months / 12);
      const remaining = months % 12;
      const parts = [];
      if (years) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
      if (remaining) parts.push(`${remaining} ${remaining === 1 ? "month" : "months"}`);
      return parts.join(" ") || "0 months";
    }

    function calculate({ price, deposit, rate, years, extra }) {
      const principal = price - deposit;
      const monthlyRate = rate / 1200;
      const term = years * 12;
      const instalment = monthlyRate === 0
        ? principal / term
        : principal * (monthlyRate / -Math.expm1(-term * Math.log1p(monthlyRate)));
      const standardInterest = Math.max(0, instalment * term - principal);
      const payment = Math.min(instalment + extra, principal * (1 + monthlyRate));
      let interest = standardInterest;
      let months = term;

      if (extra > 0) {
        let balance = principal;
        interest = 0;
        months = 0;
        while (balance > 0 && months < term) {
          const monthlyInterest = balance * monthlyRate;
          const amountDue = balance + monthlyInterest;
          balance = amountDue - Math.min(payment, amountDue);
          interest += monthlyInterest;
          months += 1;
        }
      }

      return { principal, instalment, standardInterest, payment, interest, months, term };
    }

    function element(tag, content) {
      const node = document.createElement(tag);
      node.textContent = content;
      return node;
    }

    function renderScenario(container, title, scenario) {
      container.hidden = !scenario;
      if (!scenario) return;

      const result = calculate(scenario);
      const details = document.createElement("dl");
      const repayment = document.createElement("div");
      repayment.className = "repayment";
      repayment.append(
        element("dt", "Standard monthly instalment"),
        element("dd", formatMoney(result.instalment, scenario.currency || selectedCurrency))
      );
      details.append(repayment);
      const rows = [
        ["Country", scenario.countryName || scenario.country || "South Africa"],
        ["Property price", formatMoney(scenario.price, scenario.currency || selectedCurrency)],
        ["Deposit", formatMoney(scenario.deposit, scenario.currency || selectedCurrency)],
        ["Annual bond rate", `${rateFormat.format(scenario.rate)}%`],
        ["Loan amount", formatMoney(result.principal, scenario.currency || selectedCurrency)],
        ["Monthly payment including extra", formatMoney(result.payment, scenario.currency || selectedCurrency)],
        ["Interest without extra payments", formatMoney(result.standardInterest, scenario.currency || selectedCurrency)],
        ["Interest including extra payments", formatMoney(result.interest, scenario.currency || selectedCurrency)],
        ["Interest saved", formatMoney(Math.max(0, result.standardInterest - result.interest), scenario.currency || selectedCurrency)],
        ["Estimated payoff time", duration(result.months)],
        ["Time saved", duration(result.term - result.months)]
      ];

      for (const [label, value] of rows) {
        details.append(element("dt", label), element("dd", value));
      }
      const breakdown = document.createElement("div");
      breakdown.className = "cost-breakdown";
      const interestTotal = Math.max(0, result.interest);
      const totalCost = result.principal + interestTotal;
      const principalShare = totalCost > 0 ? (result.principal / totalCost) * 100 : 100;
      const interestShare = 100 - principalShare;
      const heading = element("h3", "Estimated loan cost breakdown");
      const bar = document.createElement("div");
      bar.className = "cost-bar";
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", "Principal " + principalShare.toFixed(1) + " percent; interest " + interestShare.toFixed(1) + " percent");
      const principalBar = document.createElement("span");
      principalBar.className = "cost-bar-principal";
      principalBar.style.width = principalShare + "%";
      const interestBar = document.createElement("span");
      interestBar.className = "cost-bar-interest";
      interestBar.style.width = interestShare + "%";
      bar.append(principalBar, interestBar);
      const legend = document.createElement("div");
      legend.className = "cost-legend";
      const principalLabel = document.createElement("span");
      principalLabel.textContent = "Principal · ";
      principalLabel.append(element("strong", formatMoney(result.principal, scenario.currency || selectedCurrency)));
      const interestLabel = document.createElement("span");
      interestLabel.textContent = "Interest · ";
      interestLabel.append(element("strong", formatMoney(interestTotal, scenario.currency || selectedCurrency)));
      legend.append(principalLabel, interestLabel);
      breakdown.append(heading, bar, legend);
      container.replaceChildren(element("h2", title), details, breakdown);
    }

    function moneyDifference(currentAmount, savedAmount, label) {
      const cents = Math.round(currentAmount * 100) - Math.round(savedAmount * 100);
      if (!cents) return `Same ${label}`;
      return formatMoney(Math.abs(cents) / 100) + " " + (cents < 0 ? "less" : "more") + " in " + label;
    }

    function renderResults() {
      renderScenario(byId("current-result"), "Current scenario", current);
      renderScenario(byId("saved-result"), "Saved scenario", saved);
      byId("repayment-disclaimer").hidden = !current && !saved;
      byId("save").hidden = !current;
      byId("save").disabled = !current;
      byId("scenario-actions").hidden = !current && !saved;
      byId("save").textContent = saved ? "Replace saved scenario" : "Save this scenario";
      byId("remove").hidden = !saved;

      const comparison = byId("comparison");
      comparison.hidden = !current || !saved || current.country !== saved.country || current.currency !== saved.currency;
      if (comparison.hidden) return;

      const first = calculate(current);
      const second = calculate(saved);
      const months = first.months - second.months;
      const lines = [
        moneyDifference(first.payment, second.payment, "monthly payment"),
        moneyDifference(first.interest, second.interest, "total interest"),
        months === 0 ? "Same payoff time" :
          `Bond paid off ${duration(Math.abs(months))} ${months < 0 ? "earlier" : "later"}`
      ];
      const list = document.createElement("ul");
      list.append(...lines.map(line => element("li", line)));
      comparison.replaceChildren(element("h2", "Difference from saved scenario"), list);
    }

    form.addEventListener("input", () => {
      current = null;
      byId("error").hidden = true;
      byId("status").textContent = "";
      renderResults();
    });

    form.addEventListener("submit", event => {
      event.preventDefault();
      const scenario = Object.fromEntries(fieldIds.map(id => [id, Number(byId(id).value)]));
      scenario.country = countrySelect.value;
      scenario.countryName = countryRecords.find(item => item.code === scenario.country)?.name || "South Africa";
      scenario.currency = selectedCurrency;
      if (!validScenario(scenario)) {
        byId("error").textContent = "Check the inputs. The deposit must be smaller than the property price.";
        byId("error").hidden = false;
        return;
      }
      byId("error").hidden = true;
      current = scenario;
      renderResults();
      byId("current-result").focus();
    });

    byId("save").addEventListener("click", () => {
      if (!current) return;
      saved = current;
      try {
        localStorage.setItem(storageKey, JSON.stringify(saved));
        byId("status").textContent = "Scenario saved on this device.";
      } catch {
        byId("status").textContent = "Scenario saved for this session only.";
      }
      renderResults();
    });

    byId("remove").addEventListener("click", () => {
      saved = null;
      try {
        localStorage.removeItem(storageKey);
        byId("status").textContent = "Saved scenario removed.";
      } catch {
        byId("status").textContent = "Scenario removed for this session only.";
      }
      renderResults();
    });

    function updatePrimeSelection() {
      const usesOffset = primeMode === "plus" || primeMode === "minus";
      byId("prime-adjustment").hidden = !usesOffset;
      offsetInput.disabled = !usesOffset;
      for (const button of primeButtons) {
        button.setAttribute("aria-pressed", String(primeRate !== null && button.dataset.primeMode === primeMode));
      }

      if (primeMode === "manual" || primeRate === null) return;

      const adjustment = usesOffset ? Number(offsetInput.value) : 0;
      const direction = primeMode === "minus" ? -1 : 1;
      const rate = Number((primeRate + direction * adjustment).toFixed(10));
      offsetInput.setCustomValidity("");
      const valid = (!usesOffset || offsetInput.validity.valid) && rate >= 0 && rate <= 100;
      if (usesOffset && (rate < 0 || rate > 100)) {
        offsetInput.setCustomValidity("Choose an adjustment that keeps the annual rate between 0% and 100%.");
      }
      rateInput.value = valid ? rate : "";
    }

    async function refreshRates() {
      byId("refresh").disabled = true;
      for (const button of primeButtons) button.disabled = true;
      byId("rate-status").textContent = "Checking the Reserve Bank feed…";

      try {
        const response = await fetch("/api/rates", { cache: "no-store" });
        if (!response.ok) throw new Error("Rate feed unavailable");
        const { repo, prime } = await response.json();

        for (const [id, entry] of [["repo", repo], ["prime", prime]]) {
          byId(`${id}-value`).textContent = `${rateFormat.format(entry.value)}%`;
          byId(`${id}-date`).textContent = `SARB observation: ${entry.date}`;
        }

        if (!Number.isFinite(prime.value) || prime.value < 0 || prime.value > 100) {
          throw new Error("Invalid prime rate");
        }
        primeRate = prime.value;
        const previousRate = rateInput.value;
        updatePrimeSelection();
        if (rateInput.value !== previousRate) form.dispatchEvent(new Event("input"));
        byId("rates").hidden = false;
        byId("rate-status").textContent =
          `Feed checked ${new Date().toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg" })} (SAST).`;
      } catch {
        byId("rate-status").textContent = primeRate === null
          ? "Could not fetch rates. Enter your bank’s quoted rate or try refreshing."
          : "Refresh failed. The previously fetched rates are shown. Check the observation dates before using them.";
      } finally {
        byId("refresh").disabled = false;
        for (const button of primeButtons) button.disabled = primeRate === null;
      }
    }

    byId("refresh").addEventListener("click", refreshRates);
    rateInput.addEventListener("input", () => {
      primeMode = "manual";
      updatePrimeSelection();
    });
    offsetInput.addEventListener("input", updatePrimeSelection);
    for (const button of primeButtons) {
      button.addEventListener("click", () => {
        primeMode = button.dataset.primeMode;
        updatePrimeSelection();
        form.dispatchEvent(new Event("input"));
        if (!offsetInput.disabled) offsetInput.focus();
      });
    }

    async function loadCountries() {
      try {
        const response = await fetch("/api/countries", { cache: "force-cache" });
        if (!response.ok) throw new Error("Country list unavailable");
        countryRecords = await response.json();
        countryRecords.sort((a, b) => a.name.localeCompare(b.name));
        countrySelect.replaceChildren(...countryRecords.map(item => {
          const option = document.createElement("option");
          option.value = item.code;
          option.textContent = item.name;
          return option;
        }));
        countrySelect.value = countryRecords.some(item => item.code === "ZA") ? "ZA" : countryRecords[0]?.code || "ZA";
      } catch {
        countryRecords = [{ code: "ZA", name: "South Africa", currency: "ZAR" }];
        countrySelect.replaceChildren(new Option("South Africa", "ZA"));
        byId("mortgage-rate-info").hidden = false;
        byId("mortgage-rate-info").textContent = "The country list could not be loaded. You can still use South Africa and enter a rate manually.";
      }
      await applyCountry(countrySelect.value);
    }

    async function applyCountry(code) {
      const selected = countryRecords.find(item => item.code === code);
      if (!selected) return;
      selectedCurrency = selected.currency || "USD";
      currency = new Intl.NumberFormat(undefined, { style: "currency", currency: selectedCurrency });
      byId("currency-code").textContent = selectedCurrency;
      document.querySelectorAll(".currency-code").forEach(node => node.textContent = selectedCurrency);
      current = null;
      byId("error").hidden = true;
      byId("status").textContent = "";
      renderResults();
      const isSouthAfrica = code === "ZA";
      byId("sa-rate-content").hidden = !isSouthAfrica;
      byId("mortgage-rate-info").hidden = isSouthAfrica;
      byId("rates-heading").textContent = isSouthAfrica ? "South African benchmark rates" : selected.name + " mortgage-rate reference";
      rateInput.value = "";
      primeRate = null;
      primeMode = "prime";
      for (const button of primeButtons) { button.disabled = !isSouthAfrica; button.setAttribute("aria-pressed", "false"); }
      byId("prime-options").hidden = !isSouthAfrica;
      if (isSouthAfrica) {
        byId("refresh").hidden = false;
        await refreshRates();
      } else {
        byId("refresh").hidden = true;
        await loadMortgageRate(selected);
      }
    }

    async function loadMortgageRate(country) {
      const info = byId("mortgage-rate-info");
      info.hidden = false;
      info.textContent = "Looking for an official residential mortgage-rate observation for " + country.name + "…";
      try {
        const url = "/api/mortgage-rates?country=" + encodeURIComponent(country.code) + "&iso3=" + encodeURIComponent(country.code3 || "") + "&name=" + encodeURIComponent(country.name);
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) throw new Error("Mortgage rate source unavailable");
        const data = await response.json();
        if (data.available && Number.isFinite(data.rate)) {
          rateInput.value = data.rate;
          primeMode = "manual";
          const source = data.source || "FiatMap official-source dataset";
          info.textContent = "Published residential mortgage-rate indicator: " + rateFormat.format(data.rate) + "% per year" + (data.rateType ? " (" + data.rateType + ")" : "") + ". Observation: " + (data.date || "date not supplied") + ". Source: " + source + ". This is not a lender quote; edit the rate above to match your offer. Data attribution: " + (data.attribution || "FiatMap (CC BY 4.0)") + "." + (data.stale ? " The observation is more than 12 months old; verify it before relying on it." : "");
          if (data.sourceUrl) {
            const link = document.createElement("a");
            link.href = data.sourceUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = " View original source";
            info.append(link);
          }
          const attribution = document.createElement("a");
          attribution.href = data.attributionUrl || "https://fiatmap.com/data";
          attribution.target = "_blank";
          attribution.rel = "noopener noreferrer";
          attribution.textContent = " " + (data.attributionLabel || "Dataset and licence");
          info.append(attribution);
        } else {
          info.textContent = "No official residential mortgage-rate observation is currently available for " + country.name + ". Enter the annual rate quoted by your bank or lender above. General lending rates and central-bank policy rates are not substituted.";
        }
      } catch {
        info.textContent = "Could not retrieve a current mortgage-rate observation for " + country.name + ". Enter the rate quoted by your bank or lender above. The rate field remains editable.";
      }
      form.dispatchEvent(new Event("input"));
    }

    countrySelect.addEventListener("change", () => applyCountry(countrySelect.value));
    loadCountries();
  </script>
</body>
</html>