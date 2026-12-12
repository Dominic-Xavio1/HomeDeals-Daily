const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://homedealsdaily.vercel.app";

export const SITE_URL = new URL(configuredSiteUrl).origin;
