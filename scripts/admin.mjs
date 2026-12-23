import { randomInt } from "node:crypto";
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { createClient } from "@supabase/supabase-js";

// npm run admin: makes the admin's sign-in. For a new password later, change ADMIN_PASSWORD in .env and run it again.
// The email and password are kept in .env, which git ignores. The website itself never reads them.
const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_Secret_key: secret } = process.env;
if (!url || !secret) throw new Error("Supabase keys are missing from .env");

function keep(name, value) {
  const file = readFileSync(".env", "utf8");
  const line = new RegExp(`^${name}\\s*=.*$`, "m");
  if (line.test(file)) writeFileSync(".env", file.replace(line, () => `${name}=${value}`));
  else appendFileSync(".env", `${file.endsWith("\n") ? "" : "\n"}${name}=${value}\n`);
}

function makePassword() {
  const letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 18 }, () => letters[randomInt(letters.length)]).join("").replace(/(.{6})(?=.)/g, "$1-");
}

let email = process.env.ADMIN_EMAIL?.trim();
if (!email) {
  const ask = createInterface({ input: process.stdin, output: process.stdout });
  email = (await ask.question("Admin email: ")).trim();
  ask.close();
}
email = email.toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That email doesn't look right.");
const password = process.env.ADMIN_PASSWORD?.trim() || makePassword();
if (password.length < 10) throw new Error("ADMIN_PASSWORD needs at least 10 characters.");

const db = createClient(url, secret, { auth: { persistSession: false } });
const { data: list, error: listError } = await db.auth.admin.listUsers({ perPage: 1000 });
if (listError) throw listError;
let user = list.users.find((u) => u.email === email);
const { data, error } = user ? await db.auth.admin.updateUserById(user.id, { password }) : await db.auth.admin.createUser({ email, password, email_confirm: true });
if (error) throw error;
user = data.user;
const { error: rowError } = await db.from("admins").upsert({ user_id: user.id, email });
if (rowError) throw rowError;

keep("ADMIN_EMAIL", email);
keep("ADMIN_PASSWORD", password);
console.log(`Ready. Sign in at /admin as ${email}. The password is in .env, next to ADMIN_PASSWORD.`);
