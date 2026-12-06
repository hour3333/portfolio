# fangyuke

Personal portfolio of **CHOUN LYHOUR** (Yuke), student and web developer.

**Live:** [fangyuke.pages.dev](https://fangyuke.pages.dev)

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and MDX.

---

## Features

- **Light & dark theme**: follows the system until a choice is made, remembers it, never flashes the wrong theme, and switches with a growing circle.
- **Hero**: typing roles, a light that wanders over the dot grid (follows the mouse on computers), magnetic buttons, and a photo card that flips to an ID card with a real QR code.
- **Highlights**: stats that count up (tools, years on GitHub), read from real data at build time.
- **Tech stack as a circuit board**: traces draw themselves out to each tool, signals run along them, hovering a tool lights its trace.
- **About** (bento grid), **Experience** (a timeline that fills as you scroll), **Contact** (copy-email button and socials).
- **Projects** with a status filter (All / Live / In progress) and a page per project written in MDX: reading time, "On this page" list, click-to-enlarge picture, previous / next project.
- **No dead links**: at build time, "Source" and "Live demo" links that answer 404 are left out automatically.
- **Quick search**: ⌘K, Ctrl+K or "/" to jump anywhere, copy the email or switch theme.
- **Accessible**: keyboard-friendly, WCAG AA contrast in both themes, screen-reader labels, and every animation stops for visitors who prefer reduced motion.
- **SEO**: metadata, Open Graph images, `robots.txt` and a `sitemap.xml` with each page's real last-changed date.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (static export), React 19, TypeScript |
| Styling | Tailwind CSS 4, Geist Sans / Geist Mono |
| Content | MDX for project pages (`src/content/projects/`) |
| Icons | lucide-react + custom SVG icons |
| Tests | Vitest (`npm test`) |
| Hosting | Cloudflare Pages: static files, deployed from `main` by GitHub Actions, rebuilt daily |

## Project structure

```text
src/
├── app/                  # Layout (theme script, metadata), pages, global styles, robots, sitemap
│   └── projects/         # /projects and /projects/<id>
├── components/
│   ├── common/           # Navbar, Footer, quick search, scroll progress, card glow
│   ├── icons/            # Brand + tech SVG icons
│   ├── projects/         # Parts of project pages: diagram, stats, contents, pager, picture viewer
│   ├── sections/         # Homepage sections: Hero, Highlights, TechStack, About, Experience, Projects, Contact
│   └── ui/               # Smaller pieces: CircuitBoard, ProjectCard, Reveal, ThemeToggle, …
├── content/projects/     # One MDX file per project page
├── data/
│   ├── portfolio.ts      # Name, bio, email, socials, nav, tech stack (skillGroups), jobs
│   └── projects.ts       # Projects shown on the site
├── hooks/                # useActiveSection (navbar highlight)
├── lib/                  # Helpers: GitHub stats, link checks, headings, build info, QR code
└── types/                # Shared TypeScript types
public/images/            # Profile photo and project pictures
public/_headers           # Security headers for Cloudflare Pages
design/                   # Full-size originals (not part of the website)
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Check before pushing (the deploy runs the tests too, and stops if one fails):

```bash
npm test
npm run lint
npm run build
```

Tip: Next.js keeps fetched data (like GitHub stats) in `.next/cache` for a long time. To see fresh numbers in a local build, delete `.next/cache/fetch-cache` first.

## Updating content

| What | Where |
| --- | --- |
| Name, nickname, bio, email, social links | `src/data/portfolio.ts` |
| Tech stack | `skillGroups` in `src/data/portfolio.ts` |
| Jobs | `jobs` in `src/data/portfolio.ts` (write duties as `"Title: what you did"` to get a tile with an icon) |
| Projects | `src/data/projects.ts` (pictures in `public/images/projects/`, status `LIVE`, `WIP` or `OFFLINE`) |
| A project's page | `src/content/projects/<id>.mdx` (and `details: true` on the project) |
| Profile photo | `public/images/profile-720.webp` (about 720px wide; the original is in `design/`) |
| Colors (light + dark) | `--c-*` variables at the top of `src/app/globals.css` |

- A social link with an empty `url` is hidden everywhere on the site.
- When you change a picture, save it under a **new file name** and update the path, or browsers keep showing the old one from their cache.

## Deployment

The site is a static export (`output: "export"` in `next.config.ts`): `npm run build` writes plain files to `out/`, and [Cloudflare Pages](https://developers.cloudflare.com/pages/) serves them (settings in `wrangler.jsonc`, headers in `public/_headers`). The old address, fangyuke.my-portlio.workers.dev, redirects to it (`cloudflare/redirect/`).

A GitHub Actions workflow (`.github/workflows/deploy.yml`) runs the tests, builds and deploys on every push to `main`, and once a day so the GitHub stats stay fresh. It passes GitHub's built-in token to the build, so reading the stats doesn't hit the limit for anonymous calls.

To deploy by hand: `npm run build && npx wrangler pages deploy`.
