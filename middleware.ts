import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const token = req.cookies.get("admin_token")?.value;

  // 1. Check if the user is trying to access the login page
  if (path === "/admin/login") {
    // Optional UX Magic: If they already have a valid token, don't make them log in again.
    // Send them straight to the dashboard.
    if (token) {
      try {
        await jwtVerify(token, JWT_SECRET);
        return NextResponse.redirect(new URL("/admin/dashboard", req.url));
      } catch {
        // Token is invalid, let them stay on the login page
        return NextResponse.next();
      }
    }
    // No token, let them see the login page
    return NextResponse.next();
  }

  // 2. For all OTHER /admin pages, enforce the security check
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  try {
    // 3. Verify the token signature and expiration
    await jwtVerify(token, JWT_SECRET);

    // Token is valid, let them proceed
    return NextResponse.next();
  } catch (error) {
    // Token is invalid or expired, clear it and kick them to login
    const response = NextResponse.redirect(new URL("/admin/login", req.url));
    response.cookies.delete("admin_token");
    return response;
  }
}

// 4. Configure the paths this middleware protects
export const config = {
  // ONLY run this middleware on routes that start with /admin
  matcher: ["/admin/:path*"],
};
