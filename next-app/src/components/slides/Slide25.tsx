import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { DataTable } from "@/components/ui";
import { Insight } from "@/components/ui";
import type { ReactNode } from "react";

const headers = ["Improvement", "User impact", "Institutional impact", "Measurement"];

const rows: ReactNode[][] = [
  [
    <strong key="t">Scoped program search</strong>,
    "Students find relevant programs faster",
    "Fewer lost high-intent users",
    "Search success rate, zero-result rate",
  ],
  [
    <strong key="t">Combinable filters</strong>,
    "Students narrow options without losing context",
    "Better exploratory engagement",
    "Filter use, result engagement",
  ],
  [
    <strong key="t">Richer program cards</strong>,
    "Students compare without unnecessary clicks",
    "More qualified program-page visits",
    "Card CTR, program-page engagement",
  ],
  [
    <strong key="t">Program-specific CTAs</strong>,
    "Students take the next step from the right context",
    "Higher RFI / apply / visit conversion",
    "CTA click rate, RFI completion",
  ],
  [
    <strong key="t">Canonical records</strong>,
    "Content remains consistent across surfaces",
    "Lower governance burden",
    "Stale content rate",
  ],
  [
    <strong key="t">Structured data</strong>,
    "Machines better interpret program facts",
    "Stronger search and answer-engine readiness",
    "Schema validation, indexed program count",
  ],
  [
    <strong key="t">Accessibility baseline</strong>,
    "More students can use the experience",
    "Reduced compliance risk",
    "WCAG QA pass rate",
  ],
];

export function Slide25() {
  return (
    <section data-screen-label="07 Business Impact" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>Introduction</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Business Impact &mdash; why program directory optimization matters
        </h2>
        <p className="mt-3 mb-4 max-w-[1400px] text-lg font-light leading-relaxed text-ink-soft">
          Program directory optimization supports enrollment strategy by improving how prospective
          students move from academic curiosity to program-level action. The goal is not only to
          make the directory easier to use; it is to make program discovery measurable, governable,
          accessible, and easier to improve over time.
        </p>

        <DataTable headers={headers} rows={rows} />

        <Insight className="mt-5 text-lg">
          Each row connects a <strong>specific improvement</strong> to a user outcome, an
          institutional outcome, and a measurable signal. Prioritize rows where current performance
          is weakest.
        </Insight>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="Introduction"
        pageNum="07"
      />
    </section>
  );
}
