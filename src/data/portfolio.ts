import { PortfolioData, ProjectItem, ExperienceItem, SkillGroup, JourneyItem } from "@/types";
import { projectsData } from "./projects";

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
    // Either a file in public/images ("/images/profile.jpg") or a direct
    // image link ("https://…/photo.jpg"). Portrait, ~1000×1250px works best.
    // If it fails to load, an initials placeholder is shown.
    src: "/images/profile.jpg",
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
    { label: "Journey", href: "#journey" },
    // A separate page (not a homepage section)
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "#contact" },
  ],
};

/** Social links that have a URL filled in — use this to render links. */
export const visibleSocials = siteConfig.socials.filter((social) => social.url.trim() !== "");

export const sampleProjects: ProjectItem[] = projectsData;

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

// What you're learning right now. Shown in About and at the end of the Study Journey.
export const currentlyLearning = ["Full-stack architecture", "Systems programming", "TypeScript"];

// Your Study Journey, OLDEST FIRST. Shown as a timeline on the homepage.
// School stops are from your own words; later dates come from your GitHub
// repos and projects. `kind` picks the icon: school, idea, start, build, now.
export const studyJourney: JourneyItem[] = [
  {
    id: "primary-school",
    date: "Grade 1 – 6",
    kind: "school",
    title: "Andong Thmor Primary School",
    description: "Where my school life began. I studied here from Grade 1 to Grade 6.",
  },
  {
    id: "secondary-school",
    date: "Grade 7 – 9",
    kind: "school",
    title: "Andong Thmor Secondary School",
    description: "I continued my education here from Grade 7 to Grade 9.",
  },
  {
    id: "high-school",
    date: "Grade 10 – 12 · 2025",
    kind: "school",
    title: "Prey Nob High School",
    description:
      "I built my logical thinking here and prepared for the Outstanding Student in Physics exam (សិស្សពូកែរូបវិទ្យា). I graduated in 2025.",
    tags: ["Physics", "Logical thinking"],
  },
  {
    id: "found-computers",
    date: "High school",
    kind: "idea",
    title: "Falling for computers",
    description:
      "I started researching computers and got interested in Computer Science and Data Science. My goal then: study Data Science at the Institute of Technology of Cambodia (ITC) through the AMS program.",
    tags: ["Computer Science", "Data Science"],
  },
  {
    id: "github",
    date: "Feb 2026",
    kind: "start",
    title: "Joined GitHub",
    description: "Made my GitHub account and started saving my code online, so I can look back at how far I've come.",
    tags: ["Git", "GitHub"],
  },
  {
    id: "first-app",
    date: "Aug 2026",
    kind: "build",
    title: "My first full web app",
    description: "Built Cambodia Odyssey, a trip planner for Siem Reap, Phnom Penh and Preah Sihanouk. My first big project with React and TypeScript, live on GitHub Pages.",
    tags: ["React", "TypeScript", "Vite"],
    href: "/projects/cambodia-trip-planner",
  },
  {
    id: "small-sites",
    date: "Sep 2026",
    kind: "build",
    title: "Practice with HTML & JavaScript",
    description: "Made small websites by hand to get better at the basics: page layout, styling and making things move.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "cpp-bot",
    date: "Oct 2026",
    kind: "build",
    title: "C++, Python & a Telegram bot",
    description: "Started the AI Trading Signal Bot: a C++20 core, a Python worker and SQLite, packed with Docker. It sends practice (paper) trading signals on Telegram.",
    tags: ["C++", "Python", "Docker"],
    href: "/projects/trading-bot",
  },
  {
    id: "portfolio",
    date: "Nov 2026",
    kind: "build",
    title: "This portfolio with Next.js",
    description: "Built this website with Next.js, React and TypeScript, with a light and dark theme, live GitHub stats and its own hosting on Cloudflare.",
    tags: ["Next.js", "React", "TypeScript"],
    href: "/projects/portfolio",
  },
  {
    id: "now",
    date: "Now",
    kind: "now",
    title: "Still learning, every day",
    description: "Next on my list. I keep building small projects to practise what I learn.",
    tags: currentlyLearning,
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
  {
    category: "Networking & Security",
    description: "Hands-on IT work: keeping networks and cameras running.",
    skills: ["Networking", "CCTV"],
  },
];
