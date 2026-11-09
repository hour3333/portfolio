import React from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* ── 1. Hero Section ── */}
      <Hero />

      {/* ── 2. About (bento: bio, facts, learning, tech stack, interests) ── */}
      <About />

      {/* ── 3. Projects Section ── */}
      <Projects />

      {/* ── 4. Contact Section ── */}
      <Contact />
    </div>
  );
}
