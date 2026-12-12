import { cache } from "react";
import { connection } from "next/server";
import { formatDealRow, query } from "@/lib/db";

export async function getAvailableDeals() {
  const result = await query(
    `SELECT *
     FROM deals
     WHERE status = 'available'
     ORDER BY is_featured DESC, created_at DESC`
  );
  return result.rows.map(formatDealRow);
}

export const getAvailableDealById = cache(async (rawId) => {
  await connection();

  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id <= 0) return null;

  const result = await query(
    "SELECT * FROM deals WHERE id = $1 AND status = 'available' LIMIT 1",
    [id]
  );
  return formatDealRow(result.rows[0]);
});
