import { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";
import { detailProjects } from "@/data/projects";

// Made once at build time (the site is a static export)
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...detailProjects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
