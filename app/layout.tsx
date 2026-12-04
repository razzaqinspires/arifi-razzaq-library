import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteTitle = "Arifi Razzaq Library — Projects, Products & Documentation";
const siteDescription = "Pusat proyek, produk digital, dokumentasi teknis, layanan, dan rekam jejak pengembangan Arifi Razzaq bersama Razzaq Ventures.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://arifi-razzaq-library.vercel.app"),
  title: { default: siteTitle, template: "%s | Arifi Razzaq" },
  description: siteDescription,
  applicationName: "Arifi Razzaq Library",
  keywords: ["Arifi Razzaq", "Razzaq Ventures", "Portfolio", "Project Archive", "Digital Products", "Documentation", "Website Development", "Open Source", "Software", "AI", "Robotics"],
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/brand/arifi-razzaq-monogram.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/arifi-razzaq-monogram.svg", type: "image/svg+xml" }]
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "id_ID",
    siteName: "Arifi Razzaq Library",
    images: [{ url: "/brand/social-card.svg", width: 1200, height: 630, alt: "Arifi Razzaq Library — Projects, Products & Documentation" }]
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/brand/social-card.svg"]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { themeColor: "#101216", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="id"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
