import { PortfolioData, ProjectItem, ExperienceItem, SkillGroup } from "@/types";
import { projectsData } from "./projects";

const NAME = "CHOUN LYHOUR";

export const siteConfig: PortfolioData = {
  name: NAME,
  nickname: "Yuke",
  title: "Student & Web Developer",
  // Free Vercel address. Switch to "https://fangyuke.dev" once that domain is registered.
  url: "https://fangyuke.vercel.app",
  bio: "I'm a student passionate about technology, programming, and modern web development. I enjoy creating clean, functional, and user-friendly digital experiences.",
  photo: {
    // Either a file in public/images ("/images/profile.jpg") or a direct
    // image link ("https://…/photo.jpg"). Portrait, ~1000×1250px works best.
    // If it fails to load, an initials placeholder is shown.
    src: "/images/profile.jpg",
    alt: `Portrait of ${NAME}`,
  },
  email: "chounlyhour13@gmail.com",
  // Paste your profile links below. A link left empty ("") is hidden
  // everywhere on the site, so there are never broken links.
  socials: [
    { platform: "GitHub", url: "https://github.com/hour3333" },
    { platform: "Facebook", url: "https://www.facebook.com/lyhour3333" },
    { platform: "Telegram", url: "https://t.me/fang_yuke" },
    { platform: "TikTok", url: "https://www.tiktok.com/@dolhahhh" },
  ],
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
};

/** Social links that have a URL filled in — use this to render links. */
export const visibleSocials = siteConfig.socials.filter((social) => social.url.trim() !== "");

export const sampleProjects: ProjectItem[] = projectsData;

export const sampleExperiences: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Senior Frontend Engineer",
    company: "Tech Innovations Inc.",
    period: "2023 - Present",
    description: [
      "Led the migration of enterprise client portal to Next.js App Router.",
      "Optimized Core Web Vitals resulting in 40% faster initial load time.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export const sampleSkills: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Building responsive, semantic, and modern web interfaces.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    category: "Programming",
    description: "Core algorithms, data structures, and systems programming.",
    skills: ["Python", "C", "C++"],
  },
  {
    category: "Frameworks",
    description: "Component-driven architectures and full-stack React systems.",
    skills: ["React", "Next.js"],
  },
  {
    category: "Design",
    description: "Interface prototyping, wireframing, and visual assets.",
    skills: ["Figma", "Canva"],
  },
  {
    category: "Development Tools",
    description: "Version control, collaboration workflows, and modern editor tooling.",
    skills: ["Git", "GitHub", "Visual Studio Code", "Docker"],
  },
  {
    category: "Cloud & Deployment",
    description: "Hosting, databases, and shipping apps to the web.",
    skills: ["Firebase", "Railway", "Render"],
  },
];
