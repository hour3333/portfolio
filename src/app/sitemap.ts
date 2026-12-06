import { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";
import { detailProjects } from "@/data/projects";
import { fileLastUpdated, getLastUpdated } from "@/lib/buildInfo";

// Made once at build time (the site is a static export).
// lastModified = the day the content last changed in git, so the daily
// rebuild doesn't tell search engines that every page changed today.
export const dynamic = "force-static";

const changed = (file: string) => fileLastUpdated(file) ?? undefined;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: getLastUpdated()?.iso,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/projects`,
      lastModified: changed("src/data/projects.ts"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...detailProjects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.id}`,
      lastModified: changed(`src/content/projects/${project.id}.mdx`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
