import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { detailProjects, getProject } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";

/* ========================================================================
   Project detail page — /projects/<id>
   ========================================================================
   Header comes from src/data/projects.ts; the body is the project's MDX
   file in src/content/projects/<id>.mdx. Only projects with
   `details: true` have a page; anything else is a 404.
   ======================================================================== */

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
  const project = getProject(id);
  // Guard before the import so an unknown id never reaches import()
  if (!project?.details) notFound();

  const { default: Body } = await import(`@/content/projects/${project.id}.mdx`);

  return (
    <Container size="sm" className="py-12 sm:py-20">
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
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-dots">
            <span className="font-mono text-xs text-secondary">{project.title}</span>
          </div>
        )}
      </div>

      <article className="mt-12">
        <Body />
      </article>
    </Container>
  );
}
