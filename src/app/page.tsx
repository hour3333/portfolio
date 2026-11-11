import React from "react";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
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

      {/* ── 4. Projects Section ── */}
      <Projects />

      {/* ── 5. Contact Section ── */}
      <Contact />
    </div>
  );
}
