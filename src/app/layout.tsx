import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/data/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl || "https://wolvoramedia.com"),
  ...(siteConfig.baseUrl ? { alternates: { canonical: "./" } } : {}),
  title: {
    default: "Wolvora Media — Worth a replay.",
    template: "%s | Wolvora Media",
  },
  description: siteConfig.description,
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
  robots: siteConfig.isConceptDeployment
    ? { index: true, follow: true }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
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
