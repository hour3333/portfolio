import React from "react";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { TechOrbit } from "@/components/sections/TechOrbit";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { StudyJourney } from "@/components/sections/StudyJourney";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* ── 1. Hero Section ── */}
      <Hero />

      {/* ── 1b. Highlights (GitHub stats, tech count, latest build) ── */}
      <Highlights />

      {/* ── 1c. Tech logos orbiting a circle ── */}
      <TechOrbit />

      {/* ── 2. About (bento: bio, facts, learning, tech stack, interests) ── */}
      <About />

      {/* ── 3. Experience (jobs timeline) ── */}
      <Experience />

      {/* ── 4. Study Journey (learning timeline) ── */}
      <StudyJourney />

      {/* ── 5. Projects (also on their own page, /projects) ── */}
      <Projects index="04" />

      {/* ── 6. Contact Section ── */}
      <Contact />
    </div>
  );
}
