import React from "react";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { LiveProjects } from "@/components/sections/LiveProjects";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* ── 1. Hero Section ── */}
      <Hero />

      {/* ── 1b. Highlights (GitHub stats, tech count, latest build) ── */}
      <Highlights />

      {/* ── 1c. Tech stack drawn as a circuit board ── */}
      <TechStack />

      {/* ── 2. About (bento: bio, facts, learning, tech stack, interests) ── */}
      <About />

      {/* ── 3. Experience (jobs timeline) ── */}
      <Experience />

      {/* ── 4. Projects (also on their own page, /projects); dead links left out ── */}
      <LiveProjects index="03" />

      {/* ── 5. Contact Section ── */}
      <Contact />
    </div>
  );
}
