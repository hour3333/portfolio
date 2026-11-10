# Project Detail Pages (MDX) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an MDX-powered detail page at `/projects/trading-bot`, linked from the project card.

**Architecture:** `@next/mdx` compiles `src/content/projects/<id>.mdx`; a prerendered dynamic route `src/app/projects/[id]/page.tsx` renders a header from `projectsData` and dynamically imports the MDX body. A `details: true` flag on a project turns on its page, its card link and its sitemap entry.

**Tech Stack:** Next.js 16.4.5 (App Router, Turbopack, `cacheComponents: true`), React 19.3, Tailwind CSS v4, `@next/mdx`, lucide-react.

**Spec:** `docs/superpowers/specs/2026-11-10-project-detail-pages-design.md`

## Global Constraints

- Read `node_modules/next/dist/docs/` before using a Next.js API (AGENTS.md). MDX guide: `01-app/02-guides/mdx.md`.
- `dynamicParams` is NOT available with Cache Components — guard with `notFound()` instead.
- `generateStaticParams` returns every project with `details: true`; route params are `Promise<{ id: string }>` (use `PageProps<'/projects/[id]'>`).
- Colours only via existing tokens (`text-primary`, `text-secondary`, `text-accent`, `bg-surface`, `bg-surface-muted`, `border-border`, …); must work in light and dark (`data-theme` on `<html>`).
- Tap targets ≥ 44px; no horizontal scroll at 375px wide.
- No new dependencies beyond `@next/mdx @mdx-js/loader @mdx-js/react @types/mdx`.
- **Commits:** stage explicit paths only. Never `git add -A`, `git add .` or `git commit -a`: the working tree holds an unrelated, unapproved change (`src/app/opengraph-image.tsx` deleted, `src/app/opengraph-image.png` + `.alt.txt` added) that must stay out of these commits. Do not push.

## Verification harness (used by every task)

There is no test runner in this repo; each task's "test" is a build plus HTTP assertions against the production server.

```bash
cd "/Users/chounlyhour/Desktop/Yuke Logic/my_portlio"
npx next build 2>&1 | tail -20          # must end without "Build error"
(npx next start -p 3123 >/tmp/pp.log 2>&1 &); for i in $(seq 1 30); do curl -s -o /dev/null localhost:3123 && break; sleep 0.5; done
# ...task assertions...
pkill -f "next start -p 3123"
```

`ok() { echo "$2" | grep -q "$1" && echo "PASS $1" || echo "FAIL $1"; }` is a convenient assertion helper.

## Review Focus

1. **Unknown or unpublished id** (`/projects/nope`, `/projects/..%2Fportfolio`) → 404 bear page, never a 500 from a failed `import()`. Pinned in Task 1.
2. **Navbar on a sub-page**: nav items are `#about`-style anchors, which do nothing on `/projects/trading-bot` (and on the 404 page). They must lead back to the homepage section. Pinned in Task 3.
3. **Canonical URL**: the root layout sets `alternates.canonical: "/"`, so a child page that doesn't override it tells Google it's a copy of the homepage. Pinned in Task 3.
4. **Share image on the sub-page**: root file-based `opengraph-image.*` has priority over config metadata and may beat the project image. Pinned in Task 3.
5. **Phone width + dark mode**: the diagram and long tag lists at 375px, and MDX text contrast in dark. Pinned in Task 4.

---

### Task 1: MDX pipeline and the project route

**Files:**
- Modify: `package.json`, `package-lock.json` (via npm), `next.config.ts`, `src/types/index.ts`, `src/data/projects.ts`
- Create: `src/mdx-components.tsx`, `src/content/projects/trading-bot.mdx` (placeholder heading only), `src/app/projects/[id]/page.tsx`

**Interfaces:**
- Produces: `ProjectItem.details?: boolean` (`true` ⇒ `src/content/projects/<id>.mdx` exists); `getProject(id: string): ProjectItem | undefined` and `detailProjects: ProjectItem[]` exported from `src/data/projects.ts`; route `/projects/[id]`; `useMDXComponents(): MDXComponents` in `src/mdx-components.tsx`.

- [ ] **Step 1: Write the failing assertions** (run the harness with these)

```bash
ok "200" "$(curl -s -o /dev/null -w '%{http_code}' localhost:3123/projects/trading-bot)"
ok "AI Trading Signal Bot" "$(curl -s localhost:3123/projects/trading-bot)"
ok "MDX_SMOKE" "$(curl -s localhost:3123/projects/trading-bot)"
ok "404" "$(curl -s -o /dev/null -w '%{http_code}' localhost:3123/projects/nope)"
ok "The bear looked" "$(curl -s localhost:3123/projects/nope)"
ok "404" "$(curl -s -o /dev/null -w '%{http_code}' 'localhost:3123/projects/..%2Fportfolio')"
```

