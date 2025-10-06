# Company Details - React App (Vite)

This is a small React app that displays a list of companies and provides filters (search, location, industry). It uses a static JSON file under `public/data/companies.json` as the mock API.

Prereqs
- Node.js 18+ (or recent LTS)

Setup (PowerShell)

```powershell
cd 'C:\Users\nikhil.s5\Downloads\CompanyDetails'
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

If you'd like a real backend later, replace the fetch in `src/context/CompaniesContext.jsx` with your API endpoint and update CORS/proxy as needed.
