# Bond Calculator SA payments admin

This add-on shows counts and the latest 50 Paystack test checkouts using the existing `BUYER_ACCESS` D1 binding and `test_checkout` table. A confirmed row records a payment verified by the calculator checkout. Unconfirmed rows include incomplete attempts and payments the calculator has yet to verify. Dates are shown in South African time.

## Install on Windows

1. Extract this ZIP. Merge its `public` and `functions` folders into `G:\BondWebApp\Bond_Calculator_Paid`. It adds three files and does not replace buyer files.
2. In Firebase Console, open the `bond-calculator-sa` project, then **Authentication → Users**. Copy the **User UID** for the verified email/password account you want to use as admin. The UID is the account identifier, not the email or password.
3. Run the following in PowerShell. When Wrangler asks for the secret value, paste that UID. Run deployment after the first command succeeds.

```powershell
Set-Location -LiteralPath 'G:\BondWebApp\Bond_Calculator_Paid' -ErrorAction Stop
npx.cmd wrangler pages secret put ADMIN_FIREBASE_UID --project-name bond-calculator-sa-paid
npx.cmd wrangler pages deploy public --project-name bond-calculator-sa-paid --branch main
```

The test checkout must already be installed. This add-on requires no new database schema or Paystack key. If the paid project uses a custom `public/_routes.json` with a restricted include list, ensure `/api/admin-payments` is included and not excluded.

## Check after deploying

- Open https://bond-calculator-sa-paid.pages.dev/admin and sign in with the configured Firebase account. Confirm the checkout list appears.
- Try a different account you control. It should receive an access-denied message and no payment data.
- Reloading the admin page requires sign-in again. The admin session stays in memory and is separate from the buyer page session.
