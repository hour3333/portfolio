import React from "react";
import type { MDXComponents } from "mdx/types";

/* ========================================================================
   Global styles for MDX content (src/content/**). Required by @next/mdx.
   Uses the site's colour tokens, so it follows light/dark theme.
   ======================================================================== */

/** "How it's built" → "how-its-built" (for #anchor links to headings) */
function slugify(children: React.ReactNode): string | undefined {
  const text = React.Children.toArray(children)
    .map((child) => (typeof child === "string" || typeof child === "number" ? String(child) : ""))
    .join("");
  const slug = text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || undefined;
}

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 id={slugify(children)} className="mt-12 mb-4 scroll-mt-24 text-2xl font-semibold tracking-tight text-primary first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 id={slugify(children)} className="mt-8 mb-3 scroll-mt-24 text-lg font-semibold text-primary">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="mt-4 leading-relaxed text-secondary sm:text-lg">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-secondary marker:text-accent sm:text-lg">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-secondary marker:text-accent sm:text-lg">{children}</ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className="text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
  code: ({ children }) => (
    <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-primary">{children}</code>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
