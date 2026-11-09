export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export type ProjectStatus = "LIVE" | "WIP";

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  status?: ProjectStatus;
  image: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  technologies?: string[];
}

export interface TechnologyItem {
  name: string;
  description?: string;
}

export interface SkillGroup {
  category: string;
  description?: string;
  skills: string[];
}

export interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  location: string;
  email: string;
  socials: SocialLink[];
  navItems: NavItem[];
}
