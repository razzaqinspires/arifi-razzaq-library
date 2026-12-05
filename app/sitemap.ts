import type { MetadataRoute } from "next";

const routes = [
  "",
  "/projects",
  "/services",
  "/library",
  "/search",
  "/login",
  "/register",
  "/journal",
  "/community",
  "/templates",
  "/infrastructure"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://arifi-razzaq-library.vercel.app";
  const lastModified = new Date();
  return routes.map((route) => ({
    url: new URL(route, base).toString(),
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
