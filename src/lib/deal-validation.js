import { uploadImageFile } from "./cloudinary";

const VALID_PROPERTY_TYPES = new Set(["sale", "rent", "commercial"]);
const VALID_STATUSES = new Set(["available", "sold", "rented"]);

function parseOptionalInt(value) {
  if (value === undefined || value === null || value === "") return null;
  const num = Number(value);
  if (!Number.isInteger(num) || num < 0) return Number.NaN;
  return num;
}

function parseOptionalNumber(value) {
  if (value === undefined || value === null || value === "") return null;
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return Number.NaN;
  return num;
}

function parseBoolean(value, fallback = false) {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    return value.toLowerCase() === "true" || value === "1" || value === "on";
  }
  return Boolean(value);
}

function parseUrlList(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw.map((u) => String(u).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((u) => String(u).trim()).filter(Boolean);
        }
      } catch {
        // Fall through to line/comma split
      }
    }
    return trimmed
      .split(/[\n,]/)
      .map((u) => u.trim())
      .filter(Boolean);
  }
  return [];
}

function isAllowedImageUrl(url) {
  return (
    typeof url === "string" &&
    (url.startsWith("https://") ||
      url.startsWith("http://") ||
      url.startsWith("/"))
  );
}

export async function parseDealRequest(request, existing = null) {
  const contentType = request.headers.get("content-type") || "";
  let fields = {};
  let imageFiles = [];
  let hasExplicitImageUrls = false;
  let keptImageUrls = [];

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();

    for (const [key, value] of formData.entries()) {
      if (key === "images") {
        if (value && typeof value === "object" && typeof value.arrayBuffer === "function" && value.size > 0) {
          imageFiles.push(value);
        }
      } else if (key === "existingImageUrls") {
        hasExplicitImageUrls = true;
        keptImageUrls.push(...parseUrlList(value));
      } else if (key === "externalImageUrls") {
        keptImageUrls.push(...parseUrlList(value));
      } else {
        fields[key] = value;
      }
    }
  } else {
    fields = await request.json();
    if (Object.prototype.hasOwnProperty.call(fields, "image_urls")) {
      hasExplicitImageUrls = true;
      keptImageUrls = parseUrlList(fields.image_urls);
    }
  }

  const title = String(fields.title ?? existing?.title ?? "").trim();
  const location = String(fields.location ?? existing?.location ?? "").trim();
  const description = String(
    fields.description ?? existing?.description ?? ""
  ).trim();
  const property_type = String(
    fields.property_type ?? existing?.property_type ?? "sale"
  )
    .trim()
    .toLowerCase();
  const status = String(fields.status ?? existing?.status ?? "available")
    .trim()
    .toLowerCase();
  const tag = String(fields.tag ?? existing?.tag ?? "Featured").trim() || "Featured";

  const price = parseOptionalNumber(
    fields.price !== undefined ? fields.price : existing?.price
  );
  const original_price = parseOptionalNumber(
    fields.original_price !== undefined
      ? fields.original_price
      : existing?.original_price
  );
  const beds = parseOptionalInt(
    fields.beds !== undefined ? fields.beds : existing?.beds
  );
  const baths = parseOptionalInt(
    fields.baths !== undefined ? fields.baths : existing?.baths
  );
  const area_sqm = parseOptionalInt(
    fields.area_sqm !== undefined ? fields.area_sqm : existing?.area_sqm
  );

  const is_featured = parseBoolean(
    fields.is_featured !== undefined ? fields.is_featured : existing?.is_featured,
    false
  );

  const defaultPeriod = property_type === "sale" ? "" : "/mo";
  const price_period =
    fields.price_period !== undefined
      ? String(fields.price_period).trim()
      : existing?.price_period ?? defaultPeriod;

  if (!title) return { error: "Title is required." };
  if (!location) return { error: "Location is required." };
  if (!VALID_PROPERTY_TYPES.has(property_type)) {
    return {
      error: "property_type must be one of: sale, rent, commercial.",
    };
  }
  if (!VALID_STATUSES.has(status)) {
    return { error: "status must be one of: available, sold, rented." };
  }
  if (price === null || Number.isNaN(price)) {
    return { error: "Price must be a valid non-negative number." };
  }
  if (Number.isNaN(original_price)) {
    return { error: "Original price must be a valid non-negative number." };
  }
  if (Number.isNaN(beds) || Number.isNaN(baths)) {
    return { error: "Beds and baths must be whole non-negative numbers." };
  }
  if (Number.isNaN(area_sqm) || area_sqm === 0) {
    return { error: "Area (m²) must be a positive whole number." };
  }

  const baseUrls = hasExplicitImageUrls
    ? keptImageUrls
    : existing?.image_urls ?? keptImageUrls;
  const sanitizedUrls = baseUrls.filter(isAllowedImageUrl);

  const uploadedUrls =
    imageFiles.length > 0
      ? await Promise.all(imageFiles.map((file) => uploadImageFile(file)))
      : [];

  const image_urls = [...new Set([...sanitizedUrls, ...uploadedUrls])];

  return {
    data: {
      title,
      price,
      original_price,
      price_period,
      description,
      property_type,
      location,
      beds,
      baths,
      area_sqm,
      tag,
      image_urls,
      is_featured,
      status,
    },
  };
}
