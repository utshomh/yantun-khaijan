import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/feedbacks")) return NextResponse.next();

  return NextResponse.json({ status: 404, message: "Route Not Found" });
}

export const config = {
  matcher: "/api/:path",
};
