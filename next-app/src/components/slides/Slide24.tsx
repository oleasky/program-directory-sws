import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";

const workingItems = [
  "Program URLs are clean and readable.",
  "Editorial tone is consistent.",
  "Faculty content provides a human connection point.",
  "Desktop page loads are fast — LCP under 3 seconds.",
];

const limitingItems = [
  "Search is not scoped to programs.",
  "Filters behave like navigation links, not combinable facets.",
  "Program cards do not provide enough decision-making information.",
  "Program pages lack consistent outcomes, cost, and next-step content.",
  "Analytics are not detailed enough to diagnose the full journey.",
];

export function Slide24() {
  return (
    <section data-screen-label="06 Executive Diagnosis" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>Introduction</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Executive Diagnosis
        </h2>
        <AccentLine />

        <p className="mb-6 max-w-[1400px] text-xl font-light leading-relaxed text-ink">
          The current program directory is functional but under-leveraged. It allows students to
          find known programs, but it does not sufficiently support exploratory behavior, mobile
          comparison, program-level conversion, or machine readability. The directory behaves like
          an index rather than a decision-support system.
        </p>

        <div className="grid flex-1 grid-cols-3 gap-8">
          {/* What is working */}
          <Card variant="teal">
            <h3 className="text-lg font-bold text-navy">What is working</h3>
            <CheckList items={workingItems} variant="teal" className="mt-4 text-[16px]" />
          </Card>

          {/* What is limiting performance */}
          <Card variant="sand">
            <h3 className="text-lg font-bold text-ink">What is limiting performance</h3>
            <CheckList items={limitingItems} variant="yellow" className="mt-4 text-[16px]" />
          </Card>

          {/* Priority + strategic value */}
          <div className="flex flex-col gap-6">
            <Card variant="navy" className="flex-1">
              <span className="text-xs font-bold uppercase tracking-wider text-yellow">
                Highest-priority fix
              </span>
              <p className="mt-3 text-[20px] font-light leading-relaxed text-paper">
                Build a <strong className="font-bold">canonical program record</strong> that powers
                cards, pages, filters, schema, analytics, and CTAs from a single governed source.
              </p>
            </Card>

            <Card variant="yellow" className="flex-1">
              <span className="text-xs font-bold uppercase tracking-wider text-ink">
                Expected strategic value
              </span>
              <p className="mt-3 text-[18px] font-light leading-relaxed text-ink">
                A clearer, more measurable program-discovery experience that helps students find,
                compare, validate, and act on academic programs &mdash; with lower governance burden
                and stronger search/AI interpretability.
              </p>
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="Introduction"
        pageNum="06"
      />
    </section>
  );
}
