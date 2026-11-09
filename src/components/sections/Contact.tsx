"use client";

import React, { useState, useCallback } from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/portfolio";
import { SocialLink } from "@/types";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons/BrandIcons";
import {
  Mail,
  Send,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Contact Section Component
   ========================================================================
   Section heading: "Let's Connect"
   Design principles:
   - Off-white background (#FAFAFA)
   - Black typography (#202020)
   - Subtle blue links (#3478C8)
   - Thin borders (#E5E5E5)
   - Generous whitespace
   - Minimal Lucide React icons
   - Reusable TypeScript component with props
   - Does not invent personal contact information (uses siteConfig)
   ======================================================================== */

export interface ContactProps {
  title?: string;
  badgeText?: string;
  invitation?: string;
  email?: string;
  socials?: SocialLink[];
  buttonText?: string;
  className?: string;
}

export const Contact: React.FC<ContactProps> = ({
  title = "Let's Connect",
  badgeText = "Get In Touch",
  invitation = "Whether you have a question, an opportunity, or just want to chat about web technology and software craft, feel free to reach out. My inbox is always open.",
  email = siteConfig.email,
  socials = siteConfig.socials,
  buttonText = "Send an Email",
  className,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [email]);

  return (
    <section
      id="contact"
      aria-label="Contact Information"
      className={cn("py-20 md:py-28 border-t border-border bg-background", className)}
    >
      <Container>
        <div className="max-w-3xl mx-auto">
          {/* ── Section Header ── */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-white text-xs font-mono text-secondary mb-4 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>{badgeText}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight text-primary">
              {title}
            </h2>
            <p className="mt-4 font-mono text-secondary text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              {invitation}
            </p>
          </div>

          {/* ── Main Contact Card ── */}
          <div className="rounded-2xl border border-border bg-white shadow-xs p-5 sm:p-8 md:p-12">
            {/* Direct Email Action Block */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-border">
              <div className="space-y-1.5 min-w-0">
                <span className="font-mono text-xs text-secondary flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>Direct Email</span>
                </span>
                <p className="font-mono font-medium text-sm xs:text-base sm:text-lg text-primary select-all break-all">
                  {email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Copy Email Button */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg border border-border bg-surface-muted/60 hover:bg-white hover:border-accent/50 text-xs font-mono text-primary transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" />
                      <span className="text-success font-medium">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-secondary" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                {/* Primary Contact Button (mailto) */}
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-accent text-white font-mono font-medium text-xs sm:text-sm hover:bg-accent-hover shadow-xs active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{buttonText}</span>
                </a>
              </div>
            </div>

            {/* Profiles & Social Links Grid */}
            <div className="pt-8">
              <span className="block font-mono text-xs text-secondary mb-4">
                Find me online:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {socials.map((social) => {
                  const PlatformIcon =
                    social.platform === "GitHub"
                      ? GithubIcon
                      : social.platform === "LinkedIn"
                      ? LinkedinIcon
                      : TwitterIcon;

                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-4 min-h-[48px] rounded-xl border border-border bg-surface-muted/30 hover:bg-white hover:border-accent/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <div className="flex items-center gap-2.5">
                        <PlatformIcon className="h-4 w-4 text-secondary group-hover:text-accent transition-colors" />
                        <span className="font-mono text-xs font-medium text-primary group-hover:text-accent transition-colors">
                          {social.platform}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-secondary/60 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Response Time Notice */}
          <div className="mt-8 text-center">
            <p className="font-mono text-xs text-secondary/70">
              Typical response time: within 24–48 hours.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
