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
7. Copy the `/exec` URL into `frontend/.env` as `VITE_SHEETS_URL`.

The backend adds the `coOwnerName` and `teamNumber` columns to the owners sheet automatically. Existing owner entries are assigned slots in sheet order when the public team list is loaded or the next owner registers. New slots are reserved in submission order; rejected applications release their slot for the next registration.

Team logos are optional JPG, PNG, or WebP uploads (up to 3 MB) and remain private in Drive. The public team list exposes only team names and owner name(s) after admin approval and payment verification; the logo endpoint serves a logo only when that same gate is met.

Season 2 team management is configured for 10 teams. If the Script Property already contains eight team names, the backend adds `Team 9` and `Team 10` until an admin saves all 10 final names.

After updating the Apps Script source, deploy a new Web app version for the public team list and owner slot assignments to take effect.
