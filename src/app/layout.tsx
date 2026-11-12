import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { Spotlight } from "@/components/common/Spotlight";
import { ScrollUI } from "@/components/common/ScrollUI";
import { CommandPalette } from "@/components/common/CommandPalette";
import { siteConfig } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Runs before first paint:
 * - applies the saved theme, or the system theme if none was chosen
 *   (and keeps following the system until the visitor picks one)
 * - adds `.js` to <html> so scroll-reveal styles only apply with JS on
 * - safety net: if React hasn't hydrated within 4s (slow network, failed
 *   script), removes `.js` so content waiting to be revealed is shown
 */
const themeScript = `(function(){var d=document.documentElement;d.classList.add("js");var m=window.matchMedia("(prefers-color-scheme: dark)");function s(){try{var t=localStorage.getItem("theme");return t==="light"||t==="dark"?t:null}catch(e){return null}}function a(t){d.setAttribute("data-theme",t);d.style.colorScheme=t}a(s()||(m.matches?"dark":"light"));m.addEventListener("change",function(e){if(!s())a(e.matches?"dark":"light")});setTimeout(function(){if(!d.hasAttribute("data-hydrated"))d.classList.remove("js")},4000)})()`;

// e.g. "CHOUN LYHOUR (Yuke) — Student & Web Developer"
const siteTitle = `${siteConfig.name}${siteConfig.nickname ? ` (${siteConfig.nickname})` : ""} — ${siteConfig.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.bio,
  keywords: [
    "Portfolio",
    "Frontend Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Web Developer",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: `${siteConfig.name} Portfolio`,
    title: siteTitle,
    description: siteConfig.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteConfig.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the inline script sets data-theme/class on
    // <html> before React hydrates, so its attributes differ on purpose.
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">
          {/* Page change = a React transition: the content fades/slides (`.page` in globals.css) */}
          <ViewTransition default="none" update="page">
            {children}
          </ViewTransition>
        </main>
        <Footer />
        {/* Reading progress bar + back-to-top button */}
        <ScrollUI />
        {/* Quick search: ⌘K / Ctrl K, "/" or the Navbar search button */}
        <CommandPalette />
        {/* Mouse-following glow on `.spotlight` cards */}
        <Spotlight />
        {/* Vercel Web Analytics — enable it in the Vercel dashboard's Analytics tab */}
        <Analytics />
      </body>
    </html>
  );
}
