import React from "react";
import { AtSign, BookOpen, Briefcase, Heart, Info, Layers, MapPin, Quote, Target, User, UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ShowMore } from "@/components/ui/ShowMore";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { siteConfig, skillGroups as allSkillGroups, jobs, currentlyLearning } from "@/data/portfolio";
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
   - Story: key phrases (==like this== in the text) get a blue marker
     that sweeps in when the tile scrolls into view (.hl in globals.css)
   - Quick facts have an icon each; Currently learning dots "breathe"
   - Motto is the one gradient tile, so the grid has a clear focal point
   - Tech stack: on phones only the first groups show, with a
     "Show all" button (ui/ShowMore.tsx); computers see everything
   ======================================================================== */

/** Icon for each quick fact (by its label) */
const FACT_ICONS: Record<string, React.ElementType> = {
  Nickname: AtSign,
  "Based in": MapPin,
  Role: UserRound,
  Work: Briefcase,
  Focus: Target,
};

/** Tech-stack groups shown on phones before "Show all" */
const PHONE_GROUPS = 2;

/** "plain ==marked== plain" → text with <mark class="hl"> around the marked parts */
function withHighlights(text: string): React.ReactNode {
  return text.split(/==(.+?)==/g).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="hl">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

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
  feature = false,
  children,
}: {
  icon: React.ElementType;
  label: string;
  className?: string;
  delay?: number;
  /** The gradient look (used once, for the motto) */
  feature?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div
        className={cn(
          "relative h-full overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7",
          feature
            ? "bg-linear-to-br from-accent to-indigo-500 text-on-accent shadow-lg dark:to-indigo-400"
            : "spotlight border border-border bg-surface hover:border-accent/40"
        )}
      >
        <h3
          className={cn(
            "relative mb-4 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-[0.14em]",
            feature ? "text-on-accent" : "text-secondary"
          )}
        >
          <Icon className={cn("h-3.5 w-3.5", feature ? "text-on-accent" : "text-accent")} aria-hidden="true" />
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
    // ==…== = highlighted with the blue marker
    "I'm a curious student and developer who discovered early on that code is one of the most powerful mediums for ==creative expression and problem-solving==.",
    "What began as tinkering with simple web pages quickly turned into a deep interest in how software is ==designed, engineered, and experienced== by real people.",
  ],
  goalsParagraph = "Next, I want to keep growing as a ==full-stack web engineer==, contribute to open-source projects, and build tools that are both technically solid and pleasant to use.",
  facts = [
    ...(siteConfig.nickname ? [{ label: "Nickname", value: siteConfig.nickname }] : []),
    ...(siteConfig.location ? [{ label: "Based in", value: siteConfig.location }] : []),
    { label: "Role", value: siteConfig.title },
    // Current job, from jobs (newest first)
    ...(jobs[0]
      ? [{ label: "Work", value: `${jobs[0].role} ${jobs[0].company}` }]
      : []),
    { label: "Focus", value: "Web development" },
  ],
  learning = currentlyLearning,
  skillGroups = allSkillGroups,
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
                  {withHighlights(paragraph)}
                </p>
              ))}
            </div>
            <div className="mt-6 border-t border-border pt-5">
              <p className="mb-2 text-sm font-medium text-primary">Where I&apos;m headed</p>
              <p className="text-base leading-relaxed text-secondary">{withHighlights(goalsParagraph)}</p>
            </div>
          </Tile>

          {/* ── Quick facts ── */}
          <Tile icon={Info} label="Quick facts" className="lg:col-span-2" delay={80}>
            <dl className="space-y-2.5">
              {facts.map((fact) => {
                const FactIcon = FACT_ICONS[fact.label] ?? Info;
                return (
                  <div key={fact.label} className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2.5 font-mono text-xs text-secondary">
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-light text-accent"
                      >
                        <FactIcon className="h-3.5 w-3.5" />
                      </span>
                      {fact.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-primary">{fact.value}</dd>
                  </div>
                );
              })}
            </dl>
          </Tile>

          {/* ── Currently learning ── */}
          <Tile icon={BookOpen} label="Currently learning" className="lg:col-span-2" delay={160}>
            <ul className="space-y-2.5">
              {learning.map((item, i) => (
                <li key={item} style={staggerStyle(i)} className="reveal-item flex items-center gap-2.5 text-sm text-primary">
                  {/* A ring breathes out of the dot: "in progress right now" (still with reduced motion) */}
                  <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
                    <span
                      className="animate-status-breathe absolute inset-0 rounded-full bg-accent"
                      style={{ animationDelay: `${i * 0.6}s` }}
                    />
                    <span className="relative h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Tile>

          {/* ── Tech stack ── */}
          <Tile icon={Layers} label="Tech stack" className="sm:col-span-2 lg:col-span-4 lg:row-span-2">
            <ShowMore
              moreLabel={`Show all ${skillGroups.length} groups (${chipOffsets.at(-1)! + skillGroups.at(-1)!.skills.length} tools)`}
            >
            <div className="grid gap-6 sm:grid-cols-2">
              {skillGroups.map((group, groupIndex) => (
                <div key={group.category} className={cn(groupIndex >= PHONE_GROUPS && "show-more-extra")}>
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
            </ShowMore>
          </Tile>

          {/* ── Interests ── */}
          <Tile icon={Heart} label="Interests" className="lg:col-span-2" delay={80}>
            <ul className="flex flex-wrap gap-2">
              {interests.map((interest, i) => (
                <li
                  key={interest}
                  style={staggerStyle(i)}
                  className="reveal-item rounded-full border border-border px-3 py-1 text-xs text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Tile>

          {/* ── Motto ── */}
          <Tile icon={Quote} label="Motto" className="lg:col-span-2" delay={160} feature>
            {/* Big quote mark, decoration only */}
            <Quote
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -bottom-8 h-28 w-28 rotate-180 text-on-accent opacity-15"
              strokeWidth={1.5}
            />
            <blockquote className="relative">
              <p className="text-xl font-semibold leading-snug tracking-tight sm:text-[22px]">
                &ldquo;{quote.text}&rdquo;
              </p>
              <footer className="mt-4 font-mono text-xs text-on-accent">— {quote.author}</footer>
            </blockquote>
          </Tile>
        </div>
      </Container>
    </section>
  );
};
