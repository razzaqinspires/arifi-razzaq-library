import type { MetadataRoute } from "next";
import projectRegistry from "@/data/project-registry.json";

const routes = [
  "",
  "/hub",
  "/git",
  "/projects",
  "/assets",
  "/services",
  "/library",
  "/search",
  "/journal",
  "/community",
  "/templates",
  "/infrastructure"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://arifi-razzaq-library.vercel.app";
  const lastModified = new Date();
  const staticRoutes = routes.map((route) => ({
    url: new URL(route, base).toString(),
    lastModified,
    changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
    priority: route === "" ? 1 : 0.7
  }));
  const projectRoutes = projectRegistry.projects.map((project) => ({
    url: new URL("/projects/" + encodeURIComponent(project.id), base).toString(),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));
  return [...staticRoutes, ...projectRoutes];
}
