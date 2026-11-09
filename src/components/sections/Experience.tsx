import React from "react";
import { Container } from "@/components/ui/Container";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-20 border-t border-border">
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-sans font-bold tracking-tight text-primary">Work Experience</h2>
          <p className="mt-3 font-mono text-secondary">
            Professional journey, roles, and milestones.
          </p>
        </div>
      </Container>
    </section>
  );
};
