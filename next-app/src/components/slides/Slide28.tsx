import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { DataTable } from "@/components/ui";
import { Tag } from "@/components/ui";
import { Insight } from "@/components/ui";
import type { ReactNode } from "react";

const headers = ["Intent type", "Student mindset", "Required support"];

const rows: ReactNode[][] = [
  [
    <Tag key="t" variant="navy" className="px-2 py-0.5 text-[11px]">Known program</Tag>,
    "\u201CI know the major I want.\u201D",
    "Keyword search, A\u2013Z index, exact-match results",
  ],
  [
    <Tag key="t" variant="teal" className="px-2 py-0.5 text-[11px]">Career outcome</Tag>,
    "\u201CI want to become X.\u201D",
    "Career-to-program mapping, outcomes teaser, synonym index",
  ],
  [
    <Tag key="t" variant="teal" className="px-2 py-0.5 text-[11px]">Subject interest</Tag>,
    "\u201CI like biology / business / art.\u201D",
    "Interest areas, category browsing, related programs",
  ],
  [
    <Tag key="t" variant="yellow" className="px-2 py-0.5 text-[11px]">Format constraint</Tag>,
    "\u201CI need online / evening / part-time.\u201D",
    "Format, location, modality, start-term filters",
  ],
  [
    <Tag key="t" variant="yellow" className="px-2 py-0.5 text-[11px]">Credential level</Tag>,
    "\u201CI need undergrad / grad / certificate.\u201D",
    "Academic level and credential filters",
  ],
  [
    <Tag key="t" variant="orange" className="px-2 py-0.5 text-[11px]">Exploration</Tag>,
    "\u201CI\u2019m not sure yet.\u201D",
    "Intent picker, guided browsing, suggested programs",
  ],
  [
    <Tag key="t" variant="orange" className="px-2 py-0.5 text-[11px]">Comparison</Tag>,
    "\u201CWhich option is better for me?\u201D",
    "Rich cards, compare / save, consistent facts",
  ],
  [
    <Tag key="t" variant="navy" className="px-2 py-0.5 text-[11px]">Action-ready</Tag>,
    "\u201CI\u2019m ready to apply or request info.\u201D",
    "Program-specific CTAs, routed forms, visit / advisor options",
  ],
];

export function Slide28() {
  return (
    <section data-screen-label="16 Student Intent Model" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>01 &middot; Current State</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Student Intent Model
        </h2>
        <p className="mt-2 mb-4 max-w-[1400px] text-lg font-light leading-relaxed text-ink-soft">
          Not every student arrives knowing the program name. The directory must support
          eight distinct intent types &mdash; each requiring different features and content.
        </p>

        <DataTable headers={headers} rows={rows} />

        <Insight className="mt-5 text-lg">
          Every feature in this SWS maps to one or more intent types.
          If a feature doesn&rsquo;t support a real student intent, question whether it
          belongs in the directory.
        </Insight>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="01 &middot; Current State"
        pageNum="16"
      />
    </section>
  );
}
