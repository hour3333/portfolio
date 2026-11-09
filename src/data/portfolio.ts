import { PortfolioData, ProjectItem, ExperienceItem, SkillGroup } from "@/types";
import { projectsData } from "./projects";

export const siteConfig: PortfolioData = {
  name: "Alex Morgan",
  title: "Student & Web Developer",
  bio: "I'm a student passionate about technology, programming, and modern web development. I enjoy creating clean, functional, and user-friendly digital experiences.",
  location: "San Francisco, CA",
  email: "alex.morgan@example.com",
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com",
      icon: "Linkedin",
    },
    {
      platform: "Twitter",
      url: "https://twitter.com",
      icon: "Twitter",
    },
  ],
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
};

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
    skills: ["Git", "GitHub", "Visual Studio Code"],
  },
];
