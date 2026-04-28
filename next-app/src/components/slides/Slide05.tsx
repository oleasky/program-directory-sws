import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Chip } from "@/components/ui";
import { DataTable } from "@/components/ui";

const directoryRows: [string, "yes" | "no" | "part"][] = [
  ["Scoped search with predictive suggestions", "no"],
  ["Faceted filtering (degree, format, dept, start)", "part"],
  ["Visible result count & active-filter chips", "no"],
  ["Consistent program taxonomy & naming", "part"],
  ["Card-level at-a-glance metadata", "no"],
  ["Mobile-first layout & touch targets \u2265 44px", "part"],
  ["Empty-state / zero-results guidance", "no"],
  ["Sortable by relevance, A–Z, degree, length", "no"],
];

const programRows: [React.ReactNode, "yes" | "no" | "part"][] = [
  ["Program snapshot (length, credits, cost, modality)", "part"],
  ["Outcomes & career data", "no"],
  ["Curriculum / sample courses (linked)", "part"],
  ["Faculty block (linked to profiles)", "yes"],
  ["Admissions block (requirements, deadlines, CTA)", "part"],
  ["Related / adjacent programs", "no"],
  [
    <>
      Structured data (<code className="rounded bg-line px-1 py-0.5 text-[14px] font-mono">EducationalOccupationalProgram</code>)
    </>,
    "no",
  ],
  ["Canonical URL & single source of truth", "no"],
];

export function Slide05() {
  return (
    <section
      data-screen-label="05 Essential content checklist"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>01 &middot; Current State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Essential Content Checklist
        </h2>
        <p className="mt-4 max-w-[1200px] text-[22px] font-light leading-relaxed text-ink">
          Sixteen criteria a high-performing program directory must satisfy.
          Each item is rated against the current EAB University implementation.
        </p>

        <div className="mt-8 grid flex-1 grid-cols-2 gap-12">
          {/* Left table */}
          <DataTable
            headers={["Directory-level", "Status"]}
            headerStyles={[{ width: "75%" }, { width: "25%" }]}
            rows={directoryRows.map(([label, status]) => [
              <span key="l" className="font-medium">{label}</span>,
              <Chip key="c" variant={status}>
                {status}
              </Chip>,
            ])}
          />

          {/* Right table */}
          <DataTable
            headers={["Program-page level", "Status"]}
            headerStyles={[{ width: "75%" }, { width: "25%" }]}
            rows={programRows.map(([label, status]) => [
              <span key="l" className="font-medium">{label}</span>,
              <Chip key="c" variant={status}>
                {status}
              </Chip>,
            ])}
          />
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB · Site-Wide Strategy"
        sectionTag="01 · Current State"
        pageNum="05"
      />
    </section>
  );
}
