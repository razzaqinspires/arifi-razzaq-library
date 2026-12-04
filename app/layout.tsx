import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteTitle = "Arifi Razzaq Library — Projects, Products & Documentation";
const siteDescription = "Pusat proyek, produk digital, dokumentasi teknis, layanan, dan rekam jejak pengembangan Arifi Razzaq bersama Razzaq Ventures.";

const themeBootstrap = `(function(){try{var p=localStorage.getItem("arifi-library-theme")||"auto";var h=new Date().getHours();var t=(p==="light"||p==="dark")?p:((h>=18||h<6)?"dark":"light");document.documentElement.dataset.theme=t;document.documentElement.dataset.themePreference=p;}catch(e){var h=new Date().getHours();document.documentElement.dataset.theme=(h>=18||h<6)?"dark":"light";}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://razzaq-ventures-platform.vercel.app/#organization",
      "name": "Razzaq Ventures",
      "url": "https://razzaq-ventures-platform.vercel.app/"
    },
    {
      "@type": "WebSite",
      "@id": "https://arifi-razzaq-library.vercel.app/#website",
      "url": "https://arifi-razzaq-library.vercel.app/",
      "name": "Arifi Razzaq Library",
      "description": "Pusat proyek, produk digital, dokumentasi teknis, layanan, dan rekam jejak pengembangan.",
      "inLanguage": "id-ID",
      "publisher": { "@id": "https://razzaq-ventures-platform.vercel.app/#organization" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://arifi-razzaq-library.vercel.app/library?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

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

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="id" suppressHydrationWarning><head><meta name="theme-color" content="#f5f6f3"/></head><body>
    <Script id="theme-bootstrap" strategy="beforeInteractive">{themeBootstrap}</Script>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <SiteHeader />{children}<SiteFooter />
  </body></html>;
}
