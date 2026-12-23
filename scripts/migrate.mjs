import { readdirSync, readFileSync } from "node:fs";
import { connect } from "./db.mjs";

// Runs every file in supabase/migrations in order. Each file is safe to run again.
const folder = new URL("../supabase/migrations/", import.meta.url);
const db = await connect();
try {
  for (const file of readdirSync(folder).filter((f) => f.endsWith(".sql")).sort()) {
    await db.query("begin");
    await db.query(readFileSync(new URL(file, folder), "utf8"));
    await db.query("commit");
    console.log("Done:", file);
  }
} catch (e) {
  await db.query("rollback");
  console.error("Failed:", e.message);
  process.exitCode = 1;
} finally {
  await db.end();
}
