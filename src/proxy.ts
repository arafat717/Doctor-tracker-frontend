/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";


const publicRoutes = ["/login"];

export async function proxy(request: NextRequest) {
  const cookies = request.cookies;
  const accessToken =
    cookies.get("accessToken")?.value ?? cookies.get("token")?.value ?? null;
  const { pathname } = request.nextUrl;

  const isPublic = publicRoutes.includes(pathname);

  // No token -> only /login is allowed, everything else redirects to /login
  if (!accessToken) {
    if (isPublic) return NextResponse.next();
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated user trying to visit /login -> send them to /
  if (isPublic) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Authenticated user -> allow access to everything else
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
