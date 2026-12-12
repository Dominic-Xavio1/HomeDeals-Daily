import pg from "pg";

const { Pool } = pg;

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL environment variable is not configured. Add it to .env.local."
    );
  }

  const isLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");

  return new Pool({
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 10,
  });
}

export function getPool() {
  if (!globalThis.__hddPgPool) {
    globalThis.__hddPgPool = createPool();
  }
  return globalThis.__hddPgPool;
}

export async function query(text, params = []) {
  const pool = getPool();
  return pool.query(text, params);
}

export function formatDealRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    price: Number(row.price),
    original_price:
      row.original_price !== null && row.original_price !== undefined
        ? Number(row.original_price)
        : null,
    price_period: row.price_period || "",
    description: row.description || "",
    property_type: row.property_type,
    location: row.location,
    beds: row.beds !== null && row.beds !== undefined ? Number(row.beds) : null,
    baths:
      row.baths !== null && row.baths !== undefined ? Number(row.baths) : null,
    area_sqm:
      row.area_sqm !== null && row.area_sqm !== undefined
        ? Number(row.area_sqm)
        : null,
    tag: row.tag || "Featured",
    image_urls: Array.isArray(row.image_urls) ? row.image_urls : [],
    is_featured: Boolean(row.is_featured),
    status: row.status || "available",
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}
