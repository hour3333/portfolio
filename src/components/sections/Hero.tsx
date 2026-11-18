import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProfilePortrait } from "@/components/ui/ProfilePortrait";
import { TypingRoles } from "@/components/ui/TypingRoles";
import { getSocialIcon } from "@/components/icons/BrandIcons";
import { siteConfig, visibleSocials } from "@/data/portfolio";
import { qrSvg } from "@/lib/qr";
import { cn } from "@/lib/utils";

/* ========================================================================
   Hero Section
   ========================================================================
   - Dot-grid texture fading out from the top, with a light that wanders
     over it (follows the mouse on computers) + a slowly drifting glow
     (ui/HeroBackground.tsx)
   - Left: big name, role, short intro, two CTAs (they lean toward the
     mouse; the main one shines on hover), socials
   - Right: ProfilePortrait (tilted photo cards); click it to flip to the
     ID card from siteConfig.idCard (its QR is built here, on the server)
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
  // Projects live on their own page, not in a homepage section
  const primaryCta = { href: "/projects", label: "View Projects" };

  const idCard = siteConfig.idCard && {
    ...siteConfig.idCard,
    url: siteConfig.url,
    qr: qrSvg(siteConfig.url),
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className={cn("relative isolate overflow-hidden pt-8 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20", className)}
    >
      {/* ── Background: dot grid with a moving light + drifting glow ── */}
      <HeroBackground />

      <Container>
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-12">
          {/* ── Left: Introduction ── */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <h1 className="text-[40px] font-semibold leading-[1.05] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              <span className="bg-linear-to-r from-accent to-indigo-500 bg-clip-text text-transparent dark:to-indigo-300">
                {name}
              </span>
            </h1>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-secondary sm:mt-5 sm:text-sm sm:tracking-[0.16em] animate-fade-in-up animation-delay-100">
              {siteConfig.nickname && (
                <>
                  aka <span className="text-accent">{siteConfig.nickname}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                </>
              )}
              {/* Roles typed one after another (siteConfig.roles); falls back to the plain title */}
              {siteConfig.roles?.length ? <TypingRoles roles={siteConfig.roles} className="text-primary" /> : role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg animate-fade-in-up animation-delay-200">
              {description}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-3 sm:mt-9 sm:w-auto lg:justify-start animate-fade-in-up animation-delay-300">
              {/* Both lean toward the mouse on computers (ui/Magnetic.tsx); the main one has a shine on hover */}
              <Magnetic className="flex-1 sm:flex-none">
                <Link
                  href={primaryCta.href}
                  className="btn-shine group relative inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl sm:min-h-[44px] sm:flex-none bg-accent px-5 py-3 text-sm font-medium text-on-accent shadow-sm transition-all duration-200 hover:bg-accent-hover hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {primaryCta.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Magnetic>
              <Magnetic className="flex-1 sm:flex-none">
                <a
                  href="#contact"
                  className="group inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl sm:min-h-[44px] sm:flex-none border border-border bg-surface px-5 py-3 text-sm font-medium text-primary transition-colors duration-200 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Contact Me
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
                </a>
              </Magnetic>
            </div>

            {/* Socials (only links that are filled in) */}
            {visibleSocials.length > 0 && (
            <ul className="mt-7 flex items-center justify-center gap-2 lg:justify-start animate-fade-in-up animation-delay-300">
              {visibleSocials.map((social) => {
                const Icon = getSocialIcon(social.platform);
                return (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface/70 sm:h-10 sm:w-10 text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
          {/* Photo comes first on phones so the first screen shows your face + name */}
          <div className="order-first lg:order-none lg:col-span-5">
            <ProfilePortrait
              src={photo.src}
              alt={photo.alt}
              name={name}
              title={role}
              handle={siteConfig.nickname}
              idCard={idCard}
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
