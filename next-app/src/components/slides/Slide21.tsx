import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";
import { Insight } from "@/components/ui";

const discoveryItems = [
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    directory_search
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    filter_apply
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    filter_clear_all
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    zero_results_shown
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    sort_change
  </code>,
  <>
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      compare_add
    </code>{" "}
    /{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      compare_view
    </code>
  </>,
];

const engagementItems = [
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    program_view
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    snapshot_engage
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    curriculum_expand
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    related_program_click
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    scroll_depth
  </code>,
];

const funnelItems = [
  <>
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      rfi_start
    </code>{" "}
    /{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      rfi_complete
    </code>
  </>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    apply_click
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    visit_schedule
  </code>,
  <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
    advisor_chat_open
  </code>,
  <>
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      email_program
    </code>{" "}
    /{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      share_program
    </code>
  </>,
];

export function Slide21() {
  return (
    <section
      data-screen-label="33 Measurement"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Measurement &mdash; what to instrument
        </h2>
        <p className="mt-3 text-xl font-light leading-relaxed text-ink-soft">
          A consistent event taxonomy across the directory and program pages
          lets you measure the full prospect journey from first filter click to
          RFI submission.
        </p>

        <div className="mt-6 grid flex-1 grid-cols-3 gap-6">
          {/* Card 1 — Discovery */}
          <Card>
            <Tag variant="teal">Discovery</Tag>
            <h4 className="mt-3 text-[22px] font-bold text-ink">
              Directory events
            </h4>
            <CheckList items={discoveryItems} variant="teal" className="mt-4" />
          </Card>

          {/* Card 2 — Engagement */}
          <Card>
            <Tag variant="teal">Engagement</Tag>
            <h4 className="mt-3 text-[22px] font-bold text-ink">
              Program page events
            </h4>
            <CheckList
              items={engagementItems}
              variant="teal"
              className="mt-4"
            />
          </Card>

          {/* Card 3 — Conversion */}
          <Card>
            <Tag variant="yellow">Conversion</Tag>
            <h4 className="mt-3 text-[22px] font-bold text-ink">
              Funnel events
            </h4>
            <CheckList items={funnelItems} variant="yellow" className="mt-4" />
          </Card>
        </div>

        <div className="mt-4 flex items-stretch gap-6">
          <Card variant="navy" className="flex-1 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-yellow">
              KPI spotlight
            </span>
            <p className="mt-2 text-[18px] font-light leading-relaxed text-paper">
              <strong className="font-bold text-yellow">CTA conversion rate</strong> &mdash;
              percentage of{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[14px] font-medium text-paper">
                program_view
              </code>{" "}
              events that reach an RFI, apply, or visit CTA click. This is the health metric
              for the entire directory experience.
            </p>
          </Card>

          <Card variant="teal" className="flex-1 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-navy">
              Optimization loop
            </span>
            <p className="mt-2 text-[16px] font-light leading-relaxed text-ink">
              Events are the foundation, but measurement only matters when connected to an
              optimization cycle: baseline &rarr; instrument &rarr; monitor &rarr; diagnose &rarr;
              improve &rarr; validate &rarr; govern. See the Analytics &amp; Optimization Loop
              slide for the full framework.
            </p>
          </Card>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="33"
      />
    </section>
  );
}
