import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // 1. Verify credentials against your ultra-secure environment variables
    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 },
      );
    }

    // 2. Create the JWT Token (Expires in 8 hours)
    const alg = "HS256";
    const jwt = await new SignJWT({ role: "admin", email })
      .setProtectedHeader({ alg })
      .setIssuedAt()
      .setExpirationTime("8h")
      .sign(JWT_SECRET);

    // 3. Set the HttpOnly Cookie
    // This is what makes it bulletproof. JS cannot access this cookie.
    const cookieStore = await cookies();
    cookieStore.set("admin_token", jwt, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Must be true in production (HTTPS)
      sameSite: "strict", // Prevents CSRF attacks
      maxAge: 60 * 60 * 8, // 8 hours
      path: "/",
    });

    return NextResponse.json({ message: "Authorized" }, { status: 200 });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
