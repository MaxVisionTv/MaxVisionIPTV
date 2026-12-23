import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { authCookie } from "./cookie";

const url = () => process.env.NEXT_PUBLIC_SUPABASE_URL;

// Acts as the signed-in admin, so the database's own rules (RLS) apply to everything it does.
export async function sessionClient() {
  const store = await cookies();
  return createServerClient(url(), process.env.NEXT_Publishable_key, {
    cookieOptions: authCookie,
    cookies: {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Pages can't set cookies while rendering; proxy.js refreshes the session instead.
        }
      },
    },
  });
}

// Skips RLS. Only for the sign-in attempt counter.
export const serviceClient = () =>
  createClient(url(), process.env.SUPABASE_Secret_key, { auth: { persistSession: false, autoRefreshToken: false } });
