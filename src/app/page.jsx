import App from "./App";
import { connection } from "next/server";
import { getAvailableDeals } from "@/lib/public-deals";
import { SITE_URL } from "@/lib/site-config";

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}/#business`,
      name: "Home Deals Daily",
      url: SITE_URL,
      logo: `${SITE_URL}/logo_name.png`,
      image: `${SITE_URL}/logo_name.png`,
      description:
        "Verified residential and commercial property listings, sales, and rentals in Kigali, Rwanda.",
      telephone: "+250780367259",
      email: "homedealsdaily@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kigali",
        addressCountry: "RW",
      },
      areaServed: {
        "@type": "City",
        name: "Kigali",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "HomeDeals Daily",
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en",
    },
  ],
};

export default async function HomePage() {
  await connection();

  let initialDeals = [];
  try {
    initialDeals = await getAvailableDeals();
  } catch (error) {
    console.error("Unable to load listings for homepage render:", error);
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <App initialDeals={initialDeals} />
    </>
  );
}
