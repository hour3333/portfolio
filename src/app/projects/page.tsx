import type { Metadata } from "next";
import { LiveProjects } from "@/components/sections/LiveProjects";
import { siteConfig } from "@/data/portfolio";

/* ========================================================================
   /projects — all projects
   ========================================================================
   Cards and filter come from the Projects section (src/data/projects.ts).
   A project with `details: true` links on to /projects/<id>. Links that
   lead to a 404 are left out (lib/projectLinks.ts).
   ======================================================================== */

const description = `Projects built by ${siteConfig.name}: what they do and the tech behind them.`;

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    siteName: `${siteConfig.name} Portfolio`,
    title: "Projects",
    description,
  },
};

export default function ProjectsPage() {
  return <LiveProjects titleAs="h1" className="pt-8 sm:pt-16" />;
}
