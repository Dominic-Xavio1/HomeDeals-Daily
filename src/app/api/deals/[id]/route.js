import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { deleteImagesByUrls } from "@/lib/cloudinary";
import { formatDealRow, query } from "@/lib/db";
import { parseDealRequest } from "@/lib/deal-validation";

function parseId(rawId) {
  const num = Number(rawId);
  if (!Number.isInteger(num) || num <= 0) return null;
  return num;
}

export async function GET(_request, { params }) {
  try {
    const { id: rawId } = await params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid deal ID." }, { status: 400 });
    }

    const result = await query("SELECT * FROM deals WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Deal not found." }, { status: 404 });
    }

    return NextResponse.json({ deal: formatDealRow(result.rows[0]) });
  } catch (err) {
    console.error("GET /api/deals/[id] failed:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch deal." },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id: rawId } = await params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid deal ID." }, { status: 400 });
    }

    const existingResult = await query("SELECT * FROM deals WHERE id = $1", [
      id,
    ]);
    if (existingResult.rows.length === 0) {
      return NextResponse.json({ error: "Deal not found." }, { status: 404 });
    }
    const existing = formatDealRow(existingResult.rows[0]);

    const parsed = await parseDealRequest(request, existing);
    if (parsed.error) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const d = parsed.data;
    const updateSql = `
      UPDATE deals
      SET title = $1,
          price = $2,
          original_price = $3,
          price_period = $4,
          description = $5,
          property_type = $6,
          location = $7,
          beds = $8,
          baths = $9,
          area_sqm = $10,
          tag = $11,
          image_urls = $12,
          is_featured = $13,
          status = $14,
          updated_at = NOW()
      WHERE id = $15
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
      id,
    ];

    const updatedResult = await query(updateSql, values);
    const updatedDeal = formatDealRow(updatedResult.rows[0]);

    const removedUrls = existing.image_urls.filter(
      (url) => !updatedDeal.image_urls.includes(url)
    );
    if (removedUrls.length > 0) {
      await deleteImagesByUrls(removedUrls);
    }

    return NextResponse.json({ deal: updatedDeal });
  } catch (err) {
    console.error("PUT /api/deals/[id] failed:", err);
    return NextResponse.json(
      { error: err.message || "Failed to update deal." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id: rawId } = await params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid deal ID." }, { status: 400 });
    }

    const result = await query(
      "DELETE FROM deals WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Deal not found." }, { status: 404 });
    }

    const deletedDeal = formatDealRow(result.rows[0]);
    if (deletedDeal.image_urls.length > 0) {
      await deleteImagesByUrls(deletedDeal.image_urls);
    }

    return NextResponse.json({ deleted: true, id: deletedDeal.id });
  } catch (err) {
    console.error("DELETE /api/deals/[id] failed:", err);
    return NextResponse.json(
      { error: err.message || "Failed to delete deal." },
      { status: 500 }
    );
  }
}
