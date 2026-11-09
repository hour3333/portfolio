import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

/* ========================================================================
   404 — shown for any URL that doesn't exist
   ========================================================================
   Renders inside the root layout, so the Navbar and Footer stay visible.
   ======================================================================== */

export default function NotFound() {
  return (
    <Container size="sm" className="flex flex-col items-center py-20 text-center sm:py-28">
      <div className="relative w-44 overflow-hidden rounded-3xl border border-border shadow-lg sm:w-56">
        <Image
          src="/images/bear.jpg"
          alt="A white cartoon bear sticking its tongue out"
          width={736}
          height={696}
          priority
          sizes="(max-width: 640px) 176px, 224px"
          className="h-auto w-full"
        />
      </div>

      <p className="mt-10 font-mono text-sm font-semibold tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
        The bear looked everywhere but couldn&apos;t find this page.
      </h1>

      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-accent px-6 font-mono text-base font-medium text-on-accent shadow-xs transition-all duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back home
      </Link>
    </Container>
  );
}
