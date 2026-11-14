"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  CircleAlert,
  Copy,
  CornerDownLeft,
  FolderOpen,
  Hash,
  House,
  Mail,
  Moon,
  Route,
  Search,
  Send,
  Sun,
  User,
  X,
} from "lucide-react";
import { getSocialIcon } from "@/components/icons/BrandIcons";
import { siteConfig, visibleSocials } from "@/data/portfolio";
import { projectsData } from "@/data/projects";
import { cn } from "@/lib/utils";

/* ========================================================================
   CommandPalette — quick search for pages, projects, actions and links
   ========================================================================
   - Opens with ⌘K / Ctrl+K, with "/" (when not typing in a field), or from
     the search button in the Navbar (<SearchButton />, below)
   - Native <dialog> + showModal(): focus trap, Esc, top layer and focus
     return come from the browser; a click on the dim backdrop closes it
   - Combobox pattern: focus stays in the input, ↑ ↓ move the active
     option (aria-activedescendant), Enter runs it
   - Items are built from src/data, so new projects / socials show up here
     on their own
   - Open animation is JS (Web Animations) and skipped under reduced motion
   ======================================================================== */

const OPEN_EVENT = "command-palette:open";
const COPY_CLOSE_MS = 900; // how long "Copied!" shows before the dialog closes

/** Opens the palette from anywhere (e.g. a button). `trigger` gets focus back on close. */
export function openCommandPalette(trigger?: HTMLElement | null) {
  window.dispatchEvent(new CustomEvent<HTMLElement | null>(OPEN_EVENT, { detail: trigger ?? null }));
}

/* ── Items ──────────────────────────────────────────────────────────── */

type Icon = React.ComponentType<{ className?: string }>;

type Run =
  | { kind: "nav"; href: string } // "#about" (homepage section) or "/projects"
  | { kind: "external"; href: string }
  | { kind: "theme" }
  | { kind: "copy" }
  | { kind: "mail" };

const GROUPS = ["Pages", "Projects", "Actions", "Links"] as const;

interface Item {
  id: string;
  group: (typeof GROUPS)[number];
  title: string;
  subtitle?: string;
  keywords: string[];
  icon: Icon;
  run: Run;
}

// Icon per nav link; anything new falls back to "#"
const NAV_ICONS: Record<string, Icon> = {
  "#home": House,
  "#about": User,
  "#experience": Briefcase,
  "#journey": Route,
  "/projects": FolderOpen,
  "#contact": Mail,
};

