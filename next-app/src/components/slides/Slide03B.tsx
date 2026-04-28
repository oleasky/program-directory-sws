import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";

const columns = [
  {
    stage: "Arrive with a goal",
    question: "\u201CWhere do I find programs?\u201D",
    failure: "Directory is buried in navigation",
    support: "Persistent Programs nav item, clear academics entry point",
    event: "directory_entry",
    signal: "More traffic reaches directory from key pages",
  },
  {
    stage: "Search / browse",
    question: "\u201CDo you have what I\u2019m looking for?\u201D",
    failure: "Search is site-wide or keyword-only",
    support: "Scoped program search, autocomplete, synonym map",
    event: "directory_search",
    signal: "Lower zero-result rate",
  },
  {
    stage: "Narrow / filter",
    question: "\u201CWhich options fit me?\u201D",
    failure: "Filters are links, not combinable facets",
    support: "Degree, format, location, interest, start term filters",
    event: "filter_apply",
    signal: "Higher filter engagement",
  },
  {
    stage: "Scan / compare",
    question: "\u201CWhich one should I click?\u201D",
    failure: "Cards show only program names",
    support: "Card metadata, outcomes teaser, modality, length",
    event: "program_card_click",
    signal: "Higher qualified program-page visits",
  },
  {
    stage: "Validate fit",
    question: "\u201CIs this the right program for me?\u201D",
    failure: "Program pages lack decision content",
    support: "Snapshot, curriculum, outcomes, cost, admissions, related programs",
    event: "program_view",
    signal: "Higher CTA engagement",
  },
  {
    stage: "Act",
    question: "\u201CWhat do I do next?\u201D",
    failure: "Generic CTA or dead-end flow",
    support: "Program-specific RFI, apply, visit, advisor links",
    event: "rfi_start",
    signal: "Higher conversion rate",
  },
];

const rowLabels = [
  { key: "question" as const, label: "Student question", color: "text-navy", bg: "" },
  { key: "failure" as const, label: "Common failure", color: "text-bad", bg: "bg-[#fbe6e6]" },
  { key: "support" as const, label: "Required support", color: "text-blue", bg: "bg-teal-bg-2" },
  { key: "event" as const, label: "Measurement event", color: "text-ink", bg: "" },
  { key: "signal" as const, label: "Success signal", color: "text-good", bg: "bg-[#e6f3ec]" },
];

export function Slide03B() {
  return (
    <section data-screen-label="03B Journey measurement" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>Introduction</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Journey measurement layer
        </h2>
        <p className="mt-2 mb-4 max-w-[1400px] text-lg font-light leading-relaxed text-ink-soft">
          For each journey stage, map the student question, the common failure, the required support,
          the measurement event, and the success signal.
        </p>

        <div className="flex-1 overflow-hidden">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                <th className="w-[130px] border-b-2 border-navy bg-teal-bg px-2 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-ink">
                  Layer
                </th>
                {columns.map((col) => (
                  <th
                    key={col.stage}
                    className="border-b-2 border-navy bg-teal-bg px-2 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-ink"
                  >
                    {col.stage}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowLabels.map((row) => (
                <tr key={row.key}>
                  <td className={`border-b border-line px-2 py-2 text-[12px] font-bold uppercase tracking-wider ${row.color}`}>
                    {row.label}
                  </td>
                  {columns.map((col) => (
                    <td
                      key={col.stage}
                      className={`border-b border-line px-2 py-2 align-top font-light leading-snug ${row.bg}`}
                    >
                      {row.key === "event" ? (
                        <code className="rounded bg-line px-1 py-0.5 text-[12px] font-medium">
                          {col[row.key]}
                        </code>
                      ) : (
                        col[row.key]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="Introduction"
        pageNum="04"
      />
    </section>
  );
}
