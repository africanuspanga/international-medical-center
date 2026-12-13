import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/session";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// Guards the CMS. Only runs on /admin and /login so public pages are never
// slowed down by an auth check.
export async function proxy(request: NextRequest) {
  // Before Supabase is connected there is no admin to sign in to.
  if (!isSupabaseConfigured) {
    return request.nextUrl.pathname === "/login" ? NextResponse.next() : NextResponse.redirect(new URL("/login", request.url));
  }
  const { supabase, getResponse } = updateSession(request);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAdmin = user?.app_metadata?.role === "admin";
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin") && !isAdmin) {
    const url = new URL("/login", request.url);
    if (pathname !== "/admin") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (pathname === "/login" && isAdmin) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return getResponse();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
