import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { DataTable } from "@/components/ui";
import { Insight } from "@/components/ui";
import type { ReactNode } from "react";

const headers = ["Test", "Method", "Expected result"];

const rows: ReactNode[][] = [
  [
    <strong key="t">Keyboard-only navigation</strong>,
    "Manual testing",
    "User can search, filter, open cards, clear filters, and submit RFI without mouse",
  ],
  [
    <strong key="t">Screen reader result count</strong>,
    "NVDA / VoiceOver",
    "Updated result count is announced after filtering",
  ],
  [
    <strong key="t">Mobile filter drawer</strong>,
    "Manual + assistive tech",
    "Focus is contained while open and restored on close",
  ],
  [
    <strong key="t">Target size</strong>,
    "DevTools measurement",
    "Interactive controls meet WCAG 2.2 AA minimum (24\u00D724 px); key touch controls meet 44\u00D744 px",
  ],
  [
    <strong key="t">Color contrast</strong>,
    "Automated + manual",
    "Text and UI components meet WCAG contrast requirements",
  ],
  [
    <strong key="t">Error handling</strong>,
    "Form testing",
    "Form errors are announced and associated with fields",
  ],
  [
    <strong key="t">Heading structure</strong>,
    "Automated scan",
    "Program pages have logical heading hierarchy; exactly one h1",
  ],
  [
    <strong key="t">Reduced motion</strong>,
    "prefers-reduced-motion",
    "Animations respect user motion preferences",
  ],
];

export function Slide33() {
  return (
    <section data-screen-label="32 Accessibility QA" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Accessibility QA Checklist
        </h2>
        <p className="mt-2 mb-4 max-w-[1400px] text-lg font-light leading-relaxed text-ink-soft">
          Convert the accessibility baseline into QA-ready acceptance criteria. Every item below
          should pass before launch.
        </p>

        <DataTable headers={headers} rows={rows} />

        <Insight className="mt-5 text-lg">
          Accessibility testing is not a one-time event. <strong>Re-audit after every
          template change</strong>, CMS migration, or major content update.
        </Insight>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="32"
      />
    </section>
  );
}
