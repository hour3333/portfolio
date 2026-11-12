"use client";

import React, { useState, useCallback, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SearchButton } from "@/components/common/CommandPalette";
import { siteConfig } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

/* ========================================================================
   Navbar — Responsive Navigation Bar
   ========================================================================
   Design: Minimal & Modern
   - Translucent blurred bar that stays on top while scrolling
   - Logo (site domain) on the left, links + theme toggle on the right
   - Active section indicator (accent underline)
   - Responsive mobile menu with smooth open/close
   - Search button opens the command palette (pill on desktop, icon on phones)

   Section links are plain `#section` anchors: smooth scrolling and the
   offset for this sticky bar come from `scroll-behavior` /
   `scroll-padding-top` on <html> in globals.css, so the URL hash and back
   button keep working. Page links ("/projects") are normal client links,
   active on that page and anything under it.
   ======================================================================== */

// Site name from the address: "fangyuke.my-portlio.workers.dev" → "fangyuke"
// (a custom domain like "fangyuke.dev" is shown in full)
const logoText = new URL(siteConfig.url).host.replace(/(\.[a-z0-9-]+)?\.(workers|pages)\.dev$|\.vercel\.app$/, "");

/**
 * Nav link: a homepage section ("#about") or a page ("/projects").
 * A section link stays a plain same-page anchor on the homepage (smooth
 * scroll, no reload, even when the URL has ?fbclid=… from Facebook); on
 * other pages it becomes a client-side link to "/#about".
 */
type SectionLinkProps = Omit<React.ComponentProps<"a">, "href"> & { hash: string; onHome: boolean };

const SectionLink: React.FC<SectionLinkProps> = ({ hash, onHome, ...props }) => {
  if (!hash.startsWith("#")) return <Link href={hash} {...props} />;
  return onHome ? <a href={hash} {...props} /> : <Link href={`/${hash}`} {...props} />;
};

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Extract section IDs from navItems for the active section tracker
  const sectionIds = useMemo(
    () => siteConfig.navItems.filter((item) => item.href.startsWith("#")).map((item) => item.href.slice(1)),
    []
  );

  const activeSection = useActiveSection(sectionIds, 80);

  /** Section links: the section in view (homepage). Page links: that page or below it. */
  const isActiveItem = (href: string) =>
    href.startsWith("#")
      ? activeSection === href.slice(1)
      : pathname === href || pathname.startsWith(`${href}/`);

  // Track scroll position for subtle shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open, and close on resize/Escape
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || mobileMenuOpen
          ? "border-border bg-background/95 shadow-xs"
          : "border-transparent bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* ── Text Logo ── */}
          <SectionLink
            hash="#home"
            onHome={onHome}
            onClick={closeMobileMenu}
            className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-sm font-semibold text-primary transition-colors duration-200 hover:text-accent"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[3px] bg-accent transition-transform duration-300 group-hover:rotate-45"
            />
            {logoText}
          </SectionLink>

          {/* ── Desktop Navigation ── */}
          <div className="flex items-center gap-1 md:gap-6">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-7">
            {siteConfig.navItems.map((item) => {
              const isActive = isActiveItem(item.href);

              return (
                <SectionLink
                  key={item.label}
                  hash={item.href}
                  onHome={onHome}
                  aria-current={isActive ? (item.href.startsWith("#") ? "location" : "page") : undefined}
                  className={cn(
                    "relative py-1 text-sm transition-colors duration-200",
                    isActive
                      ? "text-primary"
                      : "text-secondary hover:text-primary"
                  )}
                >
                  {item.label}
                  {/* Active indicator — subtle bottom line */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-[1px] left-0 h-[1.5px] bg-accent transition-all duration-300 ease-out",
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    )}
                  />
                </SectionLink>
              );
            })}
          </nav>

          {/* ── Search: opens the command palette (⌘K / Ctrl K / "/") ── */}
          <SearchButton variant="pill" className="hidden md:inline-flex" />
          <SearchButton variant="icon" className="md:hidden" />

          <ThemeToggle />

          {/* ── Mobile Menu Button ── */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex md:hidden items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-lg text-secondary hover:text-primary hover:bg-surface-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
          </div>
        </div>
      </Container>

      {/* ── Mobile Navigation Overlay ── */}
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 top-16 bg-primary/10 md:hidden transition-opacity duration-200",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel — `inert` when closed so its links can't be
          tabbed to or read out while invisible */}
      <div
        id="mobile-nav-panel"
        inert={!mobileMenuOpen}
        className={cn(
          "fixed top-16 left-0 right-0 bg-background border-b border-border md:hidden transition-all duration-200 ease-out shadow-sm",
          mobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <Container>
          <nav aria-label="Mobile" className="flex flex-col py-4 gap-1">
            {siteConfig.navItems.map((item) => {
              const isActive = isActiveItem(item.href);

              return (
                <SectionLink
                  key={item.label}
                  hash={item.href}
                  onHome={onHome}
                  onClick={closeMobileMenu}
                  aria-current={isActive ? (item.href.startsWith("#") ? "location" : "page") : undefined}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-3 rounded-lg text-base min-h-[44px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isActive
                      ? "text-primary bg-surface-muted font-medium"
                      : "text-secondary hover:text-primary hover:bg-surface-muted"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </SectionLink>
              );
            })}
          </nav>
        </Container>
      </div>
    </header>
  );
};
