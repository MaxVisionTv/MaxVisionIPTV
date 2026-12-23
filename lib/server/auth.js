import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { sessionClient } from "./supabase";

// The signed-in admin, or null. Checks the session with Supabase and the email against the admins table.
export const getAdmin = cache(async () => {
  const db = await sessionClient();
  const { data, error } = await db.auth.getUser();
  if (error || !data?.user) return null;
  const { data: row } = await db.from("admins").select("email").eq("user_id", data.user.id).maybeSingle();
  return row ? { id: data.user.id, email: row.email, db } : null;
});

// For pages. Actions call getAdmin and answer with a message instead.
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
