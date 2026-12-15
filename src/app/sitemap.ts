import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/borewell-drilling",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/borewell-machine",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/service-areas",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    {
      path: "/privacy-policy",
      priority: 0.4,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/terms-and-conditions",
      priority: 0.4,
      changeFrequency: "yearly" as const,
    },
    { path: "/disclaimer", priority: 0.4, changeFrequency: "yearly" as const },
    {
      path: "/cookie-policy",
      priority: 0.4,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/accessibility",
      priority: 0.4,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/data-deletion",
      priority: 0.4,
      changeFrequency: "yearly" as const,
    },
  ];

  const lastModified = new Date("2026-12-15");

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
