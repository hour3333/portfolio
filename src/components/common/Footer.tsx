import React from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig, visibleSocials } from "@/data/portfolio";
import { getSocialIcon } from "@/components/icons/BrandIcons";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
        <p className="font-mono text-xs text-secondary">
          © {siteConfig.name} · Built with Next.js &amp; Tailwind CSS
        </p>

        {visibleSocials.length > 0 && (
        <ul className="flex items-center gap-1">
          {visibleSocials.map((social) => {
            const Icon = getSocialIcon(social.platform);
            return (
              <li key={social.platform}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-surface-muted hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            );
          })}
        </ul>
        )}
      </Container>
    </footer>
  );
};
