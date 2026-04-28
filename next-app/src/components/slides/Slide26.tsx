import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { Tag } from "@/components/ui";

const packages = [
  {
    num: "01",
    color: "border-navy",
    numColor: "text-navy",
    title: "Program Directory UX Audit",
    desc: "Heuristic review of current directory against the Essential Content Checklist, annotated screenshots, maturity scorecard, and prioritized recommendations.",
    timeline: "3–4 weeks",
  },
  {
    num: "02",
    color: "border-blue",
    numColor: "text-blue",
    title: "Content & Metadata Workshop",
    desc: "Collaborative sessions to define program taxonomy, map CMS fields to schema.org, and establish content standards for every program page zone.",
    timeline: "2–3 weeks",
  },
  {
    num: "03",
    color: "border-yellow",
    numColor: "text-yellow",
    title: "CMS Implementation Blueprint",
    desc: "Detailed technical spec for content types, field validation, API contracts, template architecture, and migration scripts for your specific CMS.",
    timeline: "4–6 weeks",
  },
  {
    num: "04",
    color: "border-good",
    numColor: "text-good",
    title: "Accessibility & SEO Review",
    desc: "WCAG 2.2 AA audit of directory and program pages, structured data validation, Core Web Vitals analysis, and remediation playbook.",
    timeline: "3–5 weeks",
  },
  {
    num: "05",
    color: "border-[#5a3ea0]",
    numColor: "text-[#5a3ea0]",
    title: "Measurement & Optimization",
    desc: "GA4 event taxonomy implementation, conversion funnel dashboards, A/B test framework, and a 90-day optimization sprint calendar.",
    timeline: "2–4 weeks",
  },
];

export function Slide26() {
  return (
    <section
      data-screen-label="26 Consulting packages"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>04 &middot; Custom Scope</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Consulting ladder &mdash; five ways to engage
        </h2>
        <p className="mt-3 text-xl font-light leading-relaxed text-ink-soft">
          Each module stands alone or stacks into a full engagement. Start where
          the need is sharpest.
        </p>

        <div className="mt-6 flex flex-1 flex-col gap-3">
          {packages.map((pkg) => (
            <Card key={pkg.num} className={`border-l-[6px] ${pkg.color} p-[16px_24px]`}>
              <div
                className="grid items-center gap-5"
                style={{ gridTemplateColumns: "52px 1fr 1.8fr 140px" }}
              >
                <span className={`text-[36px] font-extrabold leading-none ${pkg.numColor}`}>
                  {pkg.num}
                </span>
                <h4 className="text-[20px] font-bold text-ink">{pkg.title}</h4>
                <p className="text-[15px] font-light leading-snug text-ink-soft">
                  {pkg.desc}
                </p>
                <Tag variant="teal">{pkg.timeline}</Tag>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-4 text-[15px] font-light text-ink-soft">
          Most partners bundle modules 01&ndash;03 into a single engagement and
          add 04&ndash;05 as follow-on sprints. Bundled pricing applies when
          three or more modules are contracted together.
        </p>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="04 &middot; Custom Scope"
        pageNum="26"
      />
    </section>
  );
}
