import React from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig, sampleSkills } from "@/data/portfolio";
import { getGitHubStats, githubUsername } from "@/lib/github";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/ui/CountUp";

/* ========================================================================
   Highlights — a compact stats strip under the Hero
   ========================================================================
   Every number is worked out from real data, never typed in by hand:
     · Public repos + languages + "since" → live from your GitHub profile
       (cached for a day; those tiles hide if GitHub can't be reached)
     · Tools & technologies → counted from sampleSkills in data/portfolio.ts
   Projects aren't shown on the homepage; they live on /projects.
   Sits right under the Hero (often above the fold), so it uses the CSS
   fade-in instead of <Reveal>, which would keep it hidden until hydration.
   Numbers count up with <CountUp> once they scroll into view (the HTML
   still holds the real value; the "since" year counts up its last 12 years).
   ======================================================================== */

interface Stat {
  value: string;
  label: string;
  caption?: string;
}

function StatTile({ stat, className }: { stat: Stat; className?: string }) {
  return (
    <div className={cn("spotlight relative flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6", className)}>
      <dt className="order-2 mt-1 text-sm font-medium text-primary">{stat.label}</dt>
      <dd className="order-1 text-3xl font-semibold tracking-tight text-accent tabular-nums sm:text-4xl">
        <CountUp value={stat.value} />
      </dd>
      {stat.caption && (
        <dd className="order-3 mt-2 font-mono text-xs leading-relaxed text-secondary">{stat.caption}</dd>
      )}
    </div>
  );
}

export async function Highlights({ className }: { className?: string }) {
  const githubUrl = siteConfig.socials.find((s) => s.platform === "GitHub")?.url ?? "";
  const username = githubUsername(githubUrl);
  const github = username ? await getGitHubStats(username) : null;

  const techCount = new Set(sampleSkills.flatMap((group) => group.skills)).size;

  const stats: Stat[] = [];
  if (github && github.publicRepos > 0) {
    stats.push({
      value: String(github.publicRepos),
      label: "Public GitHub repos",
      caption: github.languages.slice(0, 4).join(" · ") || undefined,
    });
  }
  stats.push({
    value: String(techCount),
    label: "Tools & technologies",
    caption: `Across ${sampleSkills.length} areas, from ${sampleSkills[0]?.category.toLowerCase()} to ${sampleSkills.at(-1)?.category.toLowerCase()}`,
  });
  if (github) {
    const joined = new Date(github.joined);
    stats.push({
      value: String(joined.getUTCFullYear()),
      label: "Building in public since",
      caption: joined.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }),
    });
  }

  return (
    <section aria-label="Highlights" className={cn("pb-4 sm:pb-8", className)}>
      <Container>
        <dl
          className={cn(
            "grid grid-cols-2 gap-3 sm:gap-4 animate-fade-in-up animation-delay-300",
            // Full class names (not built from strings) so Tailwind can see them
            { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3" }[stats.length] ??
              "lg:grid-cols-4"
          )}
        >
          {stats.map((stat, i) => (
            <StatTile
              key={stat.label}
              stat={stat}
              // With an odd number of tiles on phones, let the last stat span the row
              className={cn(stats.length % 2 === 1 && i === stats.length - 1 && "col-span-2 lg:col-span-1")}
            />
          ))}

        </dl>
      </Container>
    </section>
  );
}
