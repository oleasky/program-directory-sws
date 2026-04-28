import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";
import { AccentLine } from "@/components/ui";

const quadrants = [
  {
    tag: "Quick wins",
    tagVariant: "teal" as const,
    variant: "teal" as const,
    items: [
      "Result count display",
      "Active filter chips + clear all",
      "Better empty states",
      "Breadcrumbs on program pages",
      "Improved CTA labels",
    ],
    complexity: "Low",
  },
  {
    tag: "Strategic fixes",
    tagVariant: "navy" as const,
    variant: "default" as const,
    items: [
      "Canonical program record",
      "Taxonomy cleanup",
      "Program card content model",
      "Structured data graph",
      "Content model formalization",
    ],
    complexity: "Medium",
  },
  {
    tag: "Platform-dependent",
    tagVariant: "orange" as const,
    variant: "sand" as const,
    items: [
      "Scoped search + autocomplete",
      "Faceted filtering",
      "Compare / save functionality",
      "CRM-integrated RFIs",
    ],
    complexity: "Medium\u2013High",
  },
  {
    tag: "Governance fixes",
    tagVariant: "yellow" as const,
    variant: "yellow" as const,
    items: [
      "Review cadence + content owners",
      "Status workflow (draft \u2192 archived)",
      "Stale-content alerts",
      "Redirect rules for retired programs",
    ],
    complexity: "Medium",
  },
];

const scoringCriteria = [
  "User impact",
  "Enrollment impact",
  "Implementation effort",
  "Platform dependency",
  "Content dependency",
  "Accessibility risk",
  "Measurement readiness",
  "Governance complexity",
];

export function Slide26() {
  return (
    <section data-screen-label="08 Priority Matrix" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>Introduction</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Recommendation Priority Matrix
        </h2>
        <AccentLine />

        <div className="flex flex-1 items-stretch gap-8">
          {/* LEFT — 2×2 grid */}
          <div className="grid min-w-0 grid-cols-2 gap-5" style={{ flex: 2 }}>
            {quadrants.map((q) => (
              <Card key={q.tag} variant={q.variant} className="p-5">
                <div className="flex items-center justify-between">
                  <Tag variant={q.tagVariant} className="px-2 py-0.5 text-[11px]">
                    {q.tag}
                  </Tag>
                  <span className="text-xs font-light text-ink-soft">
                    Complexity: {q.complexity}
                  </span>
                </div>
                <CheckList items={q.items} variant="teal" className="mt-3 text-[15px]" />
              </Card>
            ))}
          </div>

          {/* RIGHT — Scoring summary */}
          <div className="flex min-w-0 flex-col gap-4" style={{ flex: 1 }}>
            <Card variant="navy" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-yellow">
                Scoring criteria
              </span>
              <p className="mt-2 text-sm font-light leading-relaxed text-paper/80">
                Each recommendation is scored 1&ndash;3 (Low / Moderate / High) against
                eight dimensions to determine priority.
              </p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {scoringCriteria.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-[14px] font-light text-paper">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-yellow" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                How to read this
              </span>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-ink">
                Start top-left (quick wins) and work clockwise. Platform-dependent
                fixes require CMS assessment first. Governance fixes protect the
                investment made in all other quadrants.
              </p>
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="Introduction"
        pageNum="08"
      />
    </section>
  );
}
