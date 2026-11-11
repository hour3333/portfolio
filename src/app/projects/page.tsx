import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";
import { siteConfig } from "@/data/portfolio";

/* ========================================================================
   /projects — all projects
   ========================================================================
   Cards and filter come from the Projects section (src/data/projects.ts).
   A project with `details: true` links on to /projects/<id>.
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
  return <Projects titleAs="h1" className="pt-8 sm:pt-16" />;
}
