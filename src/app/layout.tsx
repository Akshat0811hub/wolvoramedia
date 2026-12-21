import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl || "https://wolvoramedia.com"),
  ...(siteConfig.baseUrl ? { alternates: { canonical: "./" } } : {}),
  title: {
    default: "Wolvora Media — Worth a replay.",
    template: "%s | Wolvora Media",
  },
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
      { url: "/favicon-192x192.png?v=2", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
  openGraph: {
    type: "website",
    siteName: "Wolvora Media",
    title: "Wolvora Media — Worth a replay.",
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-wolf.webp",
        width: 1152,
        height: 864,
        alt: "Ceramic collectible wolf pressing a translucent orange play key onto cobalt and pink proof sheets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wolvora Media — Worth a replay.",
    description: siteConfig.description,
    images: ["/images/hero-wolf.webp"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-ivory text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
