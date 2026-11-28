import { neon } from "@neondatabase/serverless";

// Neon's HTTP driver sends each query as a stateless HTTPS request, so there is no
// connection pool to exhaust or leak across serverless invocations. The client object
// is cheap; we create it once per warm instance and reuse it.
let client;

export function sql() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    client = neon(url);
  }
  return client;
}

export async function insertEnquiry({ name, mobile, email, scheme, location, message, ip }) {
  const rows = await sql().query(
    `INSERT INTO enquiries (name, mobile, email, scheme, location, message, ip)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [name, mobile, email, scheme, location, message, ip],
  );
  return rows[0].id;
}

export async function listEnquiries(limit = 500) {
  return sql().query(
    `SELECT id, name, mobile, email, scheme, location, message, ip, created_at
     FROM enquiries ORDER BY id DESC LIMIT $1`,
    [limit],
  );
}

/** Number of enquiries stored for this IP inside the window (used for rate limiting). */
export async function countRecentByIp(ip, windowMinutes) {
  const rows = await sql().query(
    `SELECT count(*)::int AS n FROM enquiries
     WHERE ip = $1 AND created_at > now() - ($2 || ' minutes')::interval`,
    [ip, String(windowMinutes)],
  );
  return rows[0].n;
}
