import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { authCookie } from "./lib/server/cookie";

// Keeps the admin's session fresh and sends signed-out visitors to the sign-in page.
// Pages and actions check the admin again themselves.
export async function proxy(request) {
  let response = NextResponse.next({ request });
  const refreshed = [];
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_Publishable_key, {
    cookieOptions: authCookie,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        refreshed.push(...list);
      },
    },
  });

  let user = null;
  try {
    user = (await supabase.auth.getUser()).data.user;
  } catch (e) {
    console.error("Session check failed:", e.message);
  }

  if (!user && request.nextUrl.pathname !== "/admin/login") {
    // A redirect would throw away unsaved work, so saves and uploads get a plain "no".
    // Next.js only passes the words of an answer on to the form when its type is exactly text/plain.
    response =
      request.method === "GET"
        ? NextResponse.redirect(new URL("/admin/login", request.url))
        : request.headers.has("next-action")
        ? new NextResponse("You have been signed out. Open the sign-in page in a new tab, sign in, then save again.", { status: 401, headers: { "Content-Type": "text/plain" } })
        : NextResponse.json({ ok: false, message: "You have been signed out. Please sign in again." }, { status: 401 });
  }
  refreshed.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
