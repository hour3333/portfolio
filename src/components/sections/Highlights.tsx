import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig, sampleProjects, sampleSkills } from "@/data/portfolio";
import { getGitHubStats, githubUsername } from "@/lib/github";
import { cn } from "@/lib/utils";

/* ========================================================================
   Highlights — a compact stats strip under the Hero
   ========================================================================
   Every number is worked out from real data, never typed in by hand:
     · Public repos + languages + "since" → live from your GitHub profile
       (cached for a day; those tiles hide if GitHub can't be reached)
     · Tools & technologies → counted from sampleSkills in data/portfolio.ts
     · Latest build → your featured project in data/projects.ts
   Sits right under the Hero (often above the fold), so it uses the CSS
   fade-in instead of <Reveal>, which would keep it hidden until hydration.
   ======================================================================== */

interface Stat {
  value: string;
  label: string;
  caption?: string;
}

function StatTile({ stat, className }: { stat: Stat; className?: string }) {
  return (
    <div className={cn("flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6", className)}>
      <dt className="order-2 mt-1 text-sm font-medium text-primary">{stat.label}</dt>
      <dd className="order-1 text-3xl font-semibold tracking-tight text-accent tabular-nums sm:text-4xl">
        {stat.value}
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
  const latest = sampleProjects.find((p) => p.featured) ?? sampleProjects[0];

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

  const latestHref = latest?.details ? `/projects/${latest.id}` : latest?.github || latest?.link;
  const latestIsExternal = !latest?.details;

  return (
    <section aria-label="Highlights" className={cn("pb-4 sm:pb-8", className)}>
      <Container>
        <dl
          className={cn(
            "grid grid-cols-2 gap-3 sm:gap-4 animate-fade-in-up animation-delay-300",
            // Full class names (not built from strings) so Tailwind can see them
            { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3" }[stats.length + (latest ? 1 : 0)] ??
              "lg:grid-cols-4"
          )}
        >
          {stats.map((stat, i) => (
            <StatTile
              key={stat.label}
              stat={stat}
              // With an odd number of tiles on phones, let the last stat span the row
              className={cn(!latest && stats.length % 2 === 1 && i === stats.length - 1 && "col-span-2 lg:col-span-1")}
            />
          ))}

          {latest && (
            <div
              className={cn(
                "group relative flex flex-col rounded-2xl border border-accent/30 bg-accent/5 p-5 transition-colors sm:p-6",
                latestHref && "hover:border-accent/60",
                stats.length % 2 === 0 && "col-span-2 lg:col-span-1"
              )}
            >
              <dt className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                Latest build
                {latest.status && (
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border bg-surface px-2 py-0.5 text-[11px] normal-case tracking-normal",
                      latest.status === "LIVE" ? "border-success/30 text-success" : "border-warning/30 text-warning"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn("h-1.5 w-1.5 rounded-full", latest.status === "LIVE" ? "bg-success" : "bg-warning")}
                    />
                    {latest.status}
                  </span>
                )}
              </dt>
              <dd className="mt-3 text-base font-semibold leading-snug text-primary">
                {latestHref ? (
                  <Link
                    href={latestHref}
                    {...(latestIsExternal && { target: "_blank", rel: "noopener noreferrer" })}
                    className="inline-flex items-start gap-1 rounded after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {latest.title}
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  latest.title
                )}
              </dd>
              <dd className="mt-2 font-mono text-xs leading-relaxed text-secondary">
                {latest.tags.slice(0, 3).join(" · ")}
              </dd>
            </div>
          )}
        </dl>
      </Container>
    </section>
  );
}
