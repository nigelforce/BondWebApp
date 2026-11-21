# Bond Calculator SA manual EFT access

This adds individual access codes to a separate paid copy. It uses the current calculator files on your PC, including your R0 default. The original project remains available during testing.

## Set up the paid copy

Extract this ZIP into a folder such as G:\BondWebApp\Manual_EFT. Open PowerShell there.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Prepare-Paid-Copy.ps1 -PreviewFolder 'G:\BondWebApp\Bond_Calculator_Web' -PaidFolder 'G:\BondWebApp\Bond_Calculator_Paid'
Set-Location 'G:\BondWebApp\Bond_Calculator_Paid'
npx.cmd wrangler d1 create bond-buyer-access
```

Copy the database ID Wrangler prints. Create a file named **wrangler.toml** in the paid folder with this content. Replace PASTE_DATABASE_ID with the ID.

```toml
name = "bond-calculator-sa-paid"
pages_build_output_dir = "./public"
compatibility_date = "2026-11-21"

[[d1_databases]]
binding = "BUYER_ACCESS"
database_name = "bond-buyer-access"
database_id = "PASTE_DATABASE_ID"
```

Then initialise the access database and deploy.

```powershell
npx.cmd wrangler d1 execute bond-buyer-access --remote --file .\schema.sql
npx.cmd wrangler pages deploy public --project-name bond-calculator-sa-paid --branch main
```

If prompted to create a project, select **Create a new project** and use **main** as the production branch. Use the project's main pages.dev address for testing and for buyers.

## Test without paying

Generate a test code:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\New-Buyer-Code.ps1 -Reference TEST-001
```

Open the paid address in a private tab. Check that the calculator is locked, a wrong code is rejected, and the correct code opens it. Refresh, then use the same code in another browser. Check Prime, R0 extra, saved scenarios, and the home-screen shortcut on the paid address. Browser data and shortcuts from the old address belong to that address. Codes can be reused on multiple devices and can be shared by anyone who knows them. Treat them like passwords.

## Process a sale

1. Give the buyer your EFT details and a unique reference such as BOND-001.
2. Confirm that R25 has arrived in your bank app.
3. From the paid folder, run the code command above with BOND-001 in place of TEST-001.
4. Send the buyer the paid address and code privately. Keep the buyer's email and EFT reference in your sales record for a later Paystack migration.

The existing preview and any old deployment URLs may still provide free access. Before selling access to this same calculator, retire those public deployments or turn the preview into a limited demo. Keep them available while testing the paid address. You can revoke a code by deleting its row using its payment reference. This drop-in does not connect to your bank or to Paystack.

The PowerShell commands use ExecutionPolicy Bypass for the individual script process only.
