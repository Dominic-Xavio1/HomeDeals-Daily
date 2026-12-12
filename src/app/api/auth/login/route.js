import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getAdminCookieOptions,
  signAdminToken,
  verifyAdminCredentials,
} from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const username = typeof body?.username === "string" ? body.username : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!username.trim() || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const isValid = await verifyAdminCredentials(username, password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const adminUser = username.trim().toLowerCase();
    const token = await signAdminToken({
      role: "admin",
      username: adminUser,
    });

    const response = NextResponse.json({
      authenticated: true,
      user: { username: adminUser },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());
    return response;
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Unable to complete login." },
      { status: 500 }
    );
  }
}
