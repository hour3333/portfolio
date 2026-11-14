export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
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
  /** Has a detail page: true means src/content/projects/<id>.mdx exists */
  details?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  /** e.g. "2025 - Present" — optional, hidden when left out */
  period?: string;
  description: string[];
  technologies?: string[];
}

/** One stop on the Study Journey timeline (oldest first) */
export interface JourneyItem {
  id: string;
  /** Shown as written, e.g. "Grade 7 – 9", "Aug 2026" or "Now" */
  date: string;
  /** Picks the icon: school = cap, idea = light bulb, start = rocket, build = code, now = sparkles */
  kind: "school" | "idea" | "start" | "build" | "now";
  title: string;
  description: string;
  /** Small chips under the text (tech icons are added automatically) */
  tags?: string[];
  /** Optional link, e.g. "/projects/portfolio" */
  href?: string;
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
  /** Optional nickname, shown in the Hero and Quick facts */
  nickname?: string;
  title: string;
  /** Roles typed one after another under your name in the Hero */
  roles?: string[];
  /** Canonical site URL, no trailing slash (e.g. https://example.dev) */
  url: string;
  bio: string;
  /** Optional — leave out to hide location across the site */
  location?: string;
  /** Profile photo shown in the Hero. Put the file in /public/images. */
  photo: {
    src: string;
    alt: string;
  };
  email: string;
  /** Back of the hero photo card (click the photo to flip it) */
  idCard?: {
    role: string;
    idNumber: string;
    /** A few skills shown as chips — keep it short (about 5) */
    skills: string[];
  };
  socials: SocialLink[];
  navItems: NavItem[];
}
