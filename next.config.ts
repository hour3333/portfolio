import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Built as plain files (out/) and hosted on Cloudflare Pages: no server at runtime.
  // Pages, images and the GitHub stats are made at build time; a daily rebuild
  // keeps the stats fresh. (Cache Components / partial prefetching are off:
  // Next.js can't use them with a static export.)
  output: "export",
  // Static hosting has no image resizer, so images are served as they are
  images: { unoptimized: true },
  turbopack: {
    // This folder is the project root (there's a stray package-lock.json in
    // the home folder that Next would otherwise notice and warn about)
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// MDX is only imported (src/content/**), never used as a route, so
// pageExtensions stays at the default.
const withMDX = createMDX({});

export default withMDX(nextConfig);
