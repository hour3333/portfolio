import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SearchButton } from "@/components/common/CommandPalette";
import { logoText, siteConfig, visibleSocials } from "@/data/portfolio";
import { detailProjects } from "@/data/projects";
import { getSocialIcon } from "@/components/icons/BrandIcons";
import { getLastUpdated } from "@/lib/buildInfo";
import { cn } from "@/lib/utils";

/* ========================================================================
   Footer — logo, quick links, projects, socials, last updated
   ========================================================================
   - Phones: logo on top, "Pages" and "Projects" side by side, then
     "Elsewhere"; from lg up: four columns
   - Section links ("#about") point to "/#about", so they work from any page
   - Search button opens the quick search (same as ⌘K)
   - "Last updated" is the date of the latest git commit (lib/buildInfo.ts)
   - Server component; only the Search button runs in the browser
   ======================================================================== */

const linkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-secondary transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

const FooterHeading: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <h2 id={id} className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-primary">
    {children}
  </h2>
);

export const Footer: React.FC = () => {
  const lastUpdated = getLastUpdated();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface/50">
      {/* Soft light behind the top edge, like the Contact section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-72 w-[min(40rem,100%)] -translate-x-1/2 bg-glow opacity-40"
      />

      <Container className="relative pt-12 pb-8 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* ── Logo + search ── */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="group inline-flex min-h-11 items-center gap-2 rounded-md font-mono text-sm font-semibold text-primary transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-[3px] bg-accent transition-transform duration-300 group-hover:rotate-45"
              />
              {logoText}
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-secondary">
              {siteConfig.title}. Thanks for stopping by.
            </p>
            <SearchButton variant="pill" className="mt-5 h-11" />
          </div>

          {/* ── Pages ── */}
          <nav aria-labelledby="footer-pages">
            <FooterHeading id="footer-pages">Pages</FooterHeading>
            <ul>
              {siteConfig.navItems.map((item) => (
                <li key={item.label}>
                  <Link href={item.href.startsWith("#") ? `/${item.href}` : item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Projects (the ones with a detail page) ── */}
          {detailProjects.length > 0 && (
            <nav aria-labelledby="footer-projects">
              <FooterHeading id="footer-projects">Projects</FooterHeading>
              <ul>
                {detailProjects.map((project) => (
                  <li key={project.id}>
                    <Link href={`/projects/${project.id}`} className={linkClass}>
                      {/* Short name: "NextStep Cambodia – University Guide" → "NextStep Cambodia" */}
                      {project.title.split(" – ")[0]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* ── Socials ── */}
          {visibleSocials.length > 0 && (
            <div className="col-span-2 lg:col-span-1">
              <FooterHeading id="footer-socials">Elsewhere</FooterHeading>
              {/* Two columns on phones (short list), one from lg up */}
              <ul aria-labelledby="footer-socials" className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
                {visibleSocials.map((social) => {
                  const Icon = getSocialIcon(social.platform);
                  return (
                    <li key={social.platform}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(linkClass, "group")}
                      >
                        <Icon className="h-4 w-4" />
                        {social.platform}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* ── Bottom line ── */}
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-mono text-xs text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}
            <span aria-hidden="true" className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Built with Next.js &amp; Tailwind CSS</span>
          </p>
          {lastUpdated && (
            <p>
              Last updated <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time>
            </p>
          )}
        </div>
      </Container>
    </footer>
  );
};
