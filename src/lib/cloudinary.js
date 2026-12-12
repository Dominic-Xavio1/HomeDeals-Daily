import { v2 as cloudinary } from "cloudinary";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

function logCloudinaryError(error) {
  const details =
    error instanceof Error
      ? {
          ...Object.fromEntries(
            Object.getOwnPropertyNames(error).map((key) => [key, error[key]])
          ),
          name: error.name,
          message: error.message,
          stack: error.stack,
        }
      : error;

  try {
    console.error(
      "FULL CLOUDINARY ERROR:",
      JSON.stringify(details, null, 2)
    );
  } catch (serializationError) {
    console.error("Unable to serialize Cloudinary error:", serializationError);
    console.error("FULL CLOUDINARY ERROR:", details);
  }
}

function hasCloudinaryEnv() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function ensureCloudinaryConfig() {
  if (!hasCloudinaryEnv()) {
    throw new Error(
      "Cloudinary environment variables (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are not configured."
    );
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export async function uploadImageFile(file) {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Error("Invalid file provided for upload.");
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(
      `Unsupported image format (${file.type || "unknown"}). Use JPEG, PNG, WebP, AVIF, or GIF.`
    );
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image file exceeds the 10 MB size limit.");
  }

  ensureCloudinaryConfig();

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "homedeals-daily/deals",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          logCloudinaryError(error);
          reject(error);
          return;
        }
        if (!result?.secure_url) {
          const missingUrlError = new Error(
            "Cloudinary upload did not return a URL."
          );
          logCloudinaryError(missingUrlError);
          reject(missingUrlError);
          return;
        }
        resolve(result.secure_url);
      }
    );

    stream.end(buffer);
  });
}

export function extractCloudinaryPublicId(url) {
  if (typeof url !== "string" || !url.includes("res.cloudinary.com")) {
    return null;
  }

  try {
    const parsed = new URL(url);
    const marker = "/upload/";
    const idx = parsed.pathname.indexOf(marker);
    if (idx === -1) return null;

    let remainder = parsed.pathname.slice(idx + marker.length);
    // Strip optional version segment like v1712345678/
    remainder = remainder.replace(/^v\d+\//, "");
    // Strip file extension
    const dotIdx = remainder.lastIndexOf(".");
    if (dotIdx !== -1) {
      remainder = remainder.slice(0, dotIdx);
    }
    return remainder || null;
  } catch {
    return null;
  }
}

export async function deleteImagesByUrls(urls = []) {
  if (!Array.isArray(urls) || urls.length === 0 || !hasCloudinaryEnv()) {
    return;
  }

  const publicIds = urls
    .map(extractCloudinaryPublicId)
    .filter(Boolean);

  if (publicIds.length === 0) return;

  ensureCloudinaryConfig();

  await Promise.allSettled(
    publicIds.map((publicId) =>
      cloudinary.uploader.destroy(publicId, { resource_type: "image" })
    )
  );
}
