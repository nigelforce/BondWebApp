# BondClarity

BondClarity is the single global calculator, freely available to everyone. It is open to use immediately without creating an account, signing in, paying, or entering an access code. There are no separate access levels or restricted calculator versions.

## Deploy

This Cloudflare Pages project uses:

- Build output directory: `public`
- Pages Functions: `functions/`
- Main entry point: `functions/index.js`
- Calculator source: `calculator-page.js`

## Global calculator features

- Country selection and country currency formatting
- Country-specific residential mortgage-rate lookup where official data is published
- Editable annual interest rate for every country
- Clear source and observation-date information for fetched rates
- Manual lender-rate entry when no suitable official mortgage-rate series is available
- South African SARB repo and prime benchmark integration retained for South Africa
- Additional monthly payments, interest savings and estimated payoff time
- Amortisation schedule and locally saved scenario comparison

Mortgage-rate observations are indicative national statistics, not personalised lender offers. Where no official residential mortgage-rate series is available, the calculator does not substitute a policy rate or general lending rate. Currency and country metadata are supplied by REST Countries. Mortgage-rate dataset attribution: FiatMap Global Money Dataset, CC BY 4.0, https://fiatmap.com/data.

Calculations are estimates for information purposes and are not a loan offer or financial advice. Actual lender rates, fees, repayment conventions and terms may differ.
