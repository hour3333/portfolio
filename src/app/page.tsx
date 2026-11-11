import React from "react";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* ── 1. Hero Section ── */}
      <Hero />

      {/* ── 1b. Highlights (GitHub stats, tech count, latest build) ── */}
      <Highlights />

      {/* ── 2. About (bento: bio, facts, learning, tech stack, interests) ── */}
      <About />

      {/* ── 3. Experience (jobs timeline) ── */}
      <Experience />

      {/* ── 4. Contact Section ── */}
      {/* Projects section removed from the homepage; the featured project is
          reached from the Hero button and the Highlights "Latest build" tile.
          To bring it back: import Projects from "@/components/sections/Projects",
          render <Projects /> here, and re-add the nav link in data/portfolio.ts. */}
      <Contact />
    </div>
  );
}
