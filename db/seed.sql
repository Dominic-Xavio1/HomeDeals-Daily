-- HomeDeals Daily Initial Seed Data (matches original Kigali listings)
-- Run with: psql "$DATABASE_URL" -f db/seed.sql (or: npm run db:seed)

INSERT INTO deals (
  title, price, original_price, price_period, description,
  property_type, location, beds, baths, area_sqm, tag,
  image_urls, is_featured, status
)
SELECT * FROM (
  VALUES
    (
      'Kimihurura Luxury Villa',
      850000.00::NUMERIC,
      920000.00::NUMERIC,
      '',
      'Architectural 5-bedroom villa set in prestigious Kimihurura featuring landscaped gardens, infinity terrace, staff quarters, and panoramic Kigali skyline views.',
      'sale',
      'Kimihurura, Kigali',
      5,
      4,
      480,
      'Premium',
      ARRAY['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=560&fit=crop&auto=format'],
      TRUE,
      'available'
    ),
    (
      'Nyarutarama Executive Apt',
      1800.00::NUMERIC,
      NULL::NUMERIC,
      '/mo',
      'Fully serviced 3-bedroom executive apartment steps from Nyarutarama golf course, complete with backup power, 24/7 security, and high-speed fiber.',
      'rent',
      'Nyarutarama, Kigali',
      3,
      2,
      210,
      'New Listing',
      ARRAY['https://images.unsplash.com/photo-1757924461488-ef9ad0670978?w=800&h=560&fit=crop&auto=format'],
      FALSE,
      'available'
    ),
    (
      'Gacuriro Modern Home',
      620000.00::NUMERIC,
      650000.00::NUMERIC,
      '',
      'Contemporary 4-bedroom family residence in tranquil Gacuriro with double-height living room, fitted European kitchen, and private courtyard.',
      'sale',
      'Gacuriro, Kigali',
      4,
      3,
      380,
      'Featured',
      ARRAY['https://images.unsplash.com/photo-1767950470198-c9cd97f8ed87?w=800&h=560&fit=crop&auto=format'],
      TRUE,
      'available'
    ),
    (
      'Gisozi Commercial Hub',
      3200.00::NUMERIC,
      NULL::NUMERIC,
      '/mo',
      'Prime 520 m² commercial floorplate ideal for corporate offices, showrooms, or clinics with dedicated customer parking and main-road frontage.',
      'commercial',
      'Gisozi, Kigali',
      NULL,
      NULL,
      520,
      'Commercial',
      ARRAY['https://images.unsplash.com/photo-1758691736933-bb0f88fe2e0c?w=800&h=560&fit=crop&auto=format'],
      FALSE,
      'available'
    ),
    (
      'Remera Penthouse Suite',
      2400.00::NUMERIC,
      2750.00::NUMERIC,
      '/mo',
      'Top-floor 4-bedroom penthouse in Remera offering wraparound balconies, concierge access, and effortless proximity to Kigali Airport and Amahoro Stadium.',
      'rent',
      'Remera, Kigali',
      4,
      3,
      320,
      'Exclusive',
      ARRAY['https://images.unsplash.com/photo-1646987916641-1f3c8992daa2?w=800&h=560&fit=crop&auto=format'],
      TRUE,
      'available'
    ),
    (
      'Kanombe Hillside Villa',
      1200000.00::NUMERIC,
      NULL::NUMERIC,
      '',
      'Grand 6-bedroom hillside estate in Kanombe boasting gated privacy, swimming pool, entertainment pavilion, and mature tropical grounds.',
      'sale',
      'Kanombe, Kigali',
      6,
      5,
      620,
      'Luxury',
      ARRAY['https://images.unsplash.com/photo-1720608596579-27fa1ef828e8?w=800&h=560&fit=crop&auto=format'],
      TRUE,
      'available'
    )
) AS v(
  title, price, original_price, price_period, description,
  property_type, location, beds, baths, area_sqm, tag,
  image_urls, is_featured, status
)
WHERE NOT EXISTS (SELECT 1 FROM deals);
