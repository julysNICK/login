import { NextResponse } from "next/server";

export function proxy(request) {
  const authToken = request.cookies.get("auth-token")?.value;
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/dashboard") && !authToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname.startsWith("/login") && authToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/login"],
};
