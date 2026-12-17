import "../styles/index.css";
import { SITE_URL } from "@/lib/site-config";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HomeDeals Daily | Kigali Real Estate",
    template: "%s | HomeDeals Daily",
  },
  description:
    "Explore verified homes, apartments, rentals, and commercial properties in Kigali, Rwanda. Home Deals Daily helps you find, buy, rent, and invest with confidence.",
  keywords: [
    "Kigali real estate",
    "homes for sale in Kigali",
    "apartments for rent in Kigali",
    "Rwanda property listings",
    "commercial property Kigali",
    "verified homes Kigali",
    "property investment Rwanda",
  ],
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_RW",
    url: SITE_URL,
    siteName: "HomeDeals Daily",
    title: "HomeDeals Daily | Kigali Real Estate",
    description:
      "Explore verified homes, apartments, rentals, and commercial properties in Kigali, Rwanda.",
    images: [
      {
        url: "/logo_name.png",
        alt: "Home Deals Daily",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HomeDeals Daily | Kigali Real Estate",
    description:
      "Explore verified homes, apartments, rentals, and commercial properties in Kigali, Rwanda.",
    images: ["/logo_name.png"],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [{ url: "/logo1.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
