-- HomeDeals Daily PostgreSQL Schema
-- Run with: psql "$DATABASE_URL" -f db/schema.sql (or: npm run db:migrate)

CREATE TABLE IF NOT EXISTS admin_users (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  username TEXT NOT NULL UNIQUE CHECK (username = LOWER(username)),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS deals (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  original_price NUMERIC(12, 2) CHECK (original_price IS NULL OR original_price >= 0),
  price_period TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  property_type TEXT NOT NULL CHECK (property_type IN ('sale', 'rent', 'commercial')),
  location TEXT NOT NULL,
  beds INTEGER CHECK (beds IS NULL OR beds >= 0),
  baths INTEGER CHECK (baths IS NULL OR baths >= 0),
  area_sqm INTEGER CHECK (area_sqm IS NULL OR area_sqm > 0),
  tag TEXT NOT NULL DEFAULT 'Featured',
  image_urls TEXT[] NOT NULL DEFAULT '{}',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'sold', 'rented')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_deals_status_featured_created
  ON deals (status, is_featured DESC, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_deals_property_type
  ON deals (property_type);
