# Bond Calculator SA

This package provides a Cloudflare Pages preview of the lilac calculator with Prime, Prime + and Prime − controls, saved scenarios, and home-screen icons.

## Run the preview on Windows

With Node.js installed, open PowerShell in this folder and run:

```powershell
npx wrangler pages dev public
```

Open the URL Wrangler prints. Open `/api/rates` on the same address to check the Reserve Bank feed. If the feed is unavailable, enter your bank’s annual rate manually.

## Host the preview

In Cloudflare Pages, use the folder containing this README as the project root. Select no framework or build command and set the output directory to `public`. Keep the `functions` directory at the project root. Deploy a preview and open the HTTPS URL on an iPhone and an Android phone.

- On iPhone, use Safari → Share → Add to Home Screen.
- On Android, use Chrome’s menu → Add to Home screen or Install app, whichever your device shows.

Saved scenarios are stored in the current browser. A new device or browser starts with an empty scenario list.

## Before selling

This package serves an open preview. To take payments, add Paystack test checkout and a server-side purchase record. Verify the transaction reference, successful payment, amount of 2,500 cents and ZAR currency before granting access. Tie access to a verified buyer sign-in and enforce it when serving the paid app. Confirm that a buyer can reopen the app on a second device and that cancelled payments and repeated notifications behave correctly. Keep payment keys on the server.
