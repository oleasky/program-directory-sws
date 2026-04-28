import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { NumList } from "@/components/ui";
import { DataTable } from "@/components/ui";
import { Tag } from "@/components/ui";
import type { ReactNode } from "react";

const methods: ReactNode[] = [
  "UX review (desktop + mobile)",
  "Accessibility spot check (WCAG 2.2 AA)",
  "Search and filtering review",
  "Content inventory and program page template review",
  "Structured data and canonical URL review",
  "Analytics instrumentation review",
  "CMS feasibility review",
  "Governance and ownership review",
];

const evidenceHeaders = ["Evidence type", "Meaning", "Example usage"];
const evidenceRows: ReactNode[][] = [
  [
    <Tag key="t" variant="navy" className="px-2 py-0.5 text-[11px]">Observed</Tag>,
    "Verified directly on the client site during audit",
    "Directory search returns general site pages instead of program records.",
  ],
  [
    <Tag key="t" variant="navy" className="px-2 py-0.5 text-[11px]">Measured</Tag>,
    "Supported by analytics, CRM, search logs, or test data",
    "Mobile users have a higher bounce rate than desktop users.",
  ],
  [
    <Tag key="t" variant="teal" className="px-2 py-0.5 text-[11px]">Benchmarked</Tag>,
    "Based on proprietary or external benchmark data",
    "Program pages convert at X rate compared with other content types.",
  ],
  [
    <Tag key="t" variant="teal" className="px-2 py-0.5 text-[11px]">Modeled</Tag>,
    "Estimated based on a scoring or forecasting model",
    "Improving lowest maturity areas would raise the score from 1.5 to 2.1.",
  ],
  [
    <Tag key="t" variant="yellow" className="px-2 py-0.5 text-[11px]">Directional</Tag>,
    "Best-practice guidance to validate during discovery",
    "Students often search by career outcome rather than official program name.",
  ],
  [
    <Tag key="t" variant="orange" className="px-2 py-0.5 text-[11px]">Illustrative</Tag>,
    "Hypothetical example showing how the framework works",
    "Westlake State improved RFI submissions by 31%.",
  ],
];

export function Slide23() {
  return (
    <section data-screen-label="05 Methodology" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>Introduction</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          How we evaluated the program directory
        </h2>
        <AccentLine />

        <div className="flex flex-1 items-stretch gap-12">
          {/* LEFT — Methods */}
          <div className="flex min-w-0 flex-col" style={{ flex: 1 }}>
            <p className="mb-4 text-lg font-light leading-relaxed text-ink">
              This SWS evaluates the program directory as a connected ecosystem:
              entry points, search, filtering, program cards, program pages,
              conversion paths, structured data, accessibility, analytics, CMS
              implementation, and governance.
            </p>
            <NumList items={methods} className="text-[16px]" />
          </div>

          {/* RIGHT — Evidence label table */}
          <div className="min-w-0" style={{ flex: 1.2 }}>
            <h3 className="mb-3 text-xl font-bold text-ink">Evidence labels</h3>
            <p className="mb-4 text-sm font-light text-ink-soft">
              Findings are labeled to separate verified issues from strategic
              recommendations. Every quantitative claim in this document carries
              one of these tags.
            </p>
            <DataTable
              headers={evidenceHeaders}
              rows={evidenceRows}
              dense
            />
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="Introduction"
        pageNum="05"
      />
    </section>
  );
}
