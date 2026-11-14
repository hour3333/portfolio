import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { JourneyLock } from "@/components/journey/JourneyLock";

/* ========================================================================
   /journey — the Study Journey, behind a password
   ========================================================================
   The page only holds encrypted data; JourneyLock opens it with the
   password. Kept out of search engines and the sitemap.
   To change the content or password: edit private/study-journey.json,
   then `npm run journey:lock` (see scripts/lock-journey.mjs).
   ======================================================================== */

export const metadata: Metadata = {
  title: "Study Journey",
  description: "A private page.",
  alternates: { canonical: "/journey" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function JourneyPage() {
  return (
    <section aria-label="Study journey" className="py-12 pt-8 sm:py-24 sm:pt-16">
      <Container>
        <Reveal group>
          <SectionHeader
            titleAs="h1"
            label="Study Journey"
            title="My Study Journey"
            subtitle="From my first day at school to the code I write today, one step at a time."
          />
        </Reveal>
        <JourneyLock />
      </Container>
    </section>
  );
}
