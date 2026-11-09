import React from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProfilePortrait } from "@/components/ui/ProfilePortrait";
import { getSocialIcon } from "@/components/icons/BrandIcons";
import { siteConfig, visibleSocials } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/* ========================================================================
   Hero Section
   ========================================================================
   - Dot-grid texture fading out from the top + soft accent glow
   - Left: big name, role, short intro, two CTAs, socials
   - Right: ProfilePortrait (tilted photo cards)
   The <h1> and portrait are not animated so they paint immediately (LCP).
   ======================================================================== */

export interface HeroProps {
  name?: string;
  role?: string;
  description?: string;
  photo?: {
    src: string;
    alt: string;
  };
  className?: string;
}

export const Hero: React.FC<HeroProps> = ({
  name = siteConfig.name,
  role = siteConfig.title,
  description = siteConfig.bio,
  photo = siteConfig.photo,
  className,
}) => {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className={cn("relative isolate overflow-hidden pt-12 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20", className)}
    >
      {/* ── Background texture ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_30%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[min(900px,120vw)] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/15 blur-[120px] dark:bg-accent/20" />
      </div>

      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* ── Left: Introduction ── */}
          <div className="flex flex-col items-start lg:col-span-7">
            <h1 className="text-[40px] font-semibold leading-[1.05] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              <span className="bg-linear-to-r from-accent to-indigo-500 bg-clip-text text-transparent dark:to-indigo-300">
                {name}
              </span>
            </h1>

            <p className="mt-5 font-mono text-sm uppercase tracking-[0.16em] text-secondary animate-fade-in-up animation-delay-100">
              {siteConfig.nickname && (
                <>
                  aka <span className="text-accent">{siteConfig.nickname}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                </>
              )}
              {role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg animate-fade-in-up animation-delay-200">
              {description}
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-in-up animation-delay-300">
              <a
                href="#projects"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-on-accent shadow-sm transition-all duration-200 hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-surface/70 px-5 py-3 text-sm font-medium text-primary backdrop-blur transition-all duration-200 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Contact Me
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>

            {/* Socials (only links that are filled in) */}
            {visibleSocials.length > 0 && (
            <ul className="mt-8 flex items-center gap-2 animate-fade-in-up animation-delay-300">
              {visibleSocials.map((social) => {
                const Icon = getSocialIcon(social.platform);
                return (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface/70 text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
            )}
          </div>

          {/* ── Right: Portrait ── */}
          <div className="lg:col-span-5">
            <ProfilePortrait
              src={photo.src}
              alt={photo.alt}
              name={name}
              title={role}
              handle={siteConfig.nickname}
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
