# Jain Turf Cricket

React and Tailwind frontend with a separate Google Apps Script backend for BJS Premier League.

## Project structure

```text
jain-turf-cricket/
├── frontend/   # React + Vite + Tailwind public site and admin dashboard
├── backend/    # Google Apps Script backend ok
├── images/     # Original asset collection
└── README.md
```

## Frontend setup

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

The frontend includes the current public Apps Script `/exec` URL by default. To use a different backend, set `VITE_SHEETS_URL` in `frontend/.env`.

Build the production frontend:

```powershell
npm run build
npm run preview
```

Routes:

- `/` - public league website
- `/admin` - admin dashboard

## Deploy to Netlify from GitHub

The root `netlify.toml` configures Netlify to build the Vite app in `frontend/`, publish `frontend/dist/`, and route `/admin` back to the app.

1. Create an empty GitHub repository (do not initialize it with a README or other files).
2. In PowerShell, run these commands from the project root (`jain-turf-cricket`), replacing the URL with your repository URL:

   ```powershell
   git init
   git add .
   git commit -m "Initial BJS Premier League website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. In Netlify, choose **Add new site → Import an existing project**, connect GitHub, and select that repository. Netlify will use `netlify.toml` for the build settings.
4. No Netlify environment variable is required for the configured backend. If you use a different Apps Script deployment, add `VITE_SHEETS_URL` to the Netlify site's environment variables and redeploy.
5. After the first push, future deployments happen automatically when you run:

   ```powershell
   git add .
   git commit -m "Describe your update"
   git push
   ```

Do not commit `frontend/.env`; it is ignored by Git. Values prefixed with `VITE_` are included in the public website bundle, so do not put passwords, private keys, or other secrets in them. The Google Apps Script backend must still be deployed separately.

## Backend setup

Deploy `backend/Code.gs` in Google Apps Script using `backend/README.md`.
