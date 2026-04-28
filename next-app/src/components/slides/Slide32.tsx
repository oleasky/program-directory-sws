import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Insight } from "@/components/ui";

const checklistItems = [
  <>
    <strong>Crawlable program facts</strong> &mdash; program name, credential, modality, length,
    credits, location, and summary are visible in HTML.
  </>,
  <>
    <strong>Consistent program naming</strong> &mdash; official and display names are managed
    intentionally; no contradictions across surfaces.
  </>,
  <>
    <strong>Canonical URLs</strong> &mdash; one canonical URL per active program; matches sitemap.
  </>,
  <>
    <strong>Breadcrumb structure</strong> &mdash; program pages include visible breadcrumbs and{" "}
    <code className="rounded bg-line px-1 py-0.5 text-[14px] font-medium">BreadcrumbList</code>{" "}
    markup.
  </>,
  <>
    <strong>Structured data</strong> &mdash; valid JSON-LD aligned with visible content.
  </>,
  <>
    <strong>Internal linking</strong> &mdash; directory, interest-area pages, department pages,
    and related-program modules link to canonical pages.
  </>,
  <>
    <strong>XML sitemap</strong> &mdash; active program pages are included; archived pages excluded.
  </>,
  <>
    <strong>Duplicate control</strong> &mdash; duplicates redirect or canonicalize to the primary
    program URL.
  </>,
  <>
    <strong>Accessible hidden content</strong> &mdash; accordions/tabs use accessible markup and
    content remains crawlable.
  </>,
  <>
    <strong>Content completeness</strong> &mdash; program facts are complete enough to answer core
    decision questions.
  </>,
];

export function Slide32() {
  return (
    <section data-screen-label="30 Machine-Readability" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Machine-Readability Readiness
        </h2>
        <AccentLine />

        <div className="flex flex-1 items-stretch gap-10">
          {/* LEFT — Checklist */}
          <div className="min-w-0" style={{ flex: 1.2 }}>
            <CheckList items={checklistItems} variant="teal" className="text-[16px]" />
          </div>

          {/* RIGHT — Summary card */}
          <div className="flex min-w-0 flex-col gap-5" style={{ flex: 1 }}>
            <Card variant="navy" className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-yellow">
                What machine-readability means
              </span>
              <p className="mt-3 text-[18px] font-light leading-relaxed text-paper">
                Machine-readability is the technical expression of content clarity. If program facts
                are inconsistent, hidden, duplicated, or disconnected, search engines and AI assistants
                have less reliable information to interpret.
              </p>
            </Card>

            <Card variant="teal" className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                The goal
              </span>
              <p className="mt-3 text-[16px] font-light leading-relaxed text-ink">
                Make every active program page clear to people, crawlers, assistive technologies,
                internal systems, and external platforms.
              </p>
            </Card>
          </div>
        </div>

        <Insight className="mt-4 text-lg">
          A program page is not machine-readable just because it has structured data.
          It must also be <strong>crawlable, consistent, canonical, and complete</strong>.
        </Insight>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="30"
      />
    </section>
  );
}
