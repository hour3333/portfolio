import React from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden animate-fade-in">
      {/* ── 1. Hero Section ── */}
      <Hero />

      {/* ── 2. About Me Section ── */}
      <About />

      {/* ── 3. Skills & Technologies Section ── */}
      <Skills />

      {/* ── 4. Projects Section ── */}
      <Projects />

      {/* ── 5. Contact Section ── */}
      <Contact />
    </div>
  );
}
