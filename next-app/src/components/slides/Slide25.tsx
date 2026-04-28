import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";

const quickWins = [
  "Add structured data to existing program pages",
  "Implement aria-live region for filter result counts",
  "Create canonical program URL redirects",
  "Add meta descriptions to all program pages",
  "Wire up GA4 event taxonomy on current directory",
];

const strategicBets = [
  "Full directory redesign with faceted filtering",
  "CMS content-type migration to structured schema",
  "Program page template rebuild with all content zones",
  "Comparison tool for side-by-side program evaluation",
  "Personalization layer based on audience segment",
];

const fillIns = [
  "Standardize credential abbreviations site-wide",
  "Add print stylesheet for program pages",
  "Create a glossary of academic terms",
  "Minor copy edits on existing descriptions",
];

const avoidNow = [
  "AI chatbot for program recommendation",
  "Full SIS real-time integration before content cleanup",
  "Custom CRM build when form platform already works",
  "Multi-language translation before English content is solid",
];

export function Slide25() {
  return (
    <section
      data-screen-label="25 Impact effort backlog"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>04 &middot; Custom Scope</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Prioritized backlog &mdash; impact &times; effort
        </h2>
        <p className="mt-3 text-xl font-light leading-relaxed text-ink-soft">
          Not every improvement needs a redesign. Plot tasks on two axes and
          start with the top-left quadrant.
        </p>

        <div className="relative mt-6 grid flex-1 grid-cols-2 grid-rows-2 gap-[18px]">
          {/* Axis labels */}
          <span
            className="absolute -left-10 top-1/2 -translate-y-1/2 -rotate-90 text-[13px] font-bold uppercase tracking-widest text-ink-soft"
          >
            Impact &rarr;
          </span>
          <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-[13px] font-bold uppercase tracking-widest text-ink-soft">
            Effort &rarr;
          </span>

          {/* Q1 — Quick Wins (top-left) */}
          <Card variant="teal" className="relative">
            <span className="absolute top-4 right-4 text-[12px] font-bold uppercase tracking-wider text-navy">
              Quick Wins
            </span>
            <h4 className="text-[18px] font-bold text-ink">
              High impact &middot; Low effort
            </h4>
            <ol className="mt-3 flex list-none flex-col gap-1.5">
              {quickWins.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[16px] font-light leading-snug text-ink"
                >
                  <span className="mt-0.5 shrink-0 text-[14px] font-bold tabular-nums text-navy">
                    {i + 1}.
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </Card>

          {/* Q2 — Strategic Bets (top-right) */}
          <Card variant="yellow" className="relative">
            <span className="absolute top-4 right-4 text-[12px] font-bold uppercase tracking-wider text-ink">
              Strategic Bets
            </span>
            <h4 className="text-[18px] font-bold text-ink">
              High impact &middot; High effort
            </h4>
            <ol className="mt-3 flex list-none flex-col gap-1.5">
              {strategicBets.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[16px] font-light leading-snug text-ink"
                >
                  <span className="mt-0.5 shrink-0 text-[14px] font-bold tabular-nums text-navy">
                    {i + 1}.
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </Card>

          {/* Q3 — Fill-ins (bottom-left) */}
          <Card className="relative bg-[#f5f6f8]">
            <span className="absolute top-4 right-4 text-[12px] font-bold uppercase tracking-wider text-ink-soft">
              Fill-ins
            </span>
            <h4 className="text-[18px] font-bold text-ink">
              Low impact &middot; Low effort
            </h4>
            <ol className="mt-3 flex list-none flex-col gap-1.5">
              {fillIns.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[16px] font-light leading-snug text-[#555]"
                >
                  <span className="mt-0.5 shrink-0 text-[14px] font-bold tabular-nums text-[#555]">
                    {i + 1}.
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </Card>

          {/* Q4 — Avoid Now (bottom-right) */}
          <Card className="relative bg-[#fbe6e6]">
            <span className="absolute top-4 right-4 text-[12px] font-bold uppercase tracking-wider text-bad">
              Avoid Now
            </span>
            <h4 className="text-[18px] font-bold text-ink">
              Low impact &middot; High effort
            </h4>
            <ol className="mt-3 flex list-none flex-col gap-1.5">
              {avoidNow.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[16px] font-light leading-snug text-[#555]"
                >
                  <span className="mt-0.5 shrink-0 text-[14px] font-bold tabular-nums text-[#555]">
                    {i + 1}.
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="04 &middot; Custom Scope"
        pageNum="25"
      />
    </section>
  );
}
