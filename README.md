# 🏦 Shri SR Gobivalam Chits Pvt Ltd — Official Website

> **Save Today | Grow Tomorrow**

Official website for **Shri SR Gobivalam Chits Pvt Ltd**, a registered chit fund company based in Gobichettipalayam, Erode District, Tamil Nadu. The site showcases chit fund schemes (₹1 Lakh – ₹25 Lakhs), provides company information, and captures customer enquiries.

---

## ✨ Features

- 🎨 **Modern UI** — Responsive design with smooth Framer Motion animations and a forest-green & gold brand palette
- 📱 **Mobile-first** — Fully responsive layout optimised for all screen sizes
- 📋 **Chit Schemes** — Interactive scheme cards with filtering (Small / Mid / Large)
- 🏛️ **Live Auction Explainer** — Animated step-by-step auction process visualisation
- 📝 **Enquiry Form** — Client + server validation, honeypot spam trap, and DB-backed rate limiting
- 📊 **Admin Dashboard** — Browser-based enquiry viewer with HTML table, JSON API, and CSV export
- 🔒 **Security** — Helmet CSP headers, constant-time token comparison, CORS, HSTS
- 💬 **WhatsApp Integration** — Floating action button for instant customer messaging
- 🗺️ **Google Maps** — Embedded office location
- 🌐 **SEO Ready** — Open Graph meta tags, structured data (JSON-LD), semantic HTML
- 🇮🇳 **Bilingual** — Tamil typography support with Noto Serif/Sans Tamil fonts

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS 3, Framer Motion, Lucide Icons, React Router 6 |
| **Backend** | Node.js 20+, Express 4, Helmet, CORS |
| **Database** | Neon PostgreSQL (serverless driver — `@neondatabase/serverless`) |
| **Deployment** | Vercel (CDN + serverless functions) |

---

## 📁 Project Structure

```
chit_web/
├── api/
│   └── index.js              # Vercel serverless entry point
├── assets-source/             # Original logo & brochure images
├── migrations/
│   └── 001_create_enquiries.sql  # Database schema
├── public/
│   └── images/                # Favicon & app icons
├── scripts/
│   ├── migrate.js             # Database migration runner
│   └── import-sqlite.js       # SQLite → Postgres import tool
├── server/
│   ├── app.js                 # Express app (routes, validation, auth)
│   ├── db.js                  # Neon database queries
│   └── index.js               # Local development server
├── src/
│   ├── components/
│   │   ├── About.tsx          # Company story section
│   │   ├── Contact.tsx        # Contact details & Google Maps
│   │   ├── EnquiryForm.tsx    # Multi-field enquiry form
│   │   ├── EnquiryModal.tsx   # Enquiry popup modal
│   │   ├── Faq.tsx            # Accordion FAQ section
│   │   ├── Features.tsx       # Company highlights
│   │   ├── Hero.tsx           # Landing hero banner
│   │   ├── HowItWorks.tsx     # Step-by-step chit process
│   │   ├── LiveAuction.tsx    # Auction explainer animation
│   │   ├── Navbar.tsx         # Responsive navigation bar
│   │   ├── Schemes.tsx        # Chit scheme cards + filters
│   │   ├── WhatsAppFab.tsx    # Floating WhatsApp button
│   │   └── ...                # Layout, Footer, UI primitives
│   ├── data/
│   │   └── company.ts         # All company details & scheme data
│   ├── lib/
│   │   ├── api.ts             # Frontend API client
│   │   ├── hooks.ts           # Custom React hooks
│   │   └── validation.ts      # Shared form validation
│   ├── pages/
│   │   ├── Home.tsx           # Landing page (all sections)
│   │   ├── Legal.tsx          # Privacy Policy & Terms
│   │   └── NotFound.tsx       # 404 page
│   ├── App.tsx                # Route definitions
│   ├── main.tsx               # React entry point
│   └── index.css              # Tailwind base + custom styles
├── .env.example               # Environment variable template
├── .gitignore
├── index.html                 # Vite HTML entry (SEO meta, fonts, JSON-LD)
├── package.json
├── tailwind.config.js         # Brand colours & font families
├── tsconfig.json
├── vercel.json                # Vercel deployment config (rewrites, CSP headers)
└── vite.config.ts             # Vite config with API proxy
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 20+** (the Neon serverless driver requires Node 19+)
- **Neon PostgreSQL** account ([neon.tech](https://neon.tech)) — free tier is sufficient

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/hems06/Gobivalam_chit.git
cd Gobivalam_chit

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env and set DATABASE_URL (from Neon dashboard)

# 4. Run database migrations
npm run db:migrate

# 5. Start the development server
npm run dev        # Frontend on http://localhost:5173 (proxies /api to :3001)
npm start          # API server on http://localhost:3001
```

> **Tip:** Run `npm start` and `npm run dev` in two terminals for hot-reloading frontend with live API.

### Production Build

```bash
npm run build && npm start  # Serves both site & API on http://localhost:3001
```

---

## ⚙️ Environment Variables

