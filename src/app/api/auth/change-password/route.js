import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import {
  hashAdminPassword,
  verifyAdminPassword,
} from "@/lib/admin-password";
import { query } from "@/lib/db";

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;

export async function POST(request) {
  const { session, errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "A valid JSON request body is required." },
        { status: 400 }
      );
    }

    const currentPassword =
      typeof body?.currentPassword === "string" ? body.currentPassword : "";
    const newPassword =
      typeof body?.newPassword === "string" ? body.newPassword : "";

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: "Current and new passwords are required." },
        { status: 400 }
      );
    }
    if (
      newPassword.length < MIN_PASSWORD_LENGTH ||
      newPassword.length > MAX_PASSWORD_LENGTH
    ) {
      return NextResponse.json(
        {
          error: `New password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters.`,
        },
        { status: 400 }
      );
    }
    if (currentPassword === newPassword) {
      return NextResponse.json(
        { error: "New password must be different from the current password." },
        { status: 400 }
      );
    }

    const adminResult = await query(
      "SELECT id, password_hash FROM admin_users WHERE username = LOWER($1) LIMIT 1",
      [session.username]
    );
    const admin = adminResult.rows[0];
    if (!admin) {
      return NextResponse.json(
        { error: "Admin account not found." },
        { status: 401 }
      );
    }

    const isCurrentPasswordValid = await verifyAdminPassword(
      currentPassword,
      admin.password_hash
    );
    if (!isCurrentPasswordValid) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }

    const newPasswordHash = await hashAdminPassword(newPassword);
    const updateResult = await query(
      `UPDATE admin_users
       SET password_hash = $1
       WHERE id = $2 AND password_hash = $3
       RETURNING username`,
      [newPasswordHash, admin.id, admin.password_hash]
    );
    if (!updateResult.rowCount) {
      return NextResponse.json(
        { error: "Password changed before this request completed. Please retry." },
        { status: 409 }
      );
    }

    return NextResponse.json({ updated: true });
  } catch (error) {
    console.error("POST /api/auth/change-password failed:", error);
    return NextResponse.json(
      { error: "Unable to change password right now." },
      { status: 500 }
    );
  }
}