/** Every item except the theme one, whose title depends on the current theme. */
const STATIC_ITEMS: Item[] = [
  ...siteConfig.navItems.map<Item>((nav) => ({
    id: `page-${nav.href.replace(/[^a-z0-9]/gi, "")}`,
    group: "Pages",
    title: nav.label,
    subtitle: nav.href.startsWith("#") ? "Section on the homepage" : "Page",
    keywords: [nav.href.replace(/[#/]/g, "")],
    icon: NAV_ICONS[nav.href] ?? Hash,
    run: { kind: "nav", href: nav.href },
  })),
  ...projectsData.flatMap<Item>((project) => {
    const href = project.details ? `/projects/${project.id}` : (project.link ?? project.github);
    if (!href) return [];
    return [
      {
        id: `project-${project.id}`,
        group: "Projects",
        title: project.title,
        subtitle: project.tags.slice(0, 3).join(" · "),
        keywords: [...project.tags, project.year, "project"],
        icon: FolderOpen,
        run: project.details ? { kind: "nav", href } : { kind: "external", href },
      },
    ];
  }),
  {
    id: "action-copy-email",
    group: "Actions",
    title: "Copy email",
    subtitle: siteConfig.email,
    keywords: ["email", "mail", "contact", "clipboard"],
    icon: Copy,
    run: { kind: "copy" },
  },
  {
    id: "action-send-email",
    group: "Actions",
    title: "Send an email",
    subtitle: "Opens your email app",
    keywords: ["email", "mail", "contact", "message", "write"],
    icon: Send,
    run: { kind: "mail" },
  },
  ...visibleSocials.map<Item>((social) => ({
    id: `link-${social.platform.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
    group: "Links",
    title: social.platform,
    subtitle: social.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    keywords: ["social", "profile", "link"],
    icon: getSocialIcon(social.platform),
    run: { kind: "external", href: social.url },
  })),
];

type Theme = "light" | "dark";

function themeItem(theme: Theme): Item {
  const next = theme === "dark" ? "light" : "dark";
  return {
    id: "action-theme",
    group: "Actions",
    title: `Switch to ${next} theme`,
    subtitle: "Change how the site looks",
    keywords: ["theme", "dark", "light", "mode", "night", "colour", "color"],
    icon: next === "dark" ? Moon : Sun,
    run: { kind: "theme" },
  };
}

/** Every word of the query must appear in the title, keywords or group. */
function matches(item: Item, words: string[]) {
  const text = [item.title, item.group, ...item.keywords].join(" ").toLowerCase();
  return words.every((word) => text.includes(word));
}

/* ── Helpers ────────────────────────────────────────────────────────── */

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Same theme switch as ThemeToggle.tsx (data-theme + colorScheme +
 * localStorage, circle reveal via View Transitions), with the circle
 * growing from the middle of the screen.
 */
function switchTheme(next: Theme) {
  const root = document.documentElement;

  const apply = () => {
    root.setAttribute("data-theme", next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable (private mode etc.) — theme still applies for this visit
    }
  };

  if (!document.startViewTransition || reducedMotion()) {
    apply();
    return;
  }

  const x = window.innerWidth / 2;
  const y = window.innerHeight / 2;
  const radius = Math.hypot(x, y);

  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => {
      // Transition skipped (e.g. tab hidden): the theme is already applied
    });
}

/** True when the keypress is going into a text field. */
function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

// Shortcut label: "⌘K" on Apple devices, "Ctrl K" elsewhere. null on the
// server and during hydration, so the markup matches and the hint just appears.
const noopSubscribe = () => () => {};
function useShortcutLabel() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => null
  );
}

/* ── Trigger button (used in the Navbar) ────────────────────────────── */

export const SearchButton: React.FC<{ variant: "pill" | "icon"; className?: string }> = ({ variant, className }) => {
  const shortcut = useShortcutLabel();

  return (
    <button
      type="button"
      onClick={(event) => openCommandPalette(event.currentTarget)}
      aria-label="Search"
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+K Control+K /"
      title={shortcut ? `Search (${shortcut})` : "Search"}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        variant === "pill"
          ? "h-9 gap-2 rounded-full border border-border bg-surface/60 pl-3 pr-2 text-sm hover:border-accent/40 hover:bg-surface"
          : "h-11 w-11 rounded-lg hover:bg-surface-muted",
        className
      )}
    >
      <Search className={variant === "pill" ? "h-4 w-4" : "h-[18px] w-[18px]"} strokeWidth={1.75} aria-hidden="true" />
      {variant === "pill" && (
        <>
          <span className="pr-1">Search</span>
          {/* Fixed min width so the pill doesn't jump when the hint appears */}
          <kbd
            aria-hidden="true"
            className="inline-flex min-w-[2.25rem] justify-center rounded-md border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] leading-none text-secondary"
          >
            {shortcut ?? " "}
          </kbd>
        </>
      )}
    </button>
  );
};

/* ── Palette ────────────────────────────────────────────────────────── */

type CopyState = "idle" | "copied" | "failed";

const Kbd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="inline-flex min-w-[1.25rem] justify-center rounded border border-border bg-surface px-1 py-0.5 font-mono text-[10px] leading-none text-primary shadow-xs">
    {children}
  </kbd>
);

export const CommandPalette: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const uid = useId();
  const listId = `${uid}-list`;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [theme, setTheme] = useState<Theme>("light");
  const [copyState, setCopyState] = useState<CopyState>("idle");

  // Filtered items, in group order; `active` indexes into this flat list
  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const all = [...STATIC_ITEMS, themeItem(theme)];
    return GROUPS.flatMap((group) => all.filter((item) => item.group === group && matches(item, words)));
  }, [query, theme]);

  const activeIndex = results.length ? Math.min(active, results.length - 1) : -1;
  const optionId = (item: Item) => `${uid}-${item.id}`;

  /* ── Open / close ── */

  const open = useCallback((trigger?: HTMLElement | null) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    const focused = document.activeElement;
    triggerRef.current = trigger ?? (focused instanceof HTMLElement && focused !== document.body ? focused : null);
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
    setIsOpen(true);
    dialog.showModal();
    inputRef.current?.focus();

    if (reducedMotion()) return;
    const timing = { duration: 150, easing: "cubic-bezier(0.16, 1, 0.3, 1)" };
    dialog.animate(
      [
        { opacity: 0, transform: "translateY(-6px) scale(0.97)" },
        { opacity: 1, transform: "none" },
      ],
      timing
    );
    try {
      dialog.animate({ opacity: [0, 1] }, { ...timing, pseudoElement: "::backdrop" });
    } catch {
      // Older browsers can't animate ::backdrop — it just appears
    }
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // Runs for every close (Esc, backdrop, item, ⌘K): reset for next time
  const handleClose = () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
    setIsOpen(false);
    setQuery("");
    setActive(0);
    setCopyState("idle");

    // The browser returns focus to where it was; Safari doesn't focus
    // clicked buttons, so fall back to the trigger ourselves
    const trigger = triggerRef.current;
    if (document.activeElement === document.body && trigger?.isConnected) trigger.focus();
  };

  // Shortcuts + the open event from <SearchButton />
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return;
      const dialog = dialogRef.current;

      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey) {
        event.preventDefault(); // Firefox: Ctrl+K would focus the browser's search bar
        if (dialog?.open) dialog.close();
        else open();
        return;
      }

      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !dialog?.open && !isTyping(event.target)) {
        event.preventDefault(); // Firefox: "/" opens quick find
        open();
      }
    };

    const onOpen = (event: Event) => open((event as CustomEvent<HTMLElement | null>).detail);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, [open]);

  // Clear a pending "Copied!" close on unmount
  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  // Keep the active option visible while moving with the arrow keys
  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    const option = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    option?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  /* ── Running an item ── */

  const goTo = (href: string) => {
    if (!href.startsWith("#")) {
      router.push(href);
      return;
    }
    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }
    // Already on the homepage: behave like the Navbar's plain "#section" anchors
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    window.history.pushState(null, "", href);
    target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyState("copied");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(close, COPY_CLOSE_MS);
    } catch {
      // Clipboard blocked (or not HTTPS): say so and stay open
      setCopyState("failed");
    }
  };

  const runItem = (item: Item) => {
    const { run } = item;
    if (run.kind === "copy") {
      void copyEmail();
      return;
    }

    close();
    switch (run.kind) {
      case "nav":
        goTo(run.href);
        break;
      case "external":
        window.open(run.href, "_blank", "noopener,noreferrer");
        break;
      case "mail":
        window.location.href = `mailto:${siteConfig.email}`;
        break;
      case "theme":
        switchTheme(theme === "dark" ? "light" : "dark");
        break;
    }
  };

  /* ── Keyboard in the input ── */

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    const count = results.length;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!count) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((Math.max(activeIndex, 0) + step + count) % count); // wraps around
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeIndex >= 0) runItem(results[activeIndex]);
    }
  };

  // Stop Esc reaching the Navbar's window listener (it would also close the
  // mobile menu). The dialog still closes: that's the browser's default action.
  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") event.stopPropagation();
  };

  /* ── Render ── */

  const trimmed = query.trim();
  const status =
    copyState === "copied"
      ? "Email copied"
      : copyState === "failed"
        ? "Could not copy the email"
        : trimmed
          ? `${results.length} ${results.length === 1 ? "result" : "results"}`
          : "";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the site"
      onClose={handleClose}
      onKeyDown={handleDialogKeyDown}
      // A click on the dialog element itself (not its contents) is a click on the backdrop
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className={cn(
        // Native modal: fixed, centred horizontally, placed in the upper part of the screen
        "mx-auto mt-[10vh] mb-auto w-[calc(100%-2rem)] max-w-xl max-h-[min(34rem,calc(100dvh-14vh))] overflow-hidden",
        "rounded-2xl border border-border bg-surface p-0 text-primary shadow-lg",
        // `flex` only when open — a plain `flex` would override the browser's display:none
        "flex-col open:flex",
        "backdrop:bg-primary/25 backdrop:backdrop-blur-sm dark:backdrop:bg-background/70"
      )}
    >
      {/* ── Input ── */}
      <div className="flex shrink-0 items-center gap-2 border-b border-border pl-4 pr-2">
        <Search className="h-[18px] w-[18px] shrink-0 text-secondary" strokeWidth={1.75} aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={isOpen && activeIndex >= 0 ? optionId(results[activeIndex]) : undefined}
          aria-label="Search pages, projects and actions"
          placeholder="Search pages, projects…"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="go"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={handleInputKeyDown}
          // Typing / caret are the focus cue here; the active option shows below
          className="h-14 min-w-0 flex-1 bg-transparent text-base text-primary outline-none placeholder:text-secondary focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={close}
          aria-label="Close search"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-secondary transition-colors duration-200 hover:bg-surface-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-8 sm:w-auto sm:px-1.5"
        >
          <X className="h-[18px] w-[18px] sm:hidden" strokeWidth={1.75} aria-hidden="true" />
          <span aria-hidden="true" className="hidden rounded-md border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] leading-none sm:inline">
            esc
          </span>
        </button>
      </div>

      {/* ── Results ── */}
      <div
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label="Results"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2"
      >
        {results.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-secondary">
            Nothing found for “<span className="text-primary">{trimmed}</span>”
          </p>
        ) : (
          GROUPS.map((group) => {
            const items = results.filter((item) => item.group === group);
            if (!items.length) return null;
            const headingId = `${uid}-group-${group.toLowerCase()}`;

            return (
              <div key={group} role="group" aria-labelledby={headingId} className="pb-1">
                <div id={headingId} role="presentation" className="px-3 pb-1 pt-2 font-mono text-[11px] uppercase tracking-wider text-secondary">
                  {group}
                </div>
                {items.map((item) => {
                  const index = results.indexOf(item);
                  const selected = index === activeIndex;
                  const ItemIcon = item.icon;
                  const isCopy = item.run.kind === "copy";

                  return (
                    <div
                      key={item.id}
                      id={optionId(item)}
                      role="option"
                      aria-selected={selected}
                      data-index={index}
                      // mousemove (not mouseenter) so scrolling under a still mouse doesn't steal the active item
                      onMouseMove={() => {
                        if (!selected) setActive(index);
                      }}
                      // Keep focus (and the arrow keys) in the input when clicking an option
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => runItem(item)}
                      className={cn(
                        "flex min-h-[44px] cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors duration-100",
                        selected ? "bg-accent-light text-accent" : "text-primary"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-100",
                          selected ? "border-accent/30 bg-surface text-accent" : "border-border bg-surface-muted text-secondary"
                        )}
                      >
                        <ItemIcon className="h-4 w-4" />
                      </span>

                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-medium">{item.title}</span>
                        {item.subtitle && <span className="truncate text-xs text-secondary">{item.subtitle}</span>}
                      </span>

                      {/* Right side: copy feedback, "opens in new tab" arrow, or ↵ on the active item */}
                      {isCopy && copyState === "copied" ? (
                        <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-success">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Copied!
                        </span>
                      ) : isCopy && copyState === "failed" ? (
                        <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-error">
                          <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          Could not copy
                        </span>
                      ) : item.run.kind === "external" ? (
                        <>
                          <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </>
                      ) : selected ? (
                        <CornerDownLeft className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            );
          })
        )}
      </div>

      {/* ── Footer: key hints (keyboards only, so hidden on phones) ── */}
      <div className="hidden shrink-0 items-center gap-4 border-t border-border bg-surface-muted px-4 py-2.5 font-mono text-[11px] text-secondary sm:flex">
        <span className="flex items-center gap-1.5">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          to move
        </span>
        <span className="flex items-center gap-1.5">
          <Kbd>↵</Kbd>
          to open
        </span>
        <span className="flex items-center gap-1.5">
          <Kbd>esc</Kbd>
          to close
        </span>
      </div>

      {/* Screen readers: result count and copy feedback */}
      <p aria-live="polite" className="sr-only">
        {status}
      </p>
    </dialog>
  );
};
