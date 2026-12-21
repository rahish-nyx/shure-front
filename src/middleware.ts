import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const p = req.nextUrl.pathname;
  if (p.startsWith("/admin") && p !== "/admin/login" && !req.auth) {
    return NextResponse.redirect(new URL("/admin/login", req.nextUrl));
  }
  return NextResponse.next();
});

export const config = { matcher: ["/admin", "/admin/:path*"] };
