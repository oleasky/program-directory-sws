import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { NumList } from "@/components/ui";
import { DataTable } from "@/components/ui";
import { Card } from "@/components/ui";
import type { ReactNode } from "react";

const loopSteps: ReactNode[] = [
  <>
    <strong>Baseline</strong> &mdash; capture current directory performance.
  </>,
  <>
    <strong>Instrument</strong> &mdash; add event tracking across search, filters, cards, pages, and CTAs.
  </>,
  <>
    <strong>Monitor</strong> &mdash; review behavior by segment, device, program type, and entry source.
  </>,
  <>
    <strong>Diagnose</strong> &mdash; identify zero-result searches, high-exit pages, weak CTAs, and filter friction.
  </>,
  <>
    <strong>Improve</strong> &mdash; update taxonomy, card content, filters, CTAs, and page modules.
  </>,
  <>
    <strong>Validate</strong> &mdash; compare before/after performance.
  </>,
  <>
    <strong>Govern</strong> &mdash; feed insights into content and CMS updates.
  </>,
];

const kpiHeaders = ["KPI", "Why it matters"];
const kpiRows: ReactNode[][] = [
  [<strong key="t">Directory entry rate</strong>, "Shows whether users can find the directory"],
  [<strong key="t">Search success rate</strong>, "Reveals search quality"],
  [<strong key="t">Zero-result rate</strong>, "Reveals taxonomy / content gaps"],
  [<strong key="t">Filter engagement rate</strong>, "Shows usefulness of facets"],
  [<strong key="t">Card click-through rate</strong>, "Measures information scent"],
  [<strong key="t">Program-page engagement rate</strong>, "Measures page usefulness"],
  [<strong key="t">CTA conversion rate</strong>, "Core business health metric"],
  [<strong key="t">Mobile abandonment rate</strong>, "Reveals mobile UX problems"],
  [<strong key="t">Related-program click rate</strong>, "Measures exploration support"],
];

export function Slide34() {
  return (
    <section data-screen-label="34 Analytics Loop" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Analytics &amp; Optimization Loop
        </h2>

        <div className="flex flex-1 items-stretch gap-10">
          {/* LEFT — Loop steps */}
          <div className="flex min-w-0 flex-col" style={{ flex: 1 }}>
            <h3 className="mb-3 text-xl font-bold text-ink">7-step optimization cycle</h3>
            <NumList items={loopSteps} className="text-[15px]" />

            <Card variant="yellow" className="mt-4 p-4">
              <p className="text-[14px] font-light leading-relaxed text-ink">
                This loop is continuous. Each pass through the cycle should produce at least one
                measurable improvement and one governance update.
              </p>
            </Card>
          </div>

          {/* RIGHT — KPI table */}
          <div className="min-w-0" style={{ flex: 1.2 }}>
            <h3 className="mb-3 text-xl font-bold text-ink">Required KPIs</h3>
            <DataTable headers={kpiHeaders} rows={kpiRows} dense />
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="34"
      />
    </section>
  );
}
