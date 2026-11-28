import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { insertEnquiry, listEnquiries, countRecentByIp, sql } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

// ---------- validation (mirrors src/lib/validation.ts) ----------
const SCHEMES = ["₹1 Lakh", "₹2 Lakhs", "₹3 Lakhs", "₹5 Lakhs", "₹10 Lakhs", "₹20 Lakhs", "₹25 Lakhs", "Not sure yet"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normaliseMobile(raw) {
  let d = String(raw ?? "").replace(/[\s\-().]/g, "");
  if (d.startsWith("+91")) d = d.slice(3);
  else if (d.startsWith("0091")) d = d.slice(4);
  else if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

const str = (v) => (typeof v === "string" ? v.trim() : "");

function validate(body) {
  const b = body && typeof body === "object" ? body : {};
  const data = {
    name: str(b.name),
    mobile: normaliseMobile(b.mobile),
    email: str(b.email),
    scheme: str(b.scheme),
    location: str(b.location),
    message: str(b.message),
  };
  if (data.name.length < 2 || data.name.length > 80) return { error: "Please enter a valid name." };
  if (!data.mobile) return { error: "Please enter a valid 10-digit Indian mobile number." };
  if (data.email && (data.email.length > 120 || !EMAIL_RE.test(data.email))) return { error: "Please enter a valid email address." };
  if (!SCHEMES.includes(data.scheme)) return { error: "Please choose a valid scheme." };
  if (data.location.length < 2 || data.location.length > 100) return { error: "Please enter your location." };
  if (data.message.length > 1000) return { error: "Message is too long." };
  return { data };
}

// ---------- rate limiting ----------
// In-memory limiters don't work on serverless (each instance has its own memory), so the
// limit is enforced against the enquiries table: max 8 stored enquiries per IP per 15 minutes.
const RATE_WINDOW_MIN = 15;
const RATE_MAX = 8;

// ---------- admin auth ----------
function tokenMatches(provided, expected) {
  // Hash both sides so the comparison is constant-time regardless of length.
  const a = crypto.createHash("sha256").update(provided).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_TOKEN || "";
  if (!expected) return res.status(404).json({ error: "Not found" }); // feature disabled
  // Accept "Bearer <token>" (scripts) or HTTP Basic with the token as the password (browser login box).
  const header = req.get("authorization") || "";
  let provided = "";
  const bearer = /^Bearer (.+)$/.exec(header);
  const basic = /^Basic (.+)$/.exec(header);
  if (bearer) provided = bearer[1];
  else if (basic) {
    const decoded = Buffer.from(basic[1], "base64").toString("utf8");
    provided = decoded.slice(decoded.indexOf(":") + 1);
  }
  if (!provided || !tokenMatches(provided, expected)) {
    res.set("WWW-Authenticate", 'Basic realm="Enquiries", charset="UTF-8"');
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

// ---------- admin sheet rendering ----------
const COLUMNS = ["id", "created_at", "name", "mobile", "email", "scheme", "location", "message", "ip"];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmtDate = (v) => new Date(v).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

function renderSheet(rows) {
  const head = COLUMNS.map((c) => `<th>${esc(c.replace("_", " "))}</th>`).join("");
  const body = rows
    .map((r) => `<tr>${COLUMNS.map((c) => `<td>${esc(c === "created_at" ? fmtDate(r[c]) : r[c])}</td>`).join("")}</tr>`)
    .join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Enquiries</title>
<style>
body{font:14px/1.4 system-ui,sans-serif;margin:16px;color:#1a1a1a}
h1{font-size:18px;margin:0 0 4px}p{margin:0 0 12px;color:#555}a{color:#075B24}
.wrap{overflow:auto;border:1px solid #cfd8d3}
table{border-collapse:collapse;width:100%}
th,td{border:1px solid #dfe6e2;padding:6px 10px;text-align:left;vertical-align:top;white-space:nowrap}
td:nth-child(8){white-space:normal;min-width:220px}
th{position:sticky;top:0;background:#075B24;color:#fff;text-transform:capitalize}
tr:nth-child(even) td{background:#f4f8f5}
</style></head><body>
<h1>Enquiries (${rows.length})</h1>
<p>Latest first, times in IST. <a href="?format=csv">Download CSV</a> (opens in Excel / Google Sheets)</p>
<div class="wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div></body></html>`;
}

function renderCsv(rows) {
  // Prefix cells that could be read as spreadsheet formulas.
  const cell = (v) => {
    let s = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const lines = [COLUMNS.join(","), ...rows.map((r) => COLUMNS.map((c) => cell(c === "created_at" ? new Date(r[c]).toISOString() : r[c])).join(","))];
  return "﻿" + lines.join("\r\n");
}

// ---------- app ----------
export function createApp({ serveStatic = false } = {}) {
  const app = express();
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "frame-src": ["'self'", "https://www.google.com"],
          "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          "font-src": ["'self'", "https://fonts.gstatic.com"],
          "img-src": ["'self'", "data:"],
        },
      },
    }),
  );
  const origins = (process.env.CORS_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
  app.use(cors({ origin: origins.length ? origins : false }));
  app.use(express.json({ limit: "20kb" }));

  app.get("/api/health", (_req, res) => {
    res.set("Cache-Control", "no-store");
    res.json({ ok: true });
  });

  // Deeper check that also exercises the database (no credentials or details are returned).
  app.get("/api/health/db", async (_req, res) => {
    res.set("Cache-Control", "no-store");
    try {
      await sql().query("SELECT 1");
      res.json({ ok: true });
    } catch (err) {
      console.error("DB health check failed:", err);
      res.status(503).json({ ok: false });
    }
  });

  app.post("/api/enquiries", async (req, res, next) => {
    try {
      const b = req.body || {};
      // Spam protection: honeypot filled, or form submitted impossibly fast.
      if (str(b.website) !== "" || (typeof b.elapsed === "number" && b.elapsed < 1000)) {
        // Respond like success so bots learn nothing, but store nothing.
        return res.status(202).json({ ok: true });
      }
      const { data, error } = validate(b);
      if (error) return res.status(400).json({ error });

      const ip = req.ip || null;
      if (ip && (await countRecentByIp(ip, RATE_WINDOW_MIN)) >= RATE_MAX) {
        res.set("Retry-After", String(RATE_WINDOW_MIN * 60));
        return res.status(429).json({ error: "Too many enquiries from this connection. Please try again later or call us." });
      }

      const id = await insertEnquiry({ ...data, email: data.email || null, message: data.message || null, ip });
      res.status(201).json({ ok: true, id: Number(id) });
    } catch (err) {
      console.error("Failed to store enquiry:", err);
      res.status(500).json({ error: "We could not save your enquiry right now. Please call us or use WhatsApp." });
    }
  });

  app.get("/api/enquiries", requireAdmin, async (req, res) => {
    try {
      res.set("Cache-Control", "no-store");
      const rows = await listEnquiries(500);
      if (req.query.format === "csv") {
        res.set("Content-Disposition", 'attachment; filename="enquiries.csv"');
        return res.type("text/csv").send(renderCsv(rows));
      }
      // Browsers (Accept: text/html) get the sheet; scripts get JSON.
      if (req.accepts(["json", "html"]) === "html") return res.type("html").send(renderSheet(rows));
      res.json(rows);
    } catch (err) {
      console.error("Failed to list enquiries:", err);
      res.status(500).json({ error: "Unexpected error" });
    }
  });

  app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

  // Local `npm start` only: serve the built frontend with SPA fallback. On Vercel the CDN serves dist/.
  const dist = path.join(root, "dist");
  if (serveStatic && fs.existsSync(dist)) {
    app.use(express.static(dist, { maxAge: "7d", index: false }));
    app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
  }

  // Malformed JSON, oversized bodies, etc. Never leak internals.
  app.use((err, _req, res, _next) => {
    const status = err.status && err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) console.error(err);
    res.status(status).json({ error: status === 500 ? "Unexpected error" : "Invalid request" });
  });

  return app;
}
