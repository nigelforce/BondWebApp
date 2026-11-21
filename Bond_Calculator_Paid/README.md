# Bond Calculator SA Paystack sandbox

Copy this package's public and functions folders into G:\BondWebApp\Bond_Calculator_Paid. Merge the folders and replace public\account.html. Keep functions\index.js, calculator-page.js, your Wrangler config, and the existing assets. Copy checkout-schema.sql into the paid project's root folder.

In PowerShell:

```powershell
Set-Location -LiteralPath 'G:\BondWebApp\Bond_Calculator_Paid' -ErrorAction Stop
npx.cmd wrangler pages secret put PAYSTACK_TEST_EMAIL --project-name bond-calculator-sa-paid
```

At the prompt, enter the exact email you verified on the paid signup page. Keep PAYSTACK_TEST_SECRET_KEY as the test key already uploaded.

Run these commands one at a time. Continue after each succeeds.

```powershell
npx.cmd wrangler d1 execute bond-buyer-access --remote --file .\checkout-schema.sql
npx.cmd wrangler pages deploy public --project-name bond-calculator-sa-paid --branch main
```

Sign in at https://bond-calculator-sa-paid.pages.dev/account with the verified test email. Click Pay R25 in Test Mode. Use a test card from https://paystack.com/docs/payments/test-payments/ and finish checkout. When you return, the page checks the transaction. If confirmation is pending, click Check test payment. Copy the code and use it at https://bond-calculator-sa-paid.pages.dev/. Keep the code private.

The account page shows the code. This sandbox has no webhook or email delivery for purchase codes and only permits the chosen verified tester to initiate payments. The code unlocks the existing calculator, so revoke the test code before a live launch. Preserve the same test API key for the duration of the test.