- [ ] **Step 2: Run them — expect `FAIL 200` and `FAIL AI Trading Signal Bot` (route doesn't exist yet).**

- [ ] **Step 3: Install and configure MDX**

`npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx`. In `next.config.ts`, `import createMDX from "@next/mdx"` and `export default createMDX({})(nextConfig)`; keep the existing `cacheComponents`, `partialPrefetching` and `turbopack.rules` untouched; no `pageExtensions` change. Create `src/mdx-components.tsx` exporting `useMDXComponents()` returning `{}` for now (styled in Task 2).

- [ ] **Step 4: Data**

Add `details?: boolean` (with a one-line doc comment) to `ProjectItem`. Set `details: true` on `trading-bot`. Export `getProject(id)` (find by `id`) and `detailProjects` (`projectsData.filter(p => p.details)`).

- [ ] **Step 5: Placeholder content** — `src/content/projects/trading-bot.mdx` containing `## MDX_SMOKE`.

- [ ] **Step 6: Route** `src/app/projects/[id]/page.tsx`

- `generateStaticParams()` → `detailProjects.map(p => ({ id: p.id }))`.
- `default async function ProjectPage({ params }: PageProps<'/projects/[id]'>)`: `const { id } = await params; const project = getProject(id); if (!project?.details) notFound();` — the guard runs **before** `await import(\`@/content/projects/${id}.mdx\`)`.
- Header, inside `<Container size="sm">` with `py-12 sm:py-20`: `next/link` "← Back to projects" to `/#projects` (min-h-[44px]); `year · status` in `font-mono text-xs text-secondary`; `<h1>` title (`text-3xl sm:text-5xl font-semibold tracking-tight text-primary`); tags styled like `ProjectCard` tags; GitHub button (`GithubIcon` from `@/components/icons/BrandIcons`, `target="_blank" rel="noopener noreferrer"`) when `project.github`; illustration via `next/image` (`fill`, `aspect-[16/9]`, `rounded-2xl border border-border`, `priority`, `sizes="(max-width: 768px) 100vw, 768px"`); if `project.image` is empty, render the same box as `bg-surface-muted bg-dots` with the title in `font-mono text-xs text-secondary` (the card's fallback look; spec "Error handling").
- Then `<article className="mt-12"><Body /></article>`.
- No `<Reveal>`: the page is above the fold.

- [ ] **Step 7: Run the harness — all six assertions PASS; build output lists `/projects/[id]` with `/projects/trading-bot` prerendered.**

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json next.config.ts src/types/index.ts src/data/projects.ts src/mdx-components.tsx src/content/projects/trading-bot.mdx "src/app/projects/[id]/page.tsx"
git commit -m "Add MDX and a /projects/[id] page for projects with details"
```

---

### Task 2: Content, MDX styling and the architecture diagram

**Files:**
- Modify: `src/content/projects/trading-bot.mdx`, `src/mdx-components.tsx`
- Create: `src/components/projects/ArchitectureDiagram.tsx`

**Interfaces:**
- Consumes: `useMDXComponents` from Task 1.
- Produces: `ArchitectureDiagram: React.FC` (no props), imported in MDX as `import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram"`.

- [ ] **Step 1: Failing assertions**

```bash
P="$(curl -s localhost:3123/projects/trading-bot)"
ok "What it does" "$P"; ok "Key features" "$P"; ok "How it.*s built" "$P"
ok "paper" "$P"; ok "Gemini" "$P"; ok "C++20" "$P"
ok 'aria-label="How the trading bot is built"' "$P"
echo "$P" | grep -q MDX_SMOKE && echo "FAIL placeholder still present" || echo "PASS placeholder removed"
```

- [ ] **Step 2: Run — expect the section headings and diagram to FAIL.**

- [ ] **Step 3: Write `trading-bot.mdx`** — three `##` sections exactly as the spec's "Content" section lists (What it does: 1 paragraph; Key features: 6 bullets; How it's built: `<ArchitectureDiagram />` then 1–2 paragraphs). Plain English, a non-developer friend should follow it; state clearly it's paper-only and never places real trades. Every claim must match the trading-bot README; nothing invented (no user counts, win rates or returns).

- [ ] **Step 4: `ArchitectureDiagram`** — a `<figure role="img" aria-label="How the trading bot is built">` of three boxes: **Telegram** (you chat with the bot) → **C++20 core** (commands, scheduler, signal checks & risk rules, SQLite) → **Python worker, sandboxed** (Gold API, RSS news, Gemini AI); arrows `⇄` between them. Row on `sm+`, stacked column below `sm`; boxes `rounded-xl border border-border bg-surface p-4`, title `text-primary font-semibold`, items `text-sm text-secondary`; `<figcaption>` "Docker packages it all for Railway." in `text-xs text-secondary`. Server component, no client JS.

- [ ] **Step 5: Style MDX elements in `src/mdx-components.tsx`** — `h2` (`mt-12 mb-4 text-2xl font-semibold tracking-tight text-primary scroll-mt-24`, give it an `id` slugified from its text), `h3`, `p` (`mt-4 leading-relaxed text-secondary sm:text-lg`), `ul` (`mt-4 space-y-2 list-disc pl-5 text-secondary marker:text-accent`), `ol`, `li`, `a` (`text-accent underline-offset-4 hover:underline`; external links get `target="_blank" rel="noopener noreferrer"`), `strong` (`font-semibold text-primary`), `code` (`rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-primary`).

- [ ] **Step 6: Run — all assertions PASS.**

- [ ] **Step 7: Commit**

```bash
git add src/content/projects/trading-bot.mdx src/mdx-components.tsx src/components/projects/ArchitectureDiagram.tsx
git commit -m "Write the trading bot project page and style MDX content"
```

---

### Task 3: Card link, sitemap, metadata and sub-page navigation

**Files:**
- Modify: `src/components/ui/ProjectCard.tsx:101-130`, `src/app/sitemap.ts`, `src/components/common/Navbar.tsx:97,110-130,188-205`, `src/app/projects/[id]/page.tsx`

**Interfaces:**
- Consumes: `detailProjects`, `getProject`, `ProjectItem.details` (Task 1).

- [ ] **Step 1: Failing assertions**

```bash
H="$(curl -s localhost:3123/)"; P="$(curl -s localhost:3123/projects/trading-bot)"
ok 'href="/projects/trading-bot"' "$H"
ok "Read more" "$H"
ok "/projects/trading-bot" "$(curl -s localhost:3123/sitemap.xml)"
ok "<title>AI Trading Signal Bot" "$P"
ok 'rel="canonical" href="https://fangyuke.vercel.app/projects/trading-bot"' "$P"
ok 'og:url" content="https://fangyuke.vercel.app/projects/trading-bot"' "$P"
ok 'og:image" content="[^"]*trading-bot' "$P"
ok 'href="/#about"' "$P"; ok 'href="/#home"' "$P"
ok 'href="/#about"' "$(curl -s localhost:3123/nope)"
```

- [ ] **Step 2: Run — expect FAILs.**

- [ ] **Step 3: Card** — when `project.details`, render a `next/link` "Read more" + `ArrowRight` to `/projects/${project.id}` as the first item in the Links row, styled like the existing Live Demo link (`text-accent font-medium min-h-[44px]`), `aria-label={\`Read more about ${project.title}\`}`. Update the "Internal project" condition so it only shows when there is no link, no github and no details.

- [ ] **Step 4: Sitemap** — append `detailProjects.map(p => ({ url: \`${siteConfig.url}/projects/${p.id}\`, changeFrequency: "monthly", priority: 0.8 }))`.

- [ ] **Step 5: Metadata** — `generateMetadata({ params })` in the page: unknown id → `{}`; else `title: project.title` (layout template adds `| CHOUN LYHOUR`), `description: project.description`, `alternates: { canonical: \`/projects/${id}\` }`, and a full `openGraph` object (shallow merge replaces the layout's): `type: "article"`, `url`, `siteName` (`${siteConfig.name} Portfolio`), `title`, `description`, `images: [{ url: project.image, alt: \`${project.title} preview\` }]`; `twitter: { card: "summary_large_image", images: [project.image] }`.

- [ ] **Step 6: Navbar** — make section links work from any page: render nav and mobile-menu items with `href={\`/${item.href}\`}` and the logo with `href="/#home"`. Keep `sectionIds` derived from `item.href` unchanged (active-section tracking). Plain `<a>` stays: on `/`, a same-path fragment link scrolls without a reload.

- [ ] **Step 7: Run — all assertions PASS.** If the `og:image` assertion fails because the root `opengraph-image.*` file wins, create `src/app/projects/[id]/opengraph-image.tsx` whose default export reads `public${project.image}` with `fs/promises.readFile` and returns `new Response(buffer, { headers: { "Content-Type": "image/jpeg" } })`, with `generateStaticParams` matching the page and `export const contentType = "image/jpeg"`; remove `images` from `openGraph`/`twitter`; re-run.

- [ ] **Step 8: Commit**

```bash
git add src/components/ui/ProjectCard.tsx src/app/sitemap.ts src/components/common/Navbar.tsx "src/app/projects/[id]"
git commit -m "Link project pages from cards and sitemap; fix nav links on sub-pages"
```

---

### Task 4: Visual check (light/dark, desktop/phone)

**Files:** none (fix-ups only if a check fails, committed with explicit paths).

- [ ] **Step 1: Screenshots** — with the server running, use headless Chrome (`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --headless=new --hide-scrollbars --virtual-time-budget=6000 --screenshot=<out> --window-size=W,H <url>`, add `--force-dark-mode` for dark, a fresh `--user-data-dir` each) of `localhost:3123/projects/trading-bot` at 1280×2400 and 375×3200, light and dark (4 images), plus `localhost:3123/` at 375×3200 around the Projects card.

- [ ] **Step 2: Inspect each image** — pass when: no horizontal overflow or clipped text at 375px; diagram stacks vertically on phone and sits in one row on desktop; body text and diagram readable in dark; tags wrap; "Read more" visible on the card.

- [ ] **Step 3: Fix any failure, re-run Tasks 1–3 assertions, commit fixes with explicit paths.**

- [ ] **Step 4: Report to the owner** with the screenshots; ask before pushing.
