# Minimalist Developer Portfolio

A clean, responsive, and performance-optimized personal developer portfolio website built with Next.js, TypeScript, and Tailwind CSS.

---

## 🎨 Design System & Direction

- **Direction:** Minimal & Clean, inspired by modern editorial engineering portfolios.
- **Palette:**
  - **Background:** `#FAFAFA`
  - **White:** `#FFFFFF`
  - **Primary Text:** `#202020`
  - **Secondary Text:** `#777777`
  - **Accent:** `#3478C8` (Subtle blue)
  - **Border:** `#E5E5E5` (Thin 1px borders)
- **Typography:**
  - **Headings:** Inter, Bold (`700`)
  - **Body / Tags:** Roboto Mono, Regular (`400`)
  - **Buttons:** Roboto Mono, Medium (`500`)
  - **Project Titles:** Roboto Mono, Bold (`700`)
  - Optimized via `next/font/google` for self-hosted, zero-layout-shift font rendering.

---

## 🌟 Sections Overview

1. **Hero (`#home`):** Two-column layout with personal greeting (`👋 Hello, Visitor!`), Inter Bold title with blue accent, bio, smooth scroll CTA, and an asymmetrical geometric image collage.
2. **About Me (`#about`):** Editorial narrative covering personal background, technology passion, web development craft, future goals, and curated curiosity tags (zero education section).
3. **Skills (`#skills`):** Titled *"What I Work With"*, categorizing technologies into Frontend, Programming, Frameworks, Design, and Development Tools with clean vector icons and zero invented proficiency percentages.
4. **Projects (`#projects`):** Titled *"Things I've Built"*, featuring large preview images, creation year, tags, live/WIP badges, GitHub source links, live demo links, and status filter pills.
5. **Contact (`#contact`):** Titled *"Let's Connect"*, including direct email with one-click clipboard copy, a primary email action button, and external profile cards with Lucide icons.

---

## 📁 Project Architecture

```text
my_portlio/
├── public/                  # Static assets & icons
│   └── images/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── favicon.ico
│   │   ├── globals.css      # Design tokens, theme inline, keyframe animations
│   │   ├── layout.tsx       # Root layout, Google fonts, OpenGraph/Twitter SEO
│   │   ├── page.tsx         # Page orchestrator (Hero → About → Skills → Projects → Contact)
│   │   ├── robots.ts        # Dynamic robots.txt
│   │   └── sitemap.ts       # Dynamic sitemap.xml
│   ├── components/
│   │   ├── common/          # Shared shell components (Navbar, Footer)
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── icons/           # Custom SVG Brand & Technology icons
│   │   │   ├── BrandIcons.tsx
│   │   │   └── TechIcons.tsx
│   │   ├── sections/        # Page section components
│   │   │   ├── About.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── Skills.tsx
│   │   └── ui/              # Reusable design system primitives
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Container.tsx
│   │       ├── Divider.tsx
│   │       ├── Input.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── SectionHeader.tsx
│   │       ├── Textarea.tsx
│   │       └── index.ts     # Barrel export
│   ├── data/                # Static data files for easy updates
│   │   ├── portfolio.ts     # Site config, bio, socials, nav items
│   │   └── projects.ts      # Project showcase data (add/edit projects here)
│   ├── hooks/               # Custom hooks (active section observer, media queries)
│   │   ├── useActiveSection.ts
│   │   └── useMediaQuery.ts
│   ├── lib/                 # Utilities and design tokens
│   │   ├── tokens.ts
│   │   └── utils.ts
│   └── types/               # Strict TypeScript definitions
│       └── index.ts
├── eslint.config.mjs        # ESLint flat config
├── next.config.ts           # Next.js configuration with image optimization
├── package.json             # Scripts & dependencies
└── tsconfig.json            # Strict TypeScript configuration
```

---

## 🛠️ Local Development (MacBook)

### 1. Open Terminal
Press `Command + Space`, type **Terminal**, and hit Enter.

### 2. Navigate to the project directory
```bash
cd "/Users/chounlyhour/Desktop/Yuke Logic/my_portlio"
```

### 3. Run development server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in Safari or Chrome to view your site live.

### 4. Build and verify
```bash
npm run build
npm run lint
```

---

## 🚀 Deployment Guide: GitHub & Vercel (MacBook)

Follow these step-by-step instructions to take your portfolio live for free with automatic SSL, global CDN, and continuous deployments.

### Step 1: Create a GitHub Repository

1. Open your browser and go to [github.com](https://github.com/). Sign in (or create a free account).
2. Click the **"+"** button at the top right of the page and select **"New repository"**.
3. Name your repository (e.g., `portfolio` or `my-portfolio`).
4. Set it to **Public** (recommended for personal portfolios).
5. Leave "Add a README file" **unchecked** (we already have one).
6. Click **"Create repository"**.

### Step 2: Push Your Code from Your MacBook Terminal

In your Terminal (inside `/Users/chounlyhour/Desktop/Yuke Logic/my_portlio`):

```bash
# 1. Stage all your project files
git add .

# 2. Commit the changes
git commit -m "feat: complete minimalist portfolio with all 5 sections"

# 3. Rename branch to main (if not already)
git branch -M main

# 4. Link your local project to your new GitHub repository
# (Replace YOUR_USERNAME and YOUR_REPO with your actual GitHub username and repo name)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 5. Push your code to GitHub
git push -u origin main
```

*(If this is your first time pushing from Terminal, macOS may prompt you to sign into GitHub via your browser or a Personal Access Token).*

### Step 3: Deploy to Vercel (1-Click Setup)

1. Go to [vercel.com](https://vercel.com/) and sign up or log in using **Continue with GitHub**.
2. On your Vercel Dashboard, click the **"Add New..."** button and choose **"Project"**.
3. Find your GitHub repository (`portfolio`) in the list and click **"Import"**.
4. In the configuration screen:
   - **Framework Preset:** Next.js (automatically detected).
   - **Root Directory:** `./` (default).
   - **Build Command:** `npm run build` (default).
   - **Output Directory:** `.next` (default).
5. Click **"Deploy"**.

Within ~45 seconds, Vercel will build and deploy your website to a live URL (e.g., `https://your-portfolio.vercel.app`) with free automatic HTTPS.

### Step 4: Connecting a Custom Domain (Optional)

1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Enter your custom domain name (e.g. `yourname.dev`).
3. Add the DNS records (CNAME or A record) provided by Vercel in your domain registrar (Namecheap, Porkbun, Cloudflare, Google Domains).
4. Vercel automatically generates and renews your SSL certificate.

---

## 🔄 Updating Content in the Future

- **Personal Info, Bio & Socials:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Projects Showcase:** Edit [`src/data/projects.ts`](src/data/projects.ts) to add or modify projects.
- **Skills & Tools:** Edit `sampleSkills` in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Deploy Changes:** Every time you push a commit to `main` on GitHub:
  ```bash
  git add .
  git commit -m "update: add new project"
  git push
  ```
  Vercel will automatically rebuild and deploy your site within seconds!
