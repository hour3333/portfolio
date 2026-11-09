import React from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons/BrandIcons";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-surface-muted mt-auto">
      <Container className="py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-mono text-secondary">
            © {siteConfig.name}. Built with Next.js &amp; Tailwind CSS
          </p>

          <div className="flex items-center gap-1 sm:gap-2">
            {siteConfig.socials.map((social) => {
              const Icon =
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
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-secondary hover:text-accent hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label={social.platform}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
};
