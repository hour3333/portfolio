import { PortfolioData, ExperienceItem, SkillGroup } from "@/types";

const NAME = "CHOUN LYHOUR";

export const siteConfig: PortfolioData = {
  name: NAME,
  nickname: "Yuke",
  title: "Student & Web Developer",
  // Typed one by one under your name on the homepage (first one shows first)
  roles: [
    "IT Support",
    "Software Developer",
    "Network & CCTV",
    "Web Developer",
    "C++ & Python Coder",
    "React & Next.js Builder",
    "Telegram Bot Maker",
    "Problem Solver",
    "Student",
  ],
  // Free Cloudflare Pages address. Switch to "https://fangyuke.dev" once that domain is registered.
  url: "https://fangyuke.pages.dev",
  bio: "I'm a student passionate about technology, programming, and modern web development. I enjoy creating clean, functional, and user-friendly digital experiences.",
  photo: {
    // Either a file in public/images ("/images/profile-720.webp") or a direct
    // image link ("https://…/photo.jpg"). Portrait, ~720px wide is plenty (it's
    // shown at most 340px wide); WebP keeps it small. The full-size original
    // is in design/profile-original.jpg. Use a NEW file name when you change
    // it, or browsers keep showing the old picture from their cache.
    // If it fails to load, an initials placeholder is shown.
    src: "/images/profile-720.webp",
    alt: `Portrait of ${NAME}`,
  },
  email: "chounlyhour13@gmail.com",
  // The ID card on the back of the hero photo (visitors click the photo to flip it).
  // Its QR code always opens `url` above.
  idCard: {
    role: "IT Support & Software Developer",
    idNumber: "YUKE-2026",
    skills: ["Networking", "CCTV", "C++", "Python", "React"],
  },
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
    { label: "Experience", href: "#experience" },
    // A separate page (not a homepage section)
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "#contact" },
  ],
};

/**
 * Logo text in the Navbar and Footer, from the address:
 * "fangyuke.pages.dev" → "fangyuke" (a custom domain like "fangyuke.dev" is shown in full)
 */
export const logoText = new URL(siteConfig.url).host.replace(/(\.[a-z0-9-]+)?\.(workers|pages)\.dev$|\.vercel\.app$/, "");

/** Social links that have a URL filled in — use this to render links. */
export const visibleSocials = siteConfig.socials.filter((social) => social.url.trim() !== "");

// Your jobs, newest first. Shown in the Experience section.
// `period` and `location` are optional: leave them out to hide them.
export const sampleExperiences: ExperienceItem[] = [
  {
    id: "spp-it",
    role: "IT",
    company: "SPP",
    // period: "2025 - Present",
    description: [
      "Networking: help set up and maintain the office network and internet connection.",
      "CCTV: install and look after security camera systems.",
    ],
    technologies: ["Networking", "CCTV"],
  },
];

// What you're learning right now. Shown in About.
export const currentlyLearning = ["Full-stack architecture", "Systems programming", "TypeScript"];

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
  {
    category: "Networking & Security",
    description: "Hands-on IT work: keeping networks and cameras running.",
    skills: ["Networking", "CCTV"],
  },
];
