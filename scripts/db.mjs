import { readFileSync } from "node:fs";
import pg from "pg";

// Shared by the scripts in this folder. Run them with: node --env-file=.env scripts/<name>.mjs
export async function connect() {
  const raw = process.env.Direct_connection_str;
  if (!raw) throw new Error("Direct_connection_str is missing from .env");
  const url = new URL(raw);
  url.search = "";
  const client = new pg.Client({
    connectionString: url.href,
    ssl: { ca: readFileSync(new URL("./supabase-ca.crt", import.meta.url), "utf8"), rejectUnauthorized: true },
    connectionTimeoutMillis: 15000,
  });
  await client.connect();
  return client;
}
