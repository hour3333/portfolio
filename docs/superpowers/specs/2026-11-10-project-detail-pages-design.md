# Project detail pages (MDX) — design

Date: 2026-11-10
Status: approved in chat, awaiting review of this document

## Goal

Give a project its own page with more detail than the homepage card, starting
with the AI Trading Signal Bot at `/projects/trading-bot`. The site is shared
with friends and followers (Telegram, Facebook, TikTok), so the page must read
well for non-developers while still showing engineering skill.

## Decisions (from the owner)

- Detail lives on its own page, not on the card.
- Sections: **What it does**, **Key features**, **How it's built**. No command table.
- Image: the existing illustration (`/images/projects/trading-bot.jpg`). No screenshots for now.
- Content format: one MDX file per project (owner chose MDX over a data field).

## Architecture

| Unit | File | Responsibility |
| --- | --- | --- |
| MDX setup | `next.config.ts`, `package.json` | Add `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`; wrap config with `createMDX()`. No `pageExtensions` change: MDX is only imported, never used as a route. |
| MDX styling | `src/mdx-components.tsx` (required by `@next/mdx`) | Map `h2`, `h3`, `p`, `ul`, `ol`, `li`, `a`, `strong`, `code` to site tokens (`text-primary`, `text-secondary`, `text-accent`, `border-border`, Geist fonts). Works in light and dark. No typography plugin. |
| Content | `src/content/projects/<id>.mdx` | Body text only (sections above). Plain Markdown plus an optional component. |
| Diagram | `src/components/projects/ArchitectureDiagram.tsx` | Static, accessible HTML/CSS diagram: Telegram ⇄ C++20 core (commands, scheduler, signal checks & risk rules, SQLite) ⇄ sandboxed Python worker (Gold API, RSS news, Gemini AI). Stacks vertically on phones. Imported by the MDX file. |
| Data flag | `src/types/index.ts`, `src/data/projects.ts` | `ProjectItem.details?: boolean`. `true` means `src/content/projects/<id>.mdx` exists. Set on `trading-bot`. |
| Page | `src/app/projects/[id]/page.tsx` | `generateStaticParams` returns every project with `details`. Looks up the project in `projectsData`; unknown id or no `details` → `notFound()` (bear 404). Renders header from data (back link to `/#projects`, year · status, title, tags, GitHub button, illustration via `next/image`) then `await import(\`@/content/projects/${id}.mdx\`)`. `generateMetadata` sets title, description (card description) and Open Graph image (project image). |
| Card link | `src/components/ui/ProjectCard.tsx` | When `project.details`, show a `Read more →` `next/link` to `/projects/<id>` next to Source. |
| Sitemap | `src/app/sitemap.ts` | Add `/projects/<id>` for each project with `details`. |

Note: `dynamicParams` is not available with Cache Components (enabled in this
repo), so unknown ids are handled by the `notFound()` guard, which also runs
before the dynamic import so no bad path is ever imported.

## Content (trading-bot.mdx)

Written in plain English from the repo README, accurate to it:

- **What it does** — a private Telegram bot that watches gold (XAU/USD) and
  Bitcoin, explains the market with Gemini AI, and sends educational
  paper-trading signals and gold-news alerts. Paper-only: it never connects to
  a broker or places a trade.
- **Key features** — live gold and BTC prices; technical analysis (EMA/SMA,
  RSI, MACD, ATR, support/resistance); Gemini AI explanations of news and
  indicators; automatic gold-news alerts with rate limits; backtesting on
  historical data with simulated fees and slippage; safety by design
  (allow-listed users only, paper-only mode, secrets never logged).
- **How it's built** — diagram, plus 1–2 paragraphs: the C++20 process owns
  Telegram polling, scheduling, signal validation, risk controls and SQLite;
  a restricted Python worker started without a shell handles outside APIs
  over a strict, versioned JSON protocol; packaged with Docker.

## Error handling

- Unknown `/projects/<id>` → 404 page.
- Missing illustration → existing fallback pattern (title text on muted
  background), same as `ProjectCard`.
- No runtime data or fetches; the page is fully prerendered.

## Testing

- `next build` passes with the route listed as prerendered.
- `/projects/trading-bot` returns 200 with all three section headings, the
  diagram and the GitHub link; `/projects/nope` returns 404 with the bear.
- Page `<title>`, description and `og:image` are the project's.
- Homepage card shows `Read more →` linking to the page; sitemap lists it.
- Screenshot the page in light and dark at desktop and phone widths and check
  it visually.

## Out of scope

Command table, screenshots, MDX frontmatter, pages for other projects, and the
uncommitted screenshot share-image change (it ships separately).
