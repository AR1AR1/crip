# CRIP — Car Rental Investment Platform
## Phase 1 development handover

This is the complete clickable Phase 1 frontend, exported from the latest site version (source commit `0b4b192`). The published design and assets are unchanged; this handover adds only a local development server, project scripts and documentation.

## Start locally

1. Extract the ZIP and open the **CRIP-Phase-1** folder in Cursor or VS Code.
2. Install Node.js 18 or later if not already installed (a currently supported LTS version is recommended).
3. Open the terminal in that folder and run:

```sh
npm run dev
```

4. Open **http://localhost:3000** in your browser. No dependency installation, API key, database or environment file is needed.
5. Press Ctrl+C in the terminal to stop the server. If port 3000 is occupied, use `PORT=3001 npm run dev` on macOS/Linux, or `$env:PORT=3001; npm run dev` in PowerShell, then open port 3001.

Alternatively, with Python installed, run `python -m http.server 3000 --bind 127.0.0.1 --directory dist` from the project root. Use the local web server rather than opening the HTML directly. Browser storage is specific to the site's origin, so demo data from the hosted preview does not migrate automatically.

## Source map

- `dist/index.html` — HTML entry point.
- `dist/app.js` — hash-based routes, ten vehicle examples, UI rendering, calculators, demo state and booking/account flows.
- `dist/style.css` — responsive luxury visual design and animation styles.
- `dist/intro.js` — cinematic introduction: full phrase, CRIP letter convergence, icon, typed tagline and split-screen reveal.
- `dist/assets/` — showroom and ten vehicle image assets.
- `scripts/serve.cjs` — local-only static development server.
- `package.json` — start and syntax-check commands.

Run `npm run check` to check JavaScript syntax. To replay the cinematic intro, use its replay control on the homepage; it normally plays once per browser session.

## Walk through Phase 1

- Browse and filter the vehicles; inspect individual details and illustrative calculations.
- Create a free demo account. Use fictional details only.
- Make a simulated investment. The first investment unlocks My Garage.
- Personalise and preview your garage. Public garage links encode display information, not investment amounts.
- Submit a fictional rental request. Go to **http://localhost:3000/#/admin**, open Bookings and complete the request. Finance allows a simulated monthly reconciliation.
- Review the member dashboard and earnings.

All accounts, purchases, quotes, funding progress, bookings, referral commissions and balances are simulated. State is in browser localStorage, not a shared backend. No payments, actual vehicle availability, real account authentication, server-enforced permissions, KYC, email or payout service are connected. The demo admin is intentionally unprotected. Do not expose the development server or collect real customer data.

## Phase 2 — suggested development sequence

Keep the approved design, motion and routes intact. Treat Phase 1 as the UI specification, not a production financial system.

1. **Foundation:** commit this baseline to Git; choose the production frontend/API stack; implement a shared database and authentication, server-enforced member/admin roles and access controls.
2. **Vehicle funding:** implement vehicle records, fundraising targets, share units, ownership ledger, funding status and acquisition workflow. Keep investor amounts strictly private; use transactional safeguards for allocations and concurrency.
3. **Garages and rentals:** unlock the garage only following a verified investment; issue stable public URLs; upload branding securely; implement availability and booking workflows, referral attribution and genuine rental completion.
4. **Finance:** implement auditable rental and investment ledgers, accounting for costs and reserves, monthly reconciliation, refunds, corrections and reporting. The current illustrative split is 40% operations/company, 10% referral on qualifying rentals, 50% vehicle investors, with pro-rata investor distributions. Define exactly which revenue and expenses each percentage applies to before building the settlement logic.
5. **Compliance and payments:** obtain independent UK legal/regulatory and accounting review of the investment structure, financial promotions, investor protection, payment/custody model and vehicle hire requirements. Do not assume authorisation or payment provider acceptance. Build appropriate approvals, verification, terms and risk disclosures before enabling any live customer money.
6. **Testing:** implement unit, integration, end-to-end and security tests, backups, monitoring, accessibility checks and staging sign-off before production.

The existing JavaScript is intentionally dependency-free and monolithic. Phase 2 can refactor it into modules/components while preserving approved UI behaviour. A production stack has not been selected or installed in this export.
