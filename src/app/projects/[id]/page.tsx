import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { TableOfContents } from "@/components/projects/TableOfContents";
import { ProjectPager } from "@/components/projects/ProjectPager";
import { ZoomableImage } from "@/components/projects/ZoomableImage";
import { detailProjects, getProject } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";
import { getProjectContentInfo, type TocHeading } from "@/lib/projectContent";
import { withWorkingLinks } from "@/lib/projectLinks";
import { cn } from "@/lib/utils";

/* ========================================================================
   Project detail page — /projects/<id>
   ========================================================================
   Header comes from src/data/projects.ts; the body is the project's MDX
   file in src/content/projects/<id>.mdx. Only projects with
   `details: true` have a page; anything else is a 404.
   - Reading time + "On this page" headings are worked out from the MDX
     text at build time (src/lib/projectContent.ts)
   - lg+: article column (same reading width as before) + sticky table
     of contents on the right that follows your scroll
   - Phones/tablets: a collapsible "On this page" list above the article
   - Previous / next project cards at the bottom
   - Source / live demo buttons only when the link works (lib/projectLinks.ts)
   - The project picture opens full size when clicked (ZoomableImage)
   ======================================================================== */

// Only these pages exist; any other /projects/<id> is a 404 (static export)
export const dynamicParams = false;

export function generateStaticParams() {
  return detailProjects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[id]">): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project?.details) return {};

  const url = `/projects/${project.id}`;
  const images = project.image ? [{ url: project.image, alt: `${project.title} preview` }] : undefined;

  return {
    title: project.title,
    description: project.description,
    // The root layout's canonical is "/"; without this, Google would treat this page as a copy of the homepage
    alternates: { canonical: url },
    // openGraph is replaced (not merged) per segment, so it's restated in full
    openGraph: {
      type: "article",
      url,
      siteName: `${siteConfig.name} Portfolio`,
      title: project.title,
      description: project.description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const found = getProject(id);
  // Guard before the import so an unknown id never reaches import()
  if (!found?.details) notFound();
  // Leave out "Source" / "Live demo" buttons that lead to a 404 (checked at build time)
  const project = await withWorkingLinks(found);

  const { default: Body } = await import(`@/content/projects/${project.id}.mdx`);
  // Sync file read → baked into the static page (null if it can't be read)
  const content = getProjectContentInfo(project.id);
  const headings = content?.headings ?? [];
  const hasToc = headings.length > 1;

  return (
    <Container size="sm" className={cn("py-12 sm:py-20", hasToc && "lg:max-w-6xl")}>
      {/* lg+ with a table of contents: article column (44rem = the old reading width) + sidebar */}
      <div className={cn(hasToc && "lg:grid lg:grid-cols-[minmax(0,44rem)_13rem] lg:justify-center lg:gap-x-12")}>
        <div className="min-w-0">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm text-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>

          <header className="mt-8">
            <p className="font-mono text-xs text-secondary">
              {project.year}
              {project.status && <> · {project.status}</>}
              {content && <> · {content.minutes} min read</>}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-primary sm:text-5xl">{project.title}</h1>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs text-secondary"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {(project.link || project.github) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Open live demo
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <GithubIcon className="h-4 w-4" />
                    View source on GitHub
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </header>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface-muted">
            {project.image ? (
              // Click to see it full size (Esc / tap to close)
              <ZoomableImage
                src={project.image}
                alt={`${project.title} preview`}
                priority
                sizes="(max-width: 768px) 100vw, 768px"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-dots">
                <span className="font-mono text-xs text-secondary">{project.title}</span>
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 lg:col-start-1">
          {hasToc && <MobileToc headings={headings} className="mt-10 lg:hidden" />}

          <article className={cn("mt-12", hasToc && "mt-10 lg:mt-12")}>
            <Body />
          </article>

          <ProjectPager currentId={project.id} className="mt-16 border-t border-border pt-10" />
        </div>

        {hasToc && (
          <aside className="hidden lg:col-start-2 lg:row-start-2 lg:block">
            <TableOfContents headings={headings} className="mt-12" />
          </aside>
        )}
      </div>
    </Container>
  );
}

/** Phones/tablets: tap to open the list of sections (no JavaScript needed) */
function MobileToc({ headings, className }: { headings: TocHeading[]; className?: string }) {
  return (
    <details className={cn("group rounded-2xl border border-border bg-surface", className)}>
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
        <span className="font-mono text-xs uppercase tracking-wider text-secondary">On this page</span>
        <span className="flex items-center gap-2 font-mono text-xs text-secondary">
          {headings.length} parts
          <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
        </span>
      </summary>
      <ol className="border-t border-border px-2 py-2">
        {headings.map((heading, index) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className="flex min-h-[44px] items-center gap-3 rounded-lg px-2 text-sm text-primary transition-colors hover:bg-surface-muted hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="font-mono text-xs text-secondary" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
