# Bond Calculator SA code ownership

Paid Paystack test codes can only open the calculator under the original buyer's verified Firebase account. Verified buyers with a confirmed test purchase go straight to the calculator after signing in, including on another device. Use **Sign out** at the bottom of the calculator to end the Firebase session. Buyers can still enter an existing code from their account page. The admin page shows the confirmed checkout's buyer email, owner UID and blocked mismatch count. Counts start at installation and cover verified users who submit a valid registered code for a different account. Unknown codes and signed-out requests do not count.

The previous code-only cookie is ignored and cleared. Opening the calculator now uses a form submission from the signed-in account page. A fresh visit to the root takes you to the account page.

Legacy manual/EFT codes without a confirmed checkout link cannot be used with this upgrade. The migration leaves their database rows intact. Review those purchases and explicitly map them to verified owner accounts before rolling this out to any buyers who rely on them.

## Windows deployment

1. Extract the ZIP. Merge `public` and `functions` into `G:\BondWebApp\Bond_Calculator_Paid`. The ZIP replaces the root access handler, buyer account page, and admin files. It uses the account page from the Paystack test package. If you customised that file locally, merge those edits before deploying. Leave `calculator-page.js` and Wrangler configuration in place.
2. Copy `account-ownership-schema.sql` to the project root.
3. Run the database command first. Deploy after it succeeds.

```powershell
Set-Location -LiteralPath 'G:\BondWebApp\Bond_Calculator_Paid' -ErrorAction Stop
npx.cmd wrangler d1 execute bond-buyer-access --remote --file .\account-ownership-schema.sql
npx.cmd wrangler pages deploy public --project-name bond-calculator-sa-paid --branch main
```

## Verify

1. At https://bond-calculator-sa-paid.pages.dev/account, sign in as the original buyer. Confirm that the calculator opens automatically. Sign out from the calculator and confirm that the account page asks you to sign in again.
2. In another browser profile, sign in with a different verified Firebase account you control. Under **Use an existing access code**, enter that same test code. It should be rejected.
3. Refresh the admin panel. The original payment should show the owner UID and one additional blocked attempt. Confirm you can still resend the existing code.
