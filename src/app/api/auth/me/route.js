import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ authenticated: false, user: null });
    }
    return NextResponse.json({
      authenticated: true,
      user: {
        username: session.username || "admin",
        loginMethod:
          session.loginMethod === "master-key" ? "master-key" : null,
      },
    });
  } catch {
    return NextResponse.json({ authenticated: false, user: null });
  }
}
