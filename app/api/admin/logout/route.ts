import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();
  // Delete the cookie by passing its name
  cookieStore.delete("admin_token");

  return NextResponse.json(
    { message: "Logged out successfully" },
    { status: 200 },
  );
}