Set these in your `.env` file (locally) or in **Vercel → Project → Settings → Environment Variables** (production).

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ Yes | Neon PostgreSQL connection string. Use the pooled (`-pooler`) host with `sslmode=require`. |
| `ADMIN_TOKEN` | ❌ Optional | Long random string (generate with `openssl rand -hex 32`). Enables the admin enquiry dashboard at `/api/enquiries`. If unset, the endpoint returns 404. |
| `CORS_ORIGIN` | ❌ Optional | Comma-separated allowed origins. Only needed if the frontend is on a different domain. |
| `PORT` | ❌ Optional | Local server port (default: `3001`). |

> ⚠️ **Never** prefix these with `VITE_` — that would expose them in the browser bundle.

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | None | Liveness check → `{ ok: true }` |
| `GET` | `/api/health/db` | None | Database connectivity check |
| `POST` | `/api/enquiries` | None | Submit an enquiry (validated, rate-limited: 8 per IP per 15 min) |
| `GET` | `/api/enquiries` | Admin | Retrieve latest 500 enquiries |

### Admin Authentication

The `GET /api/enquiries` endpoint supports two auth methods:

- **Bearer token** (for scripts): `Authorization: Bearer <ADMIN_TOKEN>`
- **HTTP Basic** (for browsers): Any username, `ADMIN_TOKEN` as password

### Response Formats

| Accept / Query | Format |
|---|---|
| Browser (`text/html`) | Interactive HTML table (IST timestamps, sticky headers) |
| Script (`application/json`) | JSON array |
| `?format=csv` | CSV download (Excel/Google Sheets compatible) |

---

## 🏢 Chit Schemes

| Scheme Value | Monthly Contribution | Members | Duration |
|---|---|---|---|
| ₹1 Lakh | ₹5,000 | 20 | 20 months |
| ₹2 Lakhs | ₹10,000 | 20 | 20 months |
| ₹3 Lakhs | ₹15,000 | 20 | 20 months |
| ₹5 Lakhs | ₹25,000 | 20 | 20 months |
| ₹10 Lakhs | ₹50,000 | 20 | 20 months |
| ₹20 Lakhs | ₹1,00,000 | 20 | 20 months |
| ₹25 Lakhs | ₹1,25,000 | 20 | 20 months |

---

## 🌐 Deployment (Vercel)

1. **Create a Neon project** and copy the pooled connection string
2. **Run migrations** locally:
   ```bash
   npm install
   npm run db:migrate
   ```
3. *(Optional)* **Import existing SQLite data**:
   ```bash
   npm run db:import-sqlite -- --dry-run   # Preview
   npm run db:import-sqlite                # Execute
   ```
4. **Push to GitHub** and import the repo in Vercel
   - Framework preset: **Vite**
   - `vercel.json` handles all routing & header configuration
5. **Add environment variables** (`DATABASE_URL`, `ADMIN_TOKEN`) in Vercel settings
6. **Deploy** and verify:
   ```bash
   curl https://YOUR-DOMAIN/api/health
   curl https://YOUR-DOMAIN/api/health/db
   curl -H "Authorization: Bearer $ADMIN_TOKEN" https://YOUR-DOMAIN/api/enquiries
   ```

---

## 🔧 Troubleshooting

| Problem | Solution |
|---|---|
| `/api/enquiries` returns `{"error":"Unauthorized"}` | Log in via browser login box (password = `ADMIN_TOKEN`) or use Bearer auth |
| `/api/enquiries` returns 404 | `ADMIN_TOKEN` is not set or the server was started before it was configured |
| 500 errors / `/api/health/db` fails | Check `DATABASE_URL` and ensure `npm run db:migrate` has been executed |
| Rate limited (429) | Max 8 enquiries per IP per 15 minutes — wait and retry, or call directly |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Vercel CDN                        │
│  ┌──────────────┐    ┌────────────────────────────┐  │
│  │  Static SPA  │    │   Serverless Function      │  │
│  │  (dist/)     │    │   api/index.js → Express   │  │
│  │  React App   │    │   - POST /api/enquiries    │  │
│  │  Vite Build  │    │   - GET  /api/enquiries    │  │
│  │              │    │   - GET  /api/health[/db]  │  │
│  └──────────────┘    └──────────┬─────────────────┘  │
│                                 │                    │
└─────────────────────────────────│────────────────────┘
                                  │ Neon serverless driver
                                  │ (HTTP, no connection pool)
                              ┌───▼───────────────┐
                              │  Neon PostgreSQL   │
                              │  enquiries table   │
                              └───────────────────┘
```

---

## 📄 License

This project is proprietary software for **Shri SR Gobivalam Chits Pvt Ltd**.

---

## 📞 Contact

**Shri SR Gobivalam Chits Pvt Ltd**
📍 Palaniyappa Complex, Vellalapalayam Pirivu, Gobichettipalayam, Erode District – 638476, Tamil Nadu, India
📞 94885 46398 | 99443 74182 | 93426 04339
📧 shrisrgobivalamchits@gmail.com
