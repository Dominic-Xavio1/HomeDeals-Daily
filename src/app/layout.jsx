import "../styles/index.css";

export const metadata = {
  title: "HomeDeals Daily",
  description:
    "Offers a sleek, animated platform for high-end real estate in Kigali, enabling users to find, buy, rent, or invest in verified properties easily.",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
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
