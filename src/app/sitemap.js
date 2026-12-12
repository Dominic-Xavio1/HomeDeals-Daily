import { connection } from "next/server";
import { getAvailableDeals } from "@/lib/public-deals";
import { SITE_URL } from "@/lib/site-config";

export default async function sitemap() {
  await connection();

  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  try {
    const deals = await getAvailableDeals();
    const propertyRoutes = deals.map((deal) => ({
      url: `${SITE_URL}/properties/${deal.id}`,
      lastModified: deal.updated_at || deal.created_at || new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...propertyRoutes];
  } catch (error) {
    console.error("Unable to load public listings for sitemap:", error);
    return staticRoutes;
  }
}
