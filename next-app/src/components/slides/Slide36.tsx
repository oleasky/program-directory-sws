import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";

const phases = [
  {
    num: "01",
    title: "Validate & Baseline",
    tag: "Discovery",
    tagVariant: "teal" as const,
    items: [
      "Confirm directory entry points",
      "Review analytics availability",
      "Audit program inventory and duplicate URLs",
      "Review CMS constraints",
      "Run accessibility spot check",
    ],
  },
  {
    num: "02",
    title: "Stabilize the Foundation",
    tag: "Data",
    tagVariant: "navy" as const,
    items: [
      "Define canonical program record",
      "Define program IDs and URL policy",
      "Clean program naming and taxonomy",
      "Define required fields and status rules",
      "Add content owner and review date fields",
    ],
  },
  {
    num: "03",
    title: "Improve the Directory",
    tag: "UX",
    tagVariant: "yellow" as const,
    items: [
      "Add scoped search + synonym support",
      "Add combinable filters + result count",
      "Enhance program cards",
      "Improve no-result recovery",
      "Preserve filter state in URLs",
    ],
  },
  {
    num: "04",
    title: "Improve Program Pages",
    tag: "Content",
    tagVariant: "orange" as const,
    items: [
      "Add consistent snapshot module",
      "Add program-specific CTAs",
      "Add outcomes and career content",
      "Add related programs",
      "Improve breadcrumbs and back-to-results",
    ],
  },
  {
    num: "05",
    title: "Instrument & Optimize",
    tag: "Analytics",
    tagVariant: "teal" as const,
    items: [
      "Add GA4/GTM events + parameters",
      "Create directory dashboard",
      "Monitor search terms and zero-results",
      "Monitor RFI / apply / visit conversion",
      "Feed insights into content updates",
    ],
  },
  {
    num: "06",
    title: "Govern & Maintain",
    tag: "Ops",
    tagVariant: "navy" as const,
    items: [
      "Assign content owners",
      "Establish review cadence",
      "Build stale-content dashboard",
      "Create redirect workflow",
      "Re-audit accessibility after template changes",
    ],
  },
];

export function Slide36() {
  return (
    <section data-screen-label="37 Implementation Sequencing" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Implementation Sequencing &mdash; six phases
        </h2>
        <p className="mt-2 mb-4 max-w-[1400px] text-lg font-light leading-relaxed text-ink-soft">
          A recommended sequence for implementation steps has a clear start.
          Each phase builds on the previous one.
        </p>

        <div className="grid flex-1 grid-cols-3 gap-5">
          {phases.map((p) => (
            <Card key={p.num} className="p-5">
              <div className="flex items-center gap-3">
                <span className="text-[36px] font-extrabold leading-none text-navy">
                  {p.num}
                </span>
                <div>
                  <Tag variant={p.tagVariant} className="px-2 py-0.5 text-[10px]">
                    {p.tag}
                  </Tag>
                  <h4 className="mt-0.5 text-[17px] font-bold leading-snug text-ink">
                    {p.title}
                  </h4>
                </div>
              </div>
              <CheckList items={p.items} variant="teal" className="mt-3 text-[14px]" />
            </Card>
          ))}
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="37"
      />
    </section>
  );
}
