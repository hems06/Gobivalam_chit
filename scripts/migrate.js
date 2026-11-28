// Applies migrations/*.sql in order, once each. Usage: npm run db:migrate
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { neon } from "@neondatabase/serverless";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "migrations");
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);

await sql.query("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())");
const done = new Set((await sql.query("SELECT name FROM schema_migrations")).map((r) => r.name));

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
  if (done.has(file)) {
    console.log(`skip   ${file}`);
    continue;
  }
  // Split on statement boundaries; migrations here contain no semicolons inside strings/functions.
  const statements = fs.readFileSync(path.join(dir, file), "utf8").split(/;\s*(?:\r?\n|$)/).map((s) => s.trim()).filter(Boolean);
  await sql.transaction([
    ...statements.map((s) => sql.query(s)),
    sql.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]),
  ]);
  console.log(`apply  ${file}`);
}
console.log("Migrations up to date.");
