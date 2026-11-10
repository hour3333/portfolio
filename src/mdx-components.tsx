import type { MDXComponents } from "mdx/types";

/* Global styles for MDX content (src/content/**). Required by @next/mdx. */
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
