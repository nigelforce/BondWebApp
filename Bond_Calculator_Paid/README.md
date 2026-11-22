# Bond Calculator SA admin email resend

This upgrade adds **Resend code** to confirmed Paystack test rows in the existing admin panel. It sends the existing registered test code to the original checkout email. It records each attempt and the email provider's response in D1. It does not mint a replacement code, change the order, or send an SMS.

## Set up and deploy

1. In Resend, verify a sending domain you control and create a sending API key. Choose a sender address on that verified domain.
2. Extract the ZIP. Merge the `public` and `functions` folders into `G:\BondWebApp\Bond_Calculator_Paid`, replacing the existing admin files. Copy `admin-resend-schema.sql` to that project's root.
3. Run these PowerShell commands one at a time. At the first secret prompt, paste your Resend API key. At the second, enter your verified sender email address. Continue after each command succeeds.

```powershell
Set-Location -LiteralPath 'G:\BondWebApp\Bond_Calculator_Paid' -ErrorAction Stop
npx.cmd wrangler pages secret put RESEND_API_KEY --project-name bond-calculator-sa-paid
npx.cmd wrangler pages secret put ACCESS_CODE_FROM_EMAIL --project-name bond-calculator-sa-paid
npx.cmd wrangler d1 execute bond-buyer-access --remote --file .\admin-resend-schema.sql
npx.cmd wrangler pages deploy public --project-name bond-calculator-sa-paid --branch main
```

The existing admin UID, D1 binding, and original Paystack test secret are required. The SQL adds an audit table and index. It does not alter buyer or checkout tables.

## Verify

Open https://bond-calculator-sa-paid.pages.dev/admin, sign in, choose **Resend code** beside your confirmed test checkout and confirm the recipient. Check your inbox and compare the code with the one shown on your account page. An accepted response means the provider accepted the email for delivery. Check the Resend dashboard for delivery details or if the panel reports an unknown result. The endpoint allows one attempt per buyer per minute.
