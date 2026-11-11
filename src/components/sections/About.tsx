import React from "react";
import { BookOpen, Heart, Info, Layers, Quote, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { siteConfig, sampleSkills, sampleExperiences } from "@/data/portfolio";
import { SkillGroup } from "@/types";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   About Section — Bento grid
   ========================================================================
   Tiles of different sizes instead of one long text column:
     Story (large) · Quick facts · Currently learning
     Tech stack (large) · Interests · Motto
   Layout (lg, 6 cols):        sm (2 cols): Story full width, then pairs
     [ Story      ][Facts  ]
     [ Story      ][Learn  ]
     [ Stack      ][Inter. ]
     [ Stack      ][Motto  ]
   ======================================================================== */

export interface AboutProps {
  heading?: string;
  subtitle?: string;
  introParagraphs?: string[];
  goalsParagraph?: string;
  facts?: { label: string; value: string }[];
  learning?: string[];
  skillGroups?: SkillGroup[];
  interests?: string[];
  quote?: { text: string; author: string };
  className?: string;
}

const DEFAULT_INTERESTS = [
  "Web Standards",
  "Design Systems",
  "TypeScript",
  "Open Source",
  "Tech History",
  "Mechanical Keyboards",
  "Reading Non-Fiction",
];

/* ── Tile shell ─────────────────────────────────────────────────────── */
function Tile({
  icon: Icon,
  label,
  className,
  delay,
  children,
}: {
  icon: React.ElementType;
  label: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="spotlight relative h-full rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md sm:p-7">
        <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-[0.14em] text-secondary">
          <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {label}
        </h3>
        {children}
      </div>
    </Reveal>
  );
}

export const About: React.FC<AboutProps> = ({
  heading = "A Little About Me",
  subtitle = "Who I am, what I build with, and what keeps me curious.",
  introParagraphs = [
    "I'm a curious student and developer who discovered early on that code is one of the most powerful mediums for creative expression and problem-solving.",
    "What began as tinkering with simple web pages quickly turned into a deep interest in how software is designed, engineered, and experienced by real people.",
  ],
  goalsParagraph = "Next, I want to keep growing as a full-stack web engineer, contribute to open-source projects, and build tools that are both technically solid and pleasant to use.",
  facts = [
    ...(siteConfig.nickname ? [{ label: "Nickname", value: siteConfig.nickname }] : []),
    ...(siteConfig.location ? [{ label: "Based in", value: siteConfig.location }] : []),
    { label: "Role", value: siteConfig.title },
    // Current job, from sampleExperiences (newest first)
    ...(sampleExperiences[0]
      ? [{ label: "Work", value: `${sampleExperiences[0].role} ${sampleExperiences[0].company}` }]
      : []),
    { label: "Focus", value: "Web development" },
  ],
  learning = ["Full-stack architecture", "Systems programming", "TypeScript"],
  skillGroups = sampleSkills,
  interests = DEFAULT_INTERESTS,
  quote = {
    text: "Simplicity is about subtracting the obvious and adding the meaningful.",
    author: "John Maeda",
  },
  className,
}) => {
  // Running chip number across all tech-stack groups, so chips pop in one
  // after another through the whole tile instead of restarting per group.
  const chipOffsets = skillGroups.map((_, gi) =>
    skillGroups.slice(0, gi).reduce((total, g) => total + g.skills.length, 0)
  );

  return (
    <section id="about" aria-label="About me" className={cn("py-12 sm:py-24", className)}>
      <Container>
        <Reveal group>
          <SectionHeader index="01" label="About" title={heading} subtitle={subtitle} />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {/* ── Story ── */}
          <Tile icon={User} label="The story so far" className="sm:col-span-2 lg:col-span-4 lg:row-span-2">
            <div className="space-y-4">
              {introParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={cn(
                    "leading-relaxed",
                    idx === 0 ? "text-lg text-primary sm:text-xl" : "text-base text-secondary"
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-6 border-t border-border pt-5">
              <p className="mb-2 text-sm font-medium text-primary">Where I&apos;m headed</p>
              <p className="text-base leading-relaxed text-secondary">{goalsParagraph}</p>
            </div>
          </Tile>

          {/* ── Quick facts ── */}
          <Tile icon={Info} label="Quick facts" className="lg:col-span-2" delay={80}>
            <dl className="space-y-3">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-xs text-secondary">{fact.label}</dt>
                  <dd className="text-right text-sm font-medium text-primary">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Tile>

          {/* ── Currently learning ── */}
          <Tile icon={BookOpen} label="Currently learning" className="lg:col-span-2" delay={160}>
            <ul className="space-y-2.5">
              {learning.map((item, i) => (
                <li key={item} style={staggerStyle(i)} className="reveal-item flex items-center gap-2.5 text-sm text-primary">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-accent ring-4 ring-accent/15" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Tile>

          {/* ── Tech stack ── */}
          <Tile icon={Layers} label="Tech stack" className="sm:col-span-2 lg:col-span-4 lg:row-span-2">
            <div className="grid gap-6 sm:grid-cols-2">
              {skillGroups.map((group, groupIndex) => (
                <div key={group.category}>
                  <p className="mb-2.5 text-sm font-medium text-primary">{group.category}</p>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill, i) => {
                      const TechIcon = TECH_ICON_MAP[skill];
                      return (
                        <li
                          key={skill}
                          style={staggerStyle(chipOffsets[groupIndex]! + i)}
                          className="reveal-item inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs text-primary transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                        >
                          {TechIcon && <TechIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                          {skill}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Tile>

          {/* ── Interests ── */}
          <Tile icon={Heart} label="Interests" className="lg:col-span-2" delay={80}>
            <ul className="flex flex-wrap gap-2">
              {interests.map((interest, i) => (
                <li
                  key={interest}
                  style={staggerStyle(i)}
                  className="reveal-item rounded-full border border-border px-3 py-1 text-xs text-secondary"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Tile>

          {/* ── Motto ── */}
          <Tile icon={Quote} label="Motto" className="lg:col-span-2" delay={160}>
            <blockquote>
              <p className="text-lg font-medium leading-snug tracking-tight text-primary">
                &ldquo;{quote.text}&rdquo;
              </p>
              <footer className="mt-3 font-mono text-xs text-secondary">— {quote.author}</footer>
            </blockquote>
          </Tile>
        </div>
      </Container>
    </section>
  );
};
