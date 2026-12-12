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
      <body>{children}</body>
    </html>
  );
}
