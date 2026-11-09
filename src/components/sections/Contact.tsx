"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { ArrowUpRight, Check, CircleAlert, Copy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { getSocialIcon } from "@/components/icons/BrandIcons";
import { siteConfig, visibleSocials } from "@/data/portfolio";
import { SocialLink } from "@/types";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   Contact Section
   ========================================================================
   One focused card: big clickable email (mailto), copy button, social
   links. Dot texture + accent glow give it depth without clutter.
   ======================================================================== */

type CopyState = "idle" | "copied" | "failed";

const COPY_FEEDBACK_MS = 2500;

export interface ContactProps {
  title?: string;
  invitation?: string;
  email?: string;
  socials?: SocialLink[];
  className?: string;
}

export const Contact: React.FC<ContactProps> = ({
  title = "Let's Connect",
  invitation = "Have a question, an idea, or just want to talk about web tech? My inbox is always open.",
  email = siteConfig.email,
  socials = visibleSocials,
  className,
}) => {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear any pending feedback reset on unmount
  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    []
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      // Rejects (or throws, if the API is missing on non-HTTPS origins)
      // when the browser refuses clipboard access.
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState("idle"), COPY_FEEDBACK_MS);
  }, [email]);

  return (
    <section id="contact" aria-label="Contact" className={cn("py-16 sm:py-24", className)}>
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* Texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-dots [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_20%,transparent_80%)]"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 -z-10 h-64 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[100px]"
            />

            <SectionHeader
              align="center"
              index="03"
              label="Contact"
              title={title}
              subtitle={invitation}
              className="mb-10 sm:mb-12"
            />

            {/* Email */}
            <a
              href={`mailto:${email}`}
              style={staggerStyle(3)}
              className="reveal-item group inline-flex max-w-full items-center gap-2 break-all text-xl font-semibold tracking-tight text-primary transition-colors duration-200 hover:text-accent sm:text-3xl lg:text-4xl"
            >
              {email}
              <ArrowUpRight
                className="h-6 w-6 shrink-0 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-8 sm:w-8"
                aria-hidden="true"
              />
            </a>

            <div style={staggerStyle(4)} className="reveal-item mt-6 flex justify-center">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 font-mono text-xs text-primary transition-colors duration-200 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {copyState === "copied" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    <span className="text-success">Copied</span>
                  </>
                ) : copyState === "failed" ? (
                  <>
                    <CircleAlert className="h-3.5 w-3.5 text-error" aria-hidden="true" />
                    <span className="text-error">Copy failed</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
              {/* Announce copy result to screen readers */}
              <span className="sr-only" aria-live="polite">
                {copyState === "copied"
                  ? "Email address copied"
                  : copyState === "failed"
                  ? "Couldn't copy the email address"
                  : ""}
              </span>
            </div>

            {/* Socials */}
            {socials.length > 0 && (
            <ul className="mt-10 flex flex-wrap justify-center gap-3">
              {socials.map((social, i) => {
                const Icon = getSocialIcon(social.platform);
                return (
                  <li key={social.platform} style={staggerStyle(5 + i)} className="reveal-item">
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Icon className="h-4 w-4" />
                      {social.platform}
                    </a>
                  </li>
                );
              })}
            </ul>
            )}

            <p style={staggerStyle(5 + socials.length)} className="reveal-item mt-10 font-mono text-xs text-secondary">
              Typical response time: within 24–48 hours.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
