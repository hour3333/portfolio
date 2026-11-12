# fangyuke

Personal portfolio of **CHOUN LYHOUR** (Yuke), student and web developer.

**Live:** [fangyuke.pages.dev](https://fangyuke.pages.dev)

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

---

## Features

- **Light & dark theme** with a toggle. Follows the system setting until a choice is made, remembers it, and never flashes the wrong theme on load.
- **Hero** with name, nickname, social links and a tilted photo-card stack with floating tech badges.
- **About** as a bento grid: story, quick facts, currently learning, tech stack, interests and motto.
- **Projects** with status filters (All / Live / In progress).
- **Contact** with a one-click "copy email" button and social links.
- **Scroll animations**: sections and chips pop in as you scroll. Turned off automatically for visitors who prefer reduced motion.
- **Accessible**: keyboard-friendly navigation, WCAG AA text contrast in both themes, sticky navbar with active-section highlighting.
- **SEO**: metadata, Open Graph tags, `robots.txt` and `sitemap.xml`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4, Geist Sans / Geist Mono |
| Icons | lucide-react + custom SVG icons |
| Hosting | Cloudflare Pages, static files (auto-deploys from `main`, rebuilt daily) |

## Project structure

```text
src/
├── app/                  # Layout (theme script, metadata), page, global styles, robots, sitemap
├── components/
│   ├── common/           # Navbar, Footer
│   ├── icons/            # Brand + tech SVG icons
│   ├── sections/         # Hero, About, Projects, Contact
│   └── ui/               # ProfilePortrait, ProjectCard, Reveal, ThemeToggle, SectionHeader, …
├── data/
│   ├── portfolio.ts      # Name, bio, email, socials, nav, tech stack
│   └── projects.ts       # Projects shown on the site
├── hooks/                # useActiveSection (navbar highlight)
├── lib/                  # cn(), staggerStyle()
└── types/                # Shared TypeScript types
public/images/            # Profile photo and project images
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Check before pushing:

```bash
npm run lint
npm run build
```

## Updating content

| What | Where |
| --- | --- |
| Name, nickname, bio, email, social links | `src/data/portfolio.ts` |
| Tech stack | `sampleSkills` in `src/data/portfolio.ts` |
| Projects | `src/data/projects.ts` (images go in `public/images/projects/`) |
| Profile photo | `public/images/profile.jpg` |
| Colors (light + dark) | `--c-*` variables at the top of `src/app/globals.css` |

A social link with an empty `url` is hidden everywhere on the site.

## Deployment

The site is a static export (`output: "export"` in `next.config.ts`): `npm run build` writes plain files to `out/`, and [Cloudflare Pages](https://developers.cloudflare.com/pages/) serves them (settings in `wrangler.jsonc`). The old address, fangyuke.my-portlio.workers.dev, redirects to it (`cloudflare/redirect/`). A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`, and once a day so the GitHub stats stay fresh.

To deploy by hand: `npm run build && npx wrangler pages deploy`.

```bash
git add .
git commit -m "Update projects"
git push
```
