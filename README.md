# Shri SR Gobivalam Chits Pvt Ltd – Website

React + TypeScript + Tailwind + Framer Motion + Lucide (frontend) and Node/Express + Neon PostgreSQL (enquiry API), deployable on Vercel.

## Architecture
- **Frontend**: Vite build → `dist/`, served by Vercel's CDN (SPA fallback via `vercel.json`).
- **API**: the Express app in `server/app.js` runs as one Vercel serverless function (`api/index.js`). `server/index.js` runs the same app locally.
- **Database**: Neon PostgreSQL via `@neondatabase/serverless` (stateless HTTP queries, so no connection pool to manage). `DATABASE_URL` is read only on the server.
- **Rate limiting**: max 8 enquiries per IP per 15 minutes, counted in the database (in-memory limiters don't work across serverless instances).

## Environment variables (set in Vercel → Project → Settings → Environment Variables)
| Name | Required | Notes |
|---|---|---|
| `DATABASE_URL` | yes | Neon connection string (use the pooled `-pooler` host, `sslmode=require`). |
| `ADMIN_TOKEN` | optional | Long random string. Enables `GET /api/enquiries`; unset = endpoint returns 404. |
| `CORS_ORIGIN` | optional | Only if the frontend is on a different origin. |

Never prefix these with `VITE_` – that would put them in the public bundle. See `.env.example`.

## Deploy to Vercel
1. Create a Neon project and copy its connection string.
2. Create the schema (from your machine, with `DATABASE_URL` in `.env`):
   ```bash
   npm install
   npm run db:migrate
   ```
3. Copy existing enquiries from the old SQLite file (safe to re-run; the SQLite file is only read):
   ```bash
   npm run db:import-sqlite -- --dry-run    # shows how many rows will be copied
   npm run db:import-sqlite
   ```
4. Push the repo to GitHub, import it in Vercel (framework preset: Vite; `vercel.json` sets the rest), and add `DATABASE_URL` and `ADMIN_TOKEN`.
5. Deploy, then verify:
   ```bash
   curl https://YOUR-DOMAIN/api/health
   curl https://YOUR-DOMAIN/api/health/db
   curl -H "Authorization: Bearer $ADMIN_TOKEN" https://YOUR-DOMAIN/api/enquiries
   ```
   Then submit the enquiry form once and confirm the row appears.

## API
- `GET /api/health`, `GET /api/health/db` – liveness / database check.
- `POST /api/enquiries` – validation, honeypot, time check, DB-backed rate limit, stored in Postgres.
- `GET /api/enquiries` – latest 500; requires `Authorization: Bearer <ADMIN_TOKEN>` (401 if wrong, 404 if disabled).

## Local development
```bash
npm install
cp .env.example .env        # set DATABASE_URL (a Neon dev branch is ideal)
npm run db:migrate
npm run build && npm start  # site + API on http://localhost:3001
```
Or run `npm start` (API) and `npm run dev` (Vite on :5173, proxies /api).

## Where things are
- `src/data/company.ts` – all company details, scheme data, FAQ text, WhatsApp number (919944374182).
- `tailwind.config.js` / `src/index.css` – theme colours and shared styles.
- `server/app.js` – Express app (validation, auth, routes); `server/db.js` – Neon queries.
- `migrations/` – SQL schema migrations; `scripts/` – migration runner and SQLite import.
- `assets-source/` – original logo and brochure images.

## Before publishing (company to confirm)
- CIN shown in the footer comes from the brochure – verify it.
- Chit registration details, regulatory disclosures, scheme agreements, auction rules, Privacy Policy and Terms are placeholders.
- Enquiries are only stored in the database; nobody is notified automatically. Check them via the admin endpoint or add email/WhatsApp notification.
- Member login is intentionally a disabled "Coming Soon" button.
- Set an absolute `og:image` URL once the domain is known.
"# Gobivalam_chit" 
