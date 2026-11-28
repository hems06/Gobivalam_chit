// One-time, idempotent copy of existing SQLite enquiries into Neon.
// Usage: npm run db:import-sqlite [-- path/to/enquiries.db] [--dry-run]
// The SQLite file is opened read-only and never modified. Original ids are preserved, and rows
// whose id already exists in Postgres are skipped, so the script is safe to re-run.
import "dotenv/config";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const file = path.resolve(args.find((a) => !a.startsWith("--")) || process.env.DATABASE_FILE || "server/data/enquiries.db");

if (!process.env.DATABASE_URL && !dryRun) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

let Database;
try {
  ({ default: Database } = await import("better-sqlite3"));
} catch {
  console.error("better-sqlite3 is not installed (it is an optional dependency). Run: npm install better-sqlite3");
  process.exit(1);
}

const lite = new Database(file, { readonly: true, fileMustExist: true });
const rows = lite.prepare("SELECT * FROM enquiries ORDER BY id").all();
console.log(`SQLite: ${rows.length} enquiries in ${file}`);
if (dryRun) process.exit(0);

const sql = neon(process.env.DATABASE_URL);
let inserted = 0;
for (const r of rows) {
  // SQLite stores datetime('now') as UTC "YYYY-MM-DD HH:MM:SS".
  const createdAt = /Z|[+-]\d\d:?\d\d$/.test(r.created_at) ? r.created_at : `${String(r.created_at).replace(" ", "T")}Z`;
  const res = await sql.query(
    `INSERT INTO enquiries (id, name, mobile, email, scheme, location, message, ip, created_at)
     OVERRIDING SYSTEM VALUE
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     ON CONFLICT (id) DO NOTHING RETURNING id`,
    [r.id, r.name, r.mobile, r.email, r.scheme, r.location, r.message, r.ip, createdAt],
  );
  inserted += res.length;
}

// Move the identity sequence past the imported ids so new enquiries don't collide.
await sql.query(
  "SELECT setval(pg_get_serial_sequence('enquiries', 'id'), GREATEST((SELECT COALESCE(MAX(id), 0) FROM enquiries), 1))",
);

const [{ n }] = await sql.query("SELECT count(*)::int AS n FROM enquiries");
console.log(`Imported ${inserted}, skipped ${rows.length - inserted} already present. Postgres now holds ${n} enquiries.`);
