import React from "react";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { TechMarquee } from "@/components/sections/TechMarquee";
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

      {/* ── 1c. Sliding row of tech logos ── */}
      <TechMarquee />

      {/* ── 2. About (bento: bio, facts, learning, tech stack, interests) ── */}
      <About />

      {/* ── 3. Experience (jobs timeline) ── */}
      <Experience />

      {/* ── 4. Contact Section ── */}
      {/* Projects are on their own page (/projects, linked from the nav and the
          Hero button), not on the homepage. */}
      <Contact />
    </div>
  );
}
