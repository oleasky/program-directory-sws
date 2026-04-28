import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";

const stops = [
  { num: 1, label: "Arrive", sublabel: "with a goal" },
  { num: 2, label: "Search / Browse", sublabel: "explore" },
  { num: 3, label: "Narrow", sublabel: "apply filters" },
  { num: 4, label: "Scan results", sublabel: "compare" },
  { num: 5, label: "Open program", sublabel: "validate fit" },
  { num: 6, label: "Act", sublabel: "RFI · apply · visit" },
];

const frictions = [
  "Directory buried in nav; users land on homepage or academics landing, not the directory.",
  "Search has no synonym map and no autocomplete — typos and alternate names yield zero results.",
  "Filters use institutional labels (e.g., “College of Arts & Sciences”) instead of student-centered facets.",
  "Cards show name only — no degree type, no modality, no length — forcing click-to-learn.",
  "Program page doesn’t validate fit: no outcomes, no cost, no time-to-completion snapshot.",
  "CTAs route to generic admissions form instead of per-program RFI or visit scheduler.",
];

const opportunities = [
  "Persistent directory nav slot visible from every page in the site-wide header.",
  "Synonym index, autocomplete, and scoped search returning programs first.",
  "Student-centered facets: degree level, format, interest area, start date.",
  "Standardized card with at-a-glance metadata: degree, format, length, location.",
  "Snapshot module that mirrors card facts plus outcomes, cost, and next steps.",
  "Per-program RFI, visit, and advisor CTAs — each instrumented for analytics.",
];

export function Slide03() {
  return (
    <section
      data-screen-label="03 Journey disruption map"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>Introduction</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Small moments of friction compound into abandonment.
        </h2>
        <p className="mt-4 max-w-[1200px] text-[22px] font-light leading-relaxed text-ink">
          Six stages define the prospective-student journey through a program
          directory. At each stage, <span className="font-bold text-bad">red friction cards</span>{" "}
          show what currently goes wrong and{" "}
          <span className="font-bold text-blue">blue opportunity cards</span>{" "}
          show the strategic fix.
        </p>

        {/* Main content */}
        <div className="relative mt-6 flex flex-1 flex-col gap-6">
          {/* Journey line */}
          <div className="relative grid grid-cols-6 gap-4">
            {/* Horizontal connector line */}
            <div
              className="absolute h-1 bg-navy"
              style={{ top: 34, left: "5%", right: "5%" }}
            />

            {stops.map((stop) => (
              <div key={stop.num} className="relative z-[1] flex flex-col items-center text-center">
                <div
                  className={`flex h-[72px] w-[72px] items-center justify-center rounded-full text-[26px] font-bold ${
                    stop.num === 6
                      ? "bg-yellow text-navy"
                      : "bg-navy text-white"
                  }`}
                >
                  {stop.num}
                </div>
                <span className="mt-2 text-[19px] font-bold text-navy">
                  {stop.label}
                </span>
                <span className="text-[14px] text-[#555]">{stop.sublabel}</span>
              </div>
            ))}
          </div>

          {/* Friction row */}
          <div className="mt-2 grid grid-cols-6 gap-4">
            {frictions.map((text, i) => (
              <div
                key={i}
                className="rounded-r-md border-l-4 border-bad bg-[#fbe6e6] p-[10px_14px]"
              >
                <span className="text-[12px] font-bold uppercase tracking-widest text-bad">
                  Friction
                </span>
                <p className="mt-1 text-[14px] leading-snug">{text}</p>
              </div>
            ))}
          </div>

          {/* Opportunity row */}
          <div className="grid grid-cols-6 gap-4">
            {opportunities.map((text, i) => (
              <div
                key={i}
                className="rounded-r-md border-l-4 border-blue bg-teal-bg-2 p-[10px_14px]"
              >
                <span className="text-[12px] font-bold uppercase tracking-widest text-blue">
                  Opportunity
                </span>
                <p className="mt-1 text-[14px] leading-snug">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB · Site-Wide Strategy"
        sectionTag="Introduction"
        pageNum="03"
      />
    </section>
  );
}
