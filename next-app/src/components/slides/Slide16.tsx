import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { Tag } from "@/components/ui";
import { Insight } from "@/components/ui";


const stats = [
  { variant: "teal" as const, value: "+48%", label: "Program-page sessions from directory" },
  { variant: "yellow" as const, value: "+31%", label: "RFI submissions from program pages" },
  { variant: "sand" as const, value: "−62%", label: "Directory bounce rate on mobile" },
  { variant: "violet" as const, value: "3.1×", label: "program-related search impressions (Google Search Console)" },
];

export function Slide16() {
  return (
    <section data-screen-label="24 Case study" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Case study &mdash; Westlake State (fake)
        </h2>

        <div className="flex flex-1 items-stretch gap-12">
          {/* LEFT */}
          <div className="flex flex-col" style={{ flex: 1.1 }}>
            <p className="text-2xl font-light leading-relaxed text-ink">
              A regional comprehensive with ~12k students and a Drupal 10 CMS.
              Rebuilt their directory in 14 weeks using the principles in this document.
            </p>
            <p className="mt-2 text-base italic text-ink-soft">
              Illustrative case study based on common implementation patterns.
              Actual results depend on traffic, implementation quality, analytics setup, and institutional context.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-5">
              {stats.map((s) => (
                <Card key={s.value} variant={s.variant}>
                  <div className="text-[48px] font-bold leading-none tracking-tight tabular-nums text-navy">
                    {s.value}
                  </div>
                  <div className="mt-2 text-base font-medium leading-snug text-ink">
                    {s.label}
                  </div>
                </Card>
              ))}
            </div>

            <Insight className="mt-4 text-xl">
              <strong>What moved the needle:</strong> the intent picker at the top of the directory
              and consolidating three parallel program indices into one canonical source.
            </Insight>
          </div>

          {/* RIGHT: Before / After */}
          <div className="flex gap-6" style={{ flex: 0.9 }}>
            {/* Before */}
            <div className="flex min-w-0 flex-1 flex-col">
              <Tag className="mb-3 self-start">Before</Tag>
              <div className="flex-1 overflow-hidden rounded-lg border border-line">
                <img
                  src="/images/westlake-state-program-directory-before.png"
                  alt="Westlake State program directory before redesign"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-2 text-sm font-light leading-relaxed text-ink-soft">
                180 programs &middot; A&ndash;Z only &middot; single search box &middot; no
                filters &middot; ~38% bounce.
              </p>
            </div>

            {/* After */}
            <div className="flex min-w-0 flex-1 flex-col">
              <Tag variant="yellow" className="mb-3 self-start">After</Tag>
              <div className="flex-1 overflow-hidden rounded-lg border border-line">
                <img
                  src="/images/westlake-state-program-directory-after.png"
                  alt="Westlake State program directory after redesign"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-2 text-sm font-light leading-relaxed text-ink-soft">
                Same 180 programs &middot; intent picker &middot; combinable facets &middot;
                compare tray &middot; ~14% bounce.
              </p>
            </div>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="02 &middot; Future State"
        pageNum="24"
      />
    </section>
  );
}
