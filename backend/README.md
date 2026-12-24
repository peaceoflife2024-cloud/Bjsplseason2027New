# Backend

This folder contains the existing Google Apps Script backend.

## Deploy

1. Open the connected Google Spreadsheet.
2. Open **Extensions → Apps Script**.
3. Replace the project code with `Code.gs`.
4. Add `appsscript.json` as the Apps Script manifest.
5. Set Script Properties:
   - `ADMIN_KEY`
   - `UPI_ID`: `vrualase-7@okhdfcbank`
   - Google Pay number: `8888604215` (displayed by the frontend)
   - `UPI_PAYEE`
   - `PAYMENTS_ENABLED=true`
6. Deploy as a Web app with access set to **Anyone**.
7. The frontend is preconfigured with the current `/exec` URL. If this deployment uses a different URL, set it as `VITE_SHEETS_URL` in `frontend/.env` and rebuild the frontend.

The backend adds the `coOwnerName` and `teamNumber` columns to the owners sheet automatically. Existing owner entries are assigned slots in sheet order when the public team list is loaded or the next owner registers. New slots are reserved in submission order; rejected applications release their slot for the next registration.

Team logos are optional JPG, PNG, or WebP uploads (up to 3 MB) and remain private in Drive. The public team list exposes only team names and owner name(s) after admin approval and payment verification; the logo endpoint serves a logo only when that same gate is met.

Season 2 team management is configured for 10 teams. If the Script Property already contains eight team names, the backend adds `Team 9` and `Team 10` until an admin saves all 10 final names.

After updating the Apps Script source, deploy a new Web app version for the public team list and owner slot assignments to take effect.

Player email is optional; WhatsApp remains required and is used to prevent duplicate registrations. Confirmation email and email-based player sign-in are available only when an email address is provided. Team-owner email remains required for owner sign-in.

The admin dashboard can edit player names and jersey details, plus owner names, team names, and team logos. Deploy the updated `Code.gs` as a new Web app version before using these admin controls.

The Admin **Website content** tab manages public team cards and partners separately from registrations. The first admin list request creates additive `WebsiteTeams` and `Sponsors` sheets if they do not exist; these actions do not modify the existing `players` or `owners` sheets. Team entries store the team slot, owner display name(s), firm/team name, and a private Drive logo. Partner entries store the partner name, firm name, active/hidden state, and a private Drive logo. Hidden partners are retained and can be re-enabled.

For these website-content controls, deploy the updated `Code.gs` as a new Web app version, then rebuild and deploy the frontend. Public team and partner cards continue to use existing static fallback content until an Admin-managed entry overrides it.
