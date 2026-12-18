import { NextRequest, NextResponse } from "next/server";

const locales = ["th", "en"];
const defaultLocale = "th";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // เข้า localhost:3000 เฉยๆ ให้ไปหน้า login เสมอ
  if (pathname === "/") {
    request.nextUrl.pathname = `/${defaultLocale}/login`;
    return NextResponse.redirect(request.nextUrl);
  }
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
