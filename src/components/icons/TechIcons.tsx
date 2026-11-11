import React from "react";
import { Cctv, Network } from "lucide-react";

/* ========================================================================
   TechIcons — Minimalist vector icons for skill technologies
   ========================================================================
   Standardized 24x24 viewBox, currentColor or subtle branding,
   crisp rendering at small scales (16x16 / 20x20).
   ======================================================================== */

export function HtmlIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 3l1.8 16.5L12 22l6.2-2.5L20 3H4z" />
      <path d="M16.5 7.5H7.5l.4 4h8.1l-.6 5-3.4 1-3.4-1-.2-2" />
    </svg>
  );
}

export function CssIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 3l1.8 16.5L12 22l6.2-2.5L20 3H4z" />
      <path d="M7.5 7.5h9l-.4 3.5H8.2l.4 3.5h7.5l-.6 4.5-3.5 1-3.5-1-.2-2" />
    </svg>
  );
}

export function JavascriptIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9 13v3a2 2 0 0 1-2 2H6" />
      <path d="M14 17a2 2 0 0 0 2-2v-1.5a1.5 1.5 0 0 0-3 0V15a2 2 0 0 0 2 2z" />
    </svg>
  );
}

export function PythonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2c-3.5 0-5 1.5-5 4v2h5v1H5c-2.5 0-4 1.5-4 5s1.5 5 4 5h2v-2c0-2.5 1.5-4 4-4h5V8c0-2.5-1.5-4-5-4h-1z" />
      <path d="M12 22c3.5 0 5-1.5 5-4v-2h-5v-1h7c2.5 0 4-1.5 4-5s-1.5-5-4-5h-2v2c0 2.5-1.5 4-4 4H8v5c0 2.5 1.5 4 5 4h1z" />
      <circle cx="8.5" cy="5.5" r=".75" fill="currentColor" />
      <circle cx="15.5" cy="18.5" r=".75" fill="currentColor" />
    </svg>
  );
}

export function CIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M16 8.5a4.5 4.5 0 1 0 0 7" />
    </svg>
  );
}

export function CplusplusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M12 8.5a4 4 0 1 0 0 7" />
      <path d="M16 11v2m-1-1h2m3-1v2m-1-1h2" />
    </svg>
  );
}

export function ReactIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function NextjsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 8.5v7" />
      <path d="M15 8.5v7" />
      <path d="M9 9l6 7.5" />
    </svg>
  );
}

export function FigmaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6.5 9A2.5 2.5 0 0 1 9 6.5h3v5H9A2.5 2.5 0 0 1 6.5 9z" />
      <path d="M12 6.5h3a2.5 2.5 0 0 1 0 5h-3v-5z" />
      <path d="M12 11.5h3a2.5 2.5 0 0 1 0 5h-3v-5z" />
      <path d="M6.5 14A2.5 2.5 0 0 1 9 11.5h3v5H9a2.5 2.5 0 0 1-2.5-2.5z" />
      <path d="M6.5 19a2.5 2.5 0 0 1 2.5-2.5h3v2.5a2.5 2.5 0 0 1-5 0z" />
    </svg>
  );
}

export function CanvaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M16 9.5a5 5 0 1 0-2 8" />
      <path d="M12 12c-1.5 0-2 .5-2 1.5s1 1.5 2 1.5" />
    </svg>
  );
}

export function GitIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="9" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M8.5 6h4a5.5 5.5 0 0 1 5.5 5.5v0" />
    </svg>
  );
}

export function GithubTechIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

export function VscodeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M17 3.5l4 2v13l-4 2-9-7.5L4 16l-2-1v-6l2-1 4 3z" />
      <path d="M17 3.5L8 13" />
      <path d="M17 20.5L8 11" />
    </svg>
  );
}

export function DockerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="5" y="8.5" width="3" height="3" />
      <rect x="8.5" y="8.5" width="3" height="3" />
      <rect x="12" y="8.5" width="3" height="3" />
      <rect x="8.5" y="5" width="3" height="3" />
      <rect x="12" y="5" width="3" height="3" />
      <path d="M2.5 12h16.5c1 0 1.9-.6 2.3-1.5" />
      <path d="M2.5 12c.5 4.2 3.6 7 8.2 7 4.7 0 8.1-2.8 9.6-7" />
    </svg>
  );
}

export function FirebaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4.5 18 7 3l3.6 6.8L12.8 5.5 19.5 18 12 22z" />
      <path d="M4.5 18 10.6 9.8" />
    </svg>
  );
}

export function RailwayIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.4 10h9.6" />
      <path d="M3 13h11.5" />
      <path d="M3.9 16h7.6" />
    </svg>
  );
}

export function RenderIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M9 17v-6.5A2.5 2.5 0 0 1 11.5 8H15" />
      <circle cx="15" cy="15" r="2" />
    </svg>
  );
}

/**
 * Maps technology names to their corresponding icons.
 */
export const TECH_ICON_MAP: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  HTML: HtmlIcon,
  CSS: CssIcon,
  JavaScript: JavascriptIcon,
  Python: PythonIcon,
  C: CIcon,
  "C++": CplusplusIcon,
  React: ReactIcon,
  "Next.js": NextjsIcon,
  Figma: FigmaIcon,
  Canva: CanvaIcon,
  Git: GitIcon,
  GitHub: GithubTechIcon,
  "Visual Studio Code": VscodeIcon,
  Docker: DockerIcon,
  Firebase: FirebaseIcon,
  Railway: RailwayIcon,
  Render: RenderIcon,
  // No brand logo for these, so they use simple line icons
  Networking: Network,
  CCTV: Cctv,
};
