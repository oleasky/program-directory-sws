import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";

const phases = [
  {
    border: "border-navy",
    weeks: "Weeks 1–2",
    name: "Discovery",
    items: [
      "Stakeholder interviews & intake survey",
      "CMS & analytics access audit",
      "Current-state heuristic review",
      "Competitive landscape scan",
      "Findings memo with quick wins",
    ],
    deliverable: "Deliverable: Findings memo",
  },
  {
    border: "border-blue",
    weeks: "Weeks 3–5",
    name: "Strategy",
    items: [
      "Taxonomy & IA workshop",
      "Content model & field mapping",
      "Wireframes for directory & program page",
      "Schema.org & SEO strategy",
      "RACI & governance framework",
    ],
    deliverable: "Deliverable: This SWS, tailored",
  },
  {
    border: "border-yellow",
    weeks: "Weeks 6–11",
    name: "Build",
    items: [
      "CMS template development",
      "Content migration & QA",
      "Accessibility remediation",
      "Analytics instrumentation",
      "Staging environment review",
    ],
    deliverable: "Deliverable: Staged site",
  },
  {
    border: "border-good",
    weeks: "Weeks 12–14",
    name: "Launch & learn",
    items: [
      "Redirect mapping & deployment",
      "Smoke testing & cross-browser QA",
      "GA4 dashboard activation",
      "30-day post-launch monitoring",
      "Optimization backlog handoff",
    ],
    deliverable: "Deliverable: Live directory",
  },
];

export function Slide27() {
  return (
    <section
      data-screen-label="27 Engagement timeline"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>04 &middot; Custom Scope</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Recommended engagement &mdash; 14 weeks
        </h2>
        <p className="mt-3 text-xl font-light leading-relaxed text-ink-soft">
          Four phases from discovery to live directory. Each phase has a clear
          deliverable and exit criteria before the next begins.
        </p>

        <div className="mt-6 grid flex-1 grid-cols-4 gap-5">
          {phases.map((phase, i) => (
            <Card key={i} className={`flex flex-col border-t-[6px] ${phase.border}`}>
              <p className="text-[13px] font-bold uppercase tracking-wider text-ink-soft">
                {phase.weeks}
              </p>
              <h4 className="mt-1 text-[24px] font-bold text-ink">
                Phase {i} &mdash; {phase.name}
              </h4>
              <CheckList
                items={phase.items}
                variant="teal"
                className="mt-4 flex-1"
              />
              <Tag variant="teal" className="mt-4 self-start">
                {phase.deliverable}
              </Tag>
            </Card>
          ))}
        </div>

        <Card variant="yellow" className="mt-4">
          <div className="flex items-center gap-6">
            <Tag variant="navy">Out of scope</Tag>
            <p className="text-[18px] font-light leading-relaxed text-ink">
              Full visual rebrand, SIS vendor selection, new CRM implementation,
              multi-language translation, and ongoing content authoring after
              handoff. These can be scoped as separate engagements.
            </p>
          </div>
        </Card>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="04 &middot; Custom Scope"
        pageNum="27"
      />
    </section>
  );
}
