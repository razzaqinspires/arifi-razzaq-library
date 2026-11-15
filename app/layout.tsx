import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "Arifi Razzaq Library — Projects, Products & Documentation", template: "%s | Arifi Razzaq" },
  description: "Pusat proyek, produk, dokumentasi, layanan digital, dan rekam jejak pengembangan Arifi Razzaq bersama Razzaq Ventures.",
  applicationName: "Arifi Razzaq Worklog & Public Library",
  keywords: ["Arifi Razzaq", "Razzaq Ventures", "Website Development", "Jasa Pembuatan Website", "Portfolio", "Project Archive", "Digital Products", "Documentation", "Open Source", "source code", "bot", "software", "robotics", "AI", "tutorial", "aplikasi"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: { title: "Arifi Razzaq Library — Projects, Products & Documentation", description: "Arsip proyek, produk digital, dokumentasi teknis, dan layanan Razzaq Ventures.", type: "website", locale: "id_ID", siteName: "Arifi Razzaq" },
  twitter: { card: "summary_large_image", title: "Arifi Razzaq Library — Projects, Products & Documentation", description: "Proyek, produk, dokumentasi, layanan digital, dan rekam jejak Razzaq Ventures." },
};

export const viewport: Viewport = { themeColor: "#f5f6f3", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="id"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
