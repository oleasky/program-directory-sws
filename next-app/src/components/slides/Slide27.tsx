import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { Insight } from "@/components/ui";

const flowSteps = [
  { label: "Catalog / SIS", desc: "Academic program data" },
  { label: "Canonical Record", desc: "Single source of truth" },
  { label: "CMS Templates", desc: "Content + layout" },
  { label: "Directory Cards", desc: "Browse + filter" },
  { label: "Program Pages", desc: "Validate fit" },
  { label: "Schema", desc: "Machine-readable" },
  { label: "Sitemap", desc: "Crawlability" },
  { label: "CRM / Analytics", desc: "Measurement" },
];

const rootCauses = [
  {
    title: "Fragmented ownership",
    desc: "Program names, URLs, requirements, outcomes, CTAs, and status rules are managed in different places by different teams.",
  },
  {
    title: "No canonical record",
    desc: "Without a single source of truth, the same program may have different names, URLs, and facts across the directory, program page, schema, and CRM.",
  },
  {
    title: "Siloed systems",
    desc: "Academic data lives in the catalog/SIS, marketing copy in the CMS, admissions rules in CRM, tuition in a separate system, faculty in yet another.",
  },
  {
    title: "No governance cadence",
    desc: "Without review cycles and content owners, program data drifts within a single enrollment cycle.",
  },
];

export function Slide27() {
  return (
    <section data-screen-label="15 Why directories break" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>01 &middot; Current State</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Why program directories break
        </h2>

        {/* Flow diagram */}
        <div className="mt-4 flex items-center gap-1">
          {flowSteps.map((step, i) => (
            <div key={step.label} className="flex items-center">
              <div
                className={`flex flex-col items-center justify-center rounded-lg px-3 py-3 text-center ${
                  i === 1 ? "bg-navy text-paper" : "bg-line-2"
                }`}
                style={{ minWidth: 130, minHeight: 70 }}
              >
                <span className={`text-[13px] font-bold ${i === 1 ? "text-yellow" : "text-ink"}`}>
                  {step.label}
                </span>
                <span className={`mt-0.5 text-[11px] font-light ${i === 1 ? "text-paper/70" : "text-ink-soft"}`}>
                  {step.desc}
                </span>
              </div>
              {i < flowSteps.length - 1 && (
                <span className="mx-1 text-lg text-ink-soft">&rarr;</span>
              )}
            </div>
          ))}
        </div>

        {/* Root cause cards */}
        <div className="mt-6 grid flex-1 grid-cols-4 gap-5">
          {rootCauses.map((cause) => (
            <Card key={cause.title} variant="sand" className="p-5">
              <h4 className="text-[18px] font-bold text-ink">{cause.title}</h4>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-ink">
                {cause.desc}
              </p>
            </Card>
          ))}
        </div>

        <Insight className="mt-4 text-lg">
          Most program directory problems are not caused by a single weak page template.
          They come from <strong>fragmented ownership</strong>. The fix is a canonical
          program record with clear governance.
        </Insight>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="01 &middot; Current State"
        pageNum="15"
      />
    </section>
  );
}
