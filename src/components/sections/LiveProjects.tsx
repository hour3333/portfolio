import React from "react";
import { Projects, type ProjectsProps } from "@/components/sections/Projects";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";
import { getGitHubStats, githubUsername } from "@/lib/github";
import { allProjectsLink, withWorkingLinksAll } from "@/lib/projectLinks";

/* ========================================================================
   LiveProjects — the Projects section with only working links
   ========================================================================
   Server side, at build time: drops "Source" / "Live demo" buttons that
   lead to a 404 (private repo, site turned off), and hides "See all
   projects on GitHub" while the profile has no public repos
   (lib/projectLinks.ts). Then renders the normal Projects section.
   ======================================================================== */

export async function LiveProjects(props: Omit<ProjectsProps, "projects" | "allProjectsUrl">) {
  const profileUrl = siteConfig.socials.find((s) => s.platform === "GitHub")?.url || undefined;
  const username = profileUrl ? githubUsername(profileUrl) : null;
  const [projects, github] = await Promise.all([
    withWorkingLinksAll(projectsData),
    username ? getGitHubStats(username) : Promise.resolve(null),
  ]);

  return <Projects {...props} projects={projects} allProjectsUrl={allProjectsLink(profileUrl, github?.publicRepos)} />;
}
