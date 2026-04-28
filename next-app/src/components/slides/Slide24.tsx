import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";

const evergreenItems = [
  "Information architecture patterns for program directories",
  "Filter taxonomy and faceted-search UX best practices",
  "Program page template with all essential content zones",
  "Schema.org structured data implementation guide",
  "WCAG 2.2 AA accessibility baseline checklist",
  "Analytics event taxonomy and measurement framework",
];

const customItems = [
  "CMS-specific field mapping and template build",
  "Migration of existing program content into new schema",
  "Custom filter taxonomy aligned to your academic catalog",
  "Visual design and brand-aligned component library",
  "Integration with your SIS, CRM, and form platform",
  "Redirect strategy for legacy program URLs",
  "Stakeholder workshops and governance stand-up",
  "Ongoing optimization sprints post-launch",
];

export function Slide24() {
  return (
    <section
      data-screen-label="24 Evergreen vs custom"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>04 &middot; Custom Scope</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Evergreen vs. partner-specific
        </h2>
        <p className="mt-3 text-xl font-light leading-relaxed text-ink-soft">
          Everything above is platform-agnostic and reusable. Below is the line
          between the playbook and the work only your team can do.
        </p>

        <div className="mt-6 grid flex-1 grid-cols-2 gap-10">
          {/* LEFT — Evergreen */}
          <Card variant="teal">
            <Tag variant="navy">Evergreen &mdash; covered above</Tag>
            <h3 className="mt-4 text-[28px] font-bold text-ink">
              Reusable playbook
            </h3>
            <CheckList items={evergreenItems} variant="teal" className="mt-4" />
          </Card>

          {/* RIGHT — Custom */}
          <Card variant="sand">
            <Tag variant="orange">
              Custom &mdash; scoped per engagement
            </Tag>
            <h3 className="mt-4 text-[28px] font-bold text-ink">
              What only you need
            </h3>
            <CheckList items={customItems} className="mt-4" />
          </Card>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="04 &middot; Custom Scope"
        pageNum="24"
      />
    </section>
  );
}
