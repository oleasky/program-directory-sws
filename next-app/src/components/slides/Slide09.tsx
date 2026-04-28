import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";

interface ScoreRow {
  category: string;
  score: number;
  quickRead: string;
}

const rows: ScoreRow[] = [
  { category: "Entry-point clarity", score: 1, quickRead: "Directory is 3 clicks deep from admissions." },
  { category: "Search quality", score: 1, quickRead: "Site-wide only; no synonyms, no scope." },
  { category: "Filter usefulness", score: 1, quickRead: "Links, not combinable facets." },
  { category: "Result-card clarity", score: 2, quickRead: "Name + degree only; no at-a-glance facts." },
  { category: "Mobile usability", score: 2, quickRead: "Responsive but filter drawer is hidden." },
  { category: "No-result recovery", score: 0, quickRead: "Dead-end page; no suggestions or contact." },
  { category: "Program-page continuity", score: 2, quickRead: "Some snapshot facts, but inconsistent." },
  { category: "Content consistency", score: 2, quickRead: "Tone strong; taxonomy drift across pages." },
  { category: "Accessibility (WCAG 2.2 AA)", score: 1, quickRead: "Filter UI fails keyboard + screen reader." },
  { category: "SEO / indexability", score: 2, quickRead: "Clean URLs; no structured data." },
  { category: "Performance", score: 3, quickRead: "LCP < 3s on desktop; INP flagged on filter." },
  { category: "Analytics readiness", score: 1, quickRead: "Pageviews only; no directory events." },
  { category: "Governance readiness", score: 2, quickRead: "Ownership split; no review cadence." },
];

function scoreColor(score: number) {
  if (score <= 1) return { backgroundColor: "#fbe6e6", color: "var(--color-bad)" };
  if (score === 2) return { backgroundColor: "#fff1c2", color: "#8a6d00" };
  return { backgroundColor: "#d7f0d7", color: "#2a6b2a" };
}

export function Slide09() {
  return (
    <section
      data-screen-label="14 Maturity scorecard"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>01 &middot; Current State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Program directory maturity &ndash; EAB University scorecard
        </h2>
        <p className="mt-4 max-w-[1200px] text-[22px] font-light leading-relaxed text-ink">
          Each category is scored 0&ndash;4. The overall score is the mean,
          rounded to one decimal place. Zeros and ones represent the most
          immediate opportunities for improvement.
        </p>

        <div className="mt-6 flex flex-1 items-stretch gap-10">
          {/* LEFT: Scorecard table */}
          <div style={{ flex: 2 }}>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th
                    className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink"
                    style={{ width: "40%" }}
                  >
                    Category
                  </th>
                  <th
                    className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink"
                    style={{ width: "12%" }}
                  >
                    Score
                  </th>
                  <th className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink">
                    Quick read
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.category}
                    className={i % 2 === 1 ? "bg-[#fafbfb]" : undefined}
                  >
                    <td className="border-b border-line px-4 py-3 font-bold text-ink">
                      {row.category}
                    </td>
                    <td className="border-b border-line px-4 py-3">
                      <Tag style={scoreColor(row.score)}>
                        {row.score}
                      </Tag>
                    </td>
                    <td className="border-b border-line px-4 py-3 font-light text-ink">
                      {row.quickRead}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* RIGHT: Summary cards */}
          <div className="flex flex-1 flex-col gap-4">
            {/* Overall score */}
            <Card variant="navy" className="flex flex-col items-start">
              <span className="text-[14px] font-bold uppercase tracking-widest text-white/70">
                Overall
              </span>
              <span
                className="font-bold leading-none text-yellow"
                style={{ fontSize: 96 }}
              >
                1.5
              </span>
              <span className="text-[20px] font-light text-white/80">
                of 4 &mdash; Functional but inconsistent
              </span>
            </Card>

            {/* Scale */}
            <Card variant="teal">
              <span className="text-[14px] font-bold uppercase tracking-widest text-navy">
                Scale
              </span>
              <CheckList
                className="mt-3"
                variant="teal"
                items={[
                  <><strong>0</strong> &mdash; Not present</>,
                  <><strong>1</strong> &mdash; Present but ineffective</>,
                  <><strong>2</strong> &mdash; Functional, gaps remain</>,
                  <><strong>3</strong> &mdash; Solid, minor polish needed</>,
                  <><strong>4</strong> &mdash; Best-in-class</>,
                ]}
              />
            </Card>

            {/* Leverage note */}
            <Card variant="yellow">
              <span className="text-[14px] font-bold uppercase tracking-widest text-orange">
                Leverage
              </span>
              <p className="mt-3 text-[18px] font-light leading-relaxed text-ink">
                Categories scoring 0 or 1 represent the largest ROI opportunities.
                Improving these five areas alone would raise the overall score above 2.0
                and materially reduce bounce rates on program pages.
              </p>
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB · Site-Wide Strategy"
        sectionTag="01 · Current State"
        pageNum="14"
      />
    </section>
  );
}
