import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nova Dentica Warszawa",
    template: "%s | Nova Dentica",
  },
  description: "Premium klinika stomatologiczna w Warszawie.",
  openGraph: {
    type: "website",
    siteName: "Nova Dentica",
    images: [
      {
        url: "/images/premium-dental-clinic-warsaw.png",
        width: 1536,
        height: 1024,
        alt: "Premium dental clinic in Warsaw",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7fcff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
