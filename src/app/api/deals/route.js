import { NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { formatDealRow, query } from "@/lib/db";
import { parseDealRequest } from "@/lib/deal-validation";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type")?.trim().toLowerCase();
    const search = searchParams.get("search")?.trim();
    const featured = searchParams.get("featured");
    const includeAll = searchParams.get("all") === "true";

    const conditions = [];
    const values = [];

    // Only authenticated admins can query non-available listings
    let canViewAll = false;
    if (includeAll) {
      const session = await getAdminSession().catch(() => null);
      canViewAll = Boolean(session);
    }

    if (!canViewAll) {
      values.push("available");
      conditions.push(`status = $${values.length}`);
    }

    if (type && ["sale", "rent", "commercial"].includes(type)) {
      values.push(type);
      conditions.push(`property_type = $${values.length}`);
    }

    if (featured === "true") {
      conditions.push("is_featured = TRUE");
    }

    if (search) {
      values.push(`%${search}%`);
      const idx = values.length;
      conditions.push(
        `(title ILIKE $${idx} OR location ILIKE $${idx} OR description ILIKE $${idx})`
      );
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const sql = `
      SELECT id, title, price, original_price, price_period, description,
             property_type, location, beds, baths, area_sqm, tag,
             image_urls, is_featured, status, created_at, updated_at
      FROM deals
      ${whereClause}
      ORDER BY is_featured DESC, created_at DESC
    `;

    const result = await query(sql, values);
    return NextResponse.json({
      deals: result.rows.map(formatDealRow),
    });
  } catch (err) {
    console.error("GET /api/deals failed:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch deals." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const parsed = await parseDealRequest(request);
    if (parsed.error) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const d = parsed.data;
    const sql = `
      INSERT INTO deals (
        title, price, original_price, price_period, description,
        property_type, location, beds, baths, area_sqm, tag,
        image_urls, is_featured, status
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING *
    `;

    const values = [
      d.title,
      d.price,
      d.original_price,
      d.price_period,
      d.description,
      d.property_type,
      d.location,
      d.beds,
      d.baths,
      d.area_sqm,
      d.tag,
      d.image_urls,
      d.is_featured,
      d.status,
    ];

    const result = await query(sql, values);
    return NextResponse.json(
      { deal: formatDealRow(result.rows[0]) },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/deals failed:", err);
    return NextResponse.json(
      { error: err.message || "Failed to create deal." },
      { status: 500 }
    );
  }
}
