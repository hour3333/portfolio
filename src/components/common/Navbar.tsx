"use client";

import React, { useState, useCallback, useEffect, useMemo } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

/* ========================================================================
   Navbar — Responsive Navigation Bar
   ========================================================================
   Design: Minimal & Clean
   - Text logo "yourname.dev" on the left (Roboto Mono)
   - Nav links on the right (Roboto Mono, 400)
   - Off-white background (#FAFAFA)
   - Thin bottom border (#E5E5E5)
   - Active section indicator (accent underline)
   - Subtle hover transitions
   - Responsive mobile menu with smooth open/close
   ======================================================================== */

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Extract section IDs from navItems for the active section tracker
  const sectionIds = useMemo(
    () => siteConfig.navItems.map((item) => item.href.replace("#", "")),
    []
  );

  const activeSection = useActiveSection(sectionIds, 80);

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

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      closeMobileMenu();

      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);

      if (element) {
        const navHeight = 64; // h-16 = 64px
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    },
    [closeMobileMenu]
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-background border-b border-border transition-shadow duration-200",
        scrolled && "shadow-xs"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* ── Text Logo ── */}
          <Link
            href="/"
            className="font-mono text-[15px] font-bold text-primary hover:text-accent transition-colors duration-200"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            yourname.dev
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7">
            {siteConfig.navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "relative py-1 text-[13px] font-mono tracking-wide transition-colors duration-200",
                    isActive
                      ? "text-primary"
                      : "text-secondary hover:text-primary"
                  )}
                >
                  {item.label}
                  {/* Active indicator — subtle bottom line */}
                  <span
                    className={cn(
                      "absolute -bottom-[1px] left-0 h-[1.5px] bg-accent transition-all duration-300 ease-out",
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* ── Mobile Menu Button ── */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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

      {/* Mobile Menu Panel */}
      <div
        id="mobile-nav-panel"
        className={cn(
          "fixed top-16 left-0 right-0 bg-background border-b border-border md:hidden transition-all duration-200 ease-out shadow-sm",
          mobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <Container>
          <nav className="flex flex-col py-4 gap-1">
            {siteConfig.navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-mono min-h-[44px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isActive
                      ? "text-primary bg-surface-muted font-medium"
                      : "text-secondary hover:text-primary hover:bg-surface-muted"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                </a>
              );
            })}
          </nav>
        </Container>
      </div>
    </header>
  );
};
