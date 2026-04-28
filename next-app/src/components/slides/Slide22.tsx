import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";

const raciRows = [
  {
    responsibility: "Experience & templates",
    values: ["A", "C", "C", "R", "C", "I"],
  },
  {
    responsibility: "Program content accuracy",
    values: ["C", "A", "I", "I", "–", "I"],
  },
  {
    responsibility: "Taxonomy & display names",
    values: ["A", "R", "C", "I", "–", "I"],
  },
  {
    responsibility: "CTAs & audience routing",
    values: ["C", "I", "A", "R", "–", "C"],
  },
  {
    responsibility: "CMS fields & integrations",
    values: ["C", "I", "I", "A", "C", "C"],
  },
  {
    responsibility: "Accessibility testing",
    values: ["C", "I", "I", "R", "A", "I"],
  },
  {
    responsibility: "Redirects & program status",
    values: ["R", "R", "I", "A", "I", "I"],
  },
  {
    responsibility: "Measurement & optimization",
    values: ["C", "I", "C", "R", "–", "A"],
  },
];

const headers = [
  "Responsibility",
  "Mktg / Web",
  "Academic dept.",
  "Admissions",
  "IT / CMS",
  "A11y owner",
  "Analytics",
];

export function Slide22() {
  return (
    <section
      data-screen-label="22 Governance RACI"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Governance &mdash; the directory decays without it
        </h2>
        <p className="mt-3 text-xl font-light leading-relaxed text-ink-soft">
          Without clear owners, program data drifts within a single enrollment
          cycle. This RACI assigns every surface an accountable stakeholder.
        </p>

        <div className="mt-6 flex flex-1 items-stretch gap-8">
          {/* LEFT — RACI table */}
          <div style={{ flex: 2 }} className="overflow-auto">
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr>
                  {headers.map((h) => (
                    <th
                      key={h}
                      className="border-b-2 border-line px-3 py-2.5 text-left text-[13px] font-bold uppercase tracking-wider text-ink-soft"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {raciRows.map((row) => (
                  <tr key={row.responsibility} className="border-b border-line">
                    <td className="px-3 py-2.5 font-medium text-ink">
                      {row.responsibility}
                    </td>
                    {row.values.map((v, i) => (
                      <td
                        key={i}
                        className={`px-3 py-2.5 text-center ${
                          v === "A" ? "font-bold text-bad" : "text-ink-soft"
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-[13px] font-light text-ink-soft">
              <strong className="font-bold text-bad">A</strong> Accountable
              &nbsp;&middot;&nbsp;{" "}
              <strong className="font-bold text-ink">R</strong> Responsible
              &nbsp;&middot;&nbsp;{" "}
              <strong className="font-bold text-ink">C</strong> Consulted
              &nbsp;&middot;&nbsp;{" "}
              <strong className="font-bold text-ink">I</strong> Informed
            </p>
          </div>

          {/* RIGHT — Lifecycle + cadence */}
          <div style={{ flex: 1 }} className="flex flex-col gap-3.5">
            <Card>
              <h4 className="text-[20px] font-bold text-ink">
                Content lifecycle loop
              </h4>
              <ol className="mt-3 flex list-none flex-col gap-2">
                {[
                  "Draft",
                  "Review",
                  "Publish",
                  "Monitor",
                  "Re-review",
                  "Retire",
                ].map((step, i) => (
                  <li key={step} className="flex items-center gap-3 text-lg font-light text-ink">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-paper">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </Card>

            <Card variant="teal">
              <p className="text-[13px] font-bold uppercase tracking-wider text-navy">
                Minimum viable cadence
              </p>
              <CheckList
                variant="teal"
                className="mt-3"
                items={[
                  <>
                    <strong>Weekly:</strong> broken-link & 404 scan
                  </>,
                  <>
                    <strong>Monthly:</strong> new / suspended program sync
                  </>,
                  <>
                    <strong>Quarterly:</strong> full content accuracy review
                  </>,
                  <>
                    <strong>Annually:</strong> taxonomy & IA health check
                  </>,
                ]}
              />
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="22"
      />
    </section>
  );
}
