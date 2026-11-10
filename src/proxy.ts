import { NextResponse, type NextRequest } from "next/server";
import { detailProjects } from "@/data/projects";

/* ========================================================================
   Proxy — real 404 status for unknown project pages
   ========================================================================
   With Cache Components, /projects/[id] streams its shell before the page
   can call notFound(), so an unknown id would get a 200 "soft 404".
   Checking the id here, before rendering, lets us answer with a true 404
   (Next.js docs: loading.js → Status codes). Runs only on /projects/*.
   ======================================================================== */

const PROJECT_IDS = new Set(detailProjects.map((project) => project.id));

function projectIdFrom(pathname: string): string | null {
  try {
    return decodeURIComponent(pathname.slice("/projects/".length));
  } catch {
    return null; // malformed escape like %E0%A4%A
  }
}

export function proxy(request: NextRequest) {
  const id = projectIdFrom(request.nextUrl.pathname);
  if (id !== null && PROJECT_IDS.has(id)) return NextResponse.next();
  // No route exists at this path, so Next.js renders the 404 page with status 404
  return NextResponse.rewrite(new URL("/404", request.url));
}

export const config = {
  matcher: "/projects/:id",
};
