"use server";

import { createHmac } from "node:crypto";
import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { CONTENT_TAG } from "@/lib/content";
import { cleanSection } from "@/lib/content/clean";
import { getPage, getSection, pages } from "@/lib/content/schema";
import { getAdmin } from "@/lib/server/auth";
import { loadContent } from "@/lib/server/editor";
import { imageEndpoint } from "@/lib/server/imagekit";
import { deleteReplaced, pictures } from "@/lib/server/media";
import { serviceClient, sessionClient } from "@/lib/server/supabase";

const SIGNED_OUT = { ok: false, message: "You have been signed out. Open the sign-in page in a new tab, sign in, then save again." };
const FAILED = { ok: false, message: "Something went wrong on our side. Your changes are still here, please try again." };
const WINDOW_MINUTES = 15;
const MAX_ATTEMPTS = 8;

async function callerHash() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  return createHmac("sha256", process.env.SUPABASE_Secret_key).update(ip).digest("hex");
}

export async function login(_, form) {
  const email = String(form.get("email") || "").trim().toLowerCase().slice(0, 200);
  const password = String(form.get("password") || "").slice(0, 200);
  if (!email || !password) return { message: "Write your email and password.", email };

  let signedIn = false;
  try {
    const attempts = serviceClient().from("login_attempts");
    const ip_hash = await callerHash();
    const since = new Date(Date.now() - WINDOW_MINUTES * 60000).toISOString();
    const { count, error: countError } = await attempts.select("id", { count: "exact", head: true }).eq("ip_hash", ip_hash).gte("created_at", since);
    if (countError) throw countError;
    if (count >= MAX_ATTEMPTS) return { message: `Too many tries. Please wait ${WINDOW_MINUTES} minutes.`, email };

    const db = await sessionClient();
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (!error && data.user) {
      const { data: row } = await db.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
      signedIn = Boolean(row);
      if (!signedIn) await db.auth.signOut({ scope: "local" });
    }
    if (!signedIn) {
      await serviceClient().from("login_attempts").insert({ ip_hash });
      return { message: "That email and password don't match.", email };
    }
    await serviceClient().from("login_attempts").delete().or(`ip_hash.eq.${ip_hash},created_at.lt.${since}`);
  } catch (e) {
    console.error("Sign-in failed:", e.message);
    return { message: "Could not sign you in right now. Please try again.", email };
  }
  redirect("/admin");
}

export async function logout() {
  const db = await sessionClient();
  await db.auth.signOut({ scope: "local" });
  redirect("/admin/login");
}

// changes: { [section]: data }. Nothing is saved unless every section is fine.
export async function savePage(page, changes) {
  try {
    const admin = await getAdmin();
    if (!admin) return SIGNED_OUT;
    if (!getPage(page) || !changes || typeof changes !== "object") return FAILED;

    // Uploads that still exist, so a picture deleted meanwhile can't be saved again.
    const uploads = [...pictures(changes)].filter((src) => src.startsWith("https://"));
    let stored = new Set();
    if (uploads.length) {
      const { data, error } = await admin.db.from("media").select("url").in("url", uploads);
      if (error) throw error;
      stored = new Set(data.map((m) => m.url));
    }

    const saved = {};
    const errors = {};
    for (const [section, data] of Object.entries(changes)) {
      const result = cleanSection(page, section, data, imageEndpoint(), stored);
      if (result.errors.length) errors[section] = result.errors.map((e) => ({ path: e.path.join("."), message: e.message }));
      else saved[section] = result.data;
    }
    if (Object.keys(errors).length) return { ok: false, errors, message: "Some fields need fixing before this can be saved." };

    const rows = Object.entries(saved).map(([section, data]) => ({ page, section, data }));
    if (rows.length) {
      const { data: before, error: beforeError } = await admin.db.from("site_content").select("data").eq("page", page).in("section", Object.keys(saved));
      if (beforeError) throw beforeError;
      const { error } = await admin.db.from("site_content").upsert(rows);
      if (error) throw error;
      updateTag(CONTENT_TAG);
      // Runs once the answer is sent: a slow or failed clean-up never holds up a save.
      after(() => deleteReplaced(admin.db, pictures(before)).catch((e) => console.error("Picture clean-up failed:", e.message)));
    }
    return { ok: true, saved, message: "Saved. The website is updated." };
  } catch (e) {
    console.error("Save failed:", e.message);
    return FAILED;
  }
}

export async function getHistory(page, section) {
  try {
    const admin = await getAdmin();
    if (!admin) return SIGNED_OUT;
    if (!getSection(page, section)) return FAILED;
    const { data, error } = await admin.db
      .from("site_content_history")
      .select("id, data, saved_at, saved_by")
      .match({ page, section })
      .order("id", { ascending: false })
      .limit(20);
    if (error) throw error;
    const { data: media, error: mediaError } = await admin.db.from("media").select("url");
    if (mediaError) throw mediaError;
    const stored = new Set(media.map((m) => m.url));
    return { ok: true, versions: data, deleted: [...pictures(data)].filter((src) => src.startsWith("https://") && !stored.has(src)) };
  } catch (e) {
    console.error("History failed:", e.message);
    return { ok: false, message: "Could not load the earlier versions." };
  }
}

export async function listMedia() {
  try {
    const admin = await getAdmin();
    if (!admin) return SIGNED_OUT;
    const { data, error } = await admin.db.from("media").select("id, url, name, width, height, bytes, created_at").order("created_at", { ascending: false }).limit(500);
    if (error) throw error;
    return { ok: true, media: data };
  } catch (e) {
    console.error("Media list failed:", e.message);
    return { ok: false, message: "Could not load the pictures." };
  }
}

export async function changePassword(_, form) {
  try {
    const admin = await getAdmin();
    if (!admin) return SIGNED_OUT;
    const current = String(form.get("current") || "");
    const next = String(form.get("next") || "");
    if (next.length < 10 || next.length > 72) return { ok: false, message: "The new password needs 10 to 72 characters." };
    if (next !== String(form.get("again") || "")) return { ok: false, message: "The two new passwords are not the same." };
    const { error: wrong } = await admin.db.auth.signInWithPassword({ email: admin.email, password: current });
    if (wrong) return { ok: false, message: "The current password is not right." };
    const { error } = await admin.db.auth.updateUser({ password: next });
    if (error) return { ok: false, message: error.code === "same_password" ? "Pick a password you are not using now." : "Could not change the password. Try a longer one." };
    await admin.db.auth.signOut({ scope: "others" });
    return { ok: true, message: "Password changed. Other devices have been signed out." };
  } catch (e) {
    console.error("Password change failed:", e.message);
    return { ok: false, message: "Could not change the password right now." };
  }
}

// Every field on the site with its current words, for the search box.
export async function getSearchIndex() {
  try {
    const admin = await getAdmin();
    if (!admin) return [];
    const { content } = await loadContent(admin.db);
    const words = (v) => {
      if (Array.isArray(v)) return v.map(words).join(" ");
      if (v && typeof v === "object") return v.src ? v.alt || "" : Object.values(v).map(words).join(" ");
      return typeof v === "string" || typeof v === "number" ? String(v) : "";
    };
    return pages.flatMap((p) =>
      p.sections.flatMap((s) => [
        { page: p.key, section: s.key, title: s.label, where: p.label, text: s.about || "" },
        ...s.fields.map((f) => ({ page: p.key, section: s.key, title: f.label, where: `${p.label}, ${s.label}`, text: words(content[p.key][s.key][f.name]).slice(0, 6000) })),
      ]),
    );
  } catch (e) {
    console.error("Search failed:", e.message);
    return [];
  }
}
