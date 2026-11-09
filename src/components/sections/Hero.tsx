"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/* ========================================================================
   Hero Section Component
   ========================================================================
   Layout:
   - Two-column responsive desktop layout (lg:grid-cols-12)
   - Left column: Personal introduction (Greeting, Heading, Description, CTA)
   - Right column: Geometric rectangular image collage with clean spacing,
     thin grey borders, different aspect ratios, and subtle hover dynamics.
   
   Typography:
   - Headings: Inter Bold (font-sans font-bold)
   - Body & CTA: Roboto Mono (font-mono)
   - Accent: #3478C8 (text-accent)
   ======================================================================== */

export interface HeroImageItem {
  src: string;
  alt: string;
  aspectRatio?: string;
}

export interface HeroProps {
  greeting?: string;
  name?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  images?: {
    main?: HeroImageItem;
    secondary?: HeroImageItem;
    tertiary?: HeroImageItem;
  };
  className?: string;
}

const DEFAULT_IMAGES = {
  main: {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
    alt: "Minimal modern architectural workspace with natural light",
  },
  secondary: {
    src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    alt: "Minimal clean developer workspace and device setup",
  },
  tertiary: {
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    alt: "Minimal geometric architectural interior and subtle shadows",
  },
};

/**
 * GeometricTile
 * Renders a rectangular frame with thin grey borders (#E5E5E5), subtle rounded corners,
 * and handles graceful image loading with an aesthetic fallback.
 */
function GeometricTile({
  src,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-white shadow-xs transition-shadow duration-300 hover:shadow-sm",
        className
      )}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          onError={() => setHasError(true)}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        /* Minimalist fallback geometric graphic */
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-muted p-4 text-center">
          <div className="h-8 w-8 rounded-lg border border-border bg-white flex items-center justify-center text-secondary mb-2">
            <span className="font-mono text-xs font-medium">01</span>
          </div>
          <span className="font-mono text-xs text-secondary/70">{alt}</span>
        </div>
      )}

      {/* Subtle border highlight on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/[0.04] group-hover:ring-accent/30 transition-colors duration-300" />
    </div>
  );
}

export const Hero: React.FC<HeroProps> = ({
  greeting = "👋 Hello, Visitor!",
  name = siteConfig.name,
  description = "I'm a student passionate about technology, programming, and modern web development. I enjoy creating clean, functional, and user-friendly digital experiences.",
  ctaText = "Learn More About Me →",
  ctaHref = "#about",
  images = DEFAULT_IMAGES,
  className,
}) => {
  const handleScrollToCta = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (ctaHref.startsWith("#")) {
        e.preventDefault();
        const targetId = ctaHref.replace("#", "");
        const element = document.getElementById(targetId);

        if (element) {
          const navHeight = 64; // Sticky navbar height
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - navHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }
    },
    [ctaHref]
  );

  const mainImage = images.main || DEFAULT_IMAGES.main;
  const secondaryImage = images.secondary || DEFAULT_IMAGES.secondary;
  const tertiaryImage = images.tertiary || DEFAULT_IMAGES.tertiary;

  return (
    <section
      id="home"
      aria-label="Introduction and Overview"
      className={cn("py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden", className)}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ── Left Column: Personal Introduction ── */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Greeting badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-white text-xs font-mono text-secondary mb-6 shadow-xs animate-fade-in-up">
              <span>{greeting}</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-sans font-bold text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] text-primary tracking-tight leading-[1.15] animate-fade-in-up animation-delay-100">
              My name is <span className="text-accent">{name}</span>.
            </h1>

            {/* Description Paragraph */}
            <p className="font-mono text-secondary text-sm sm:text-base leading-relaxed mt-5 sm:mt-6 max-w-xl animate-fade-in-up animation-delay-200">
              {description}
            </p>

            {/* CTA Button */}
            <div className="mt-8 pt-2 animate-fade-in-up animation-delay-300">
              <a
                href={ctaHref}
                onClick={handleScrollToCta}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-accent text-white font-mono font-medium text-sm hover:bg-accent-hover shadow-xs active:scale-[0.98] transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>{ctaText.replace("→", "").trim()}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* ── Right Column: Geometric Image Collage ── */}
          <div className="lg:col-span-5 w-full animate-fade-in-up animation-delay-200">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Asymmetrical Geometric Layout */}
              <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch h-[270px] sm:h-[360px] lg:h-[420px]">
                {/* Tile 1: Tall rectangle spanning 7 columns */}
                <div className="col-span-7 h-full">
                  <GeometricTile
                    src={mainImage.src}
                    alt={mainImage.alt}
                    priority
                    sizes="(max-width: 1024px) 60vw, 30vw"
                    className="w-full h-full"
                  />
                </div>

                {/* Tiles 2 & 3: Stacked vertical column spanning 5 columns */}
                <div className="col-span-5 flex flex-col gap-3 sm:gap-4 h-full">
                  {/* Tile 2: Top rectangle */}
                  <div className="flex-1 min-h-0">
                    <GeometricTile
                      src={secondaryImage.src}
                      alt={secondaryImage.alt}
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="w-full h-full"
                    />
                  </div>

                  {/* Tile 3: Bottom rectangle */}
                  <div className="flex-1 min-h-0">
                    <GeometricTile
                      src={tertiaryImage.src}
                      alt={tertiaryImage.alt}
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
