import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { Tag } from "@/components/ui";
import { Insight } from "@/components/ui";
import { Placeholder } from "@/components/ui";

const stats = [
  { variant: "teal" as const, value: "+48%", label: "Program-page sessions from directory" },
  { variant: "yellow" as const, value: "+31%", label: "RFI submissions from program pages" },
  { variant: "sand" as const, value: "−62%", label: "Directory bounce rate on mobile" },
  { variant: "violet" as const, value: "3.1×", label: 'Google "Program Finder" impressions' },
];

export function Slide16() {
  return (
    <section data-screen-label="16 Case study" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Case study &mdash; Westlake State
        </h2>

        <div className="flex flex-1 items-stretch gap-12">
          {/* LEFT */}
          <div className="flex flex-col" style={{ flex: 1.1 }}>
            <p className="text-2xl font-light leading-relaxed text-ink">
              A regional comprehensive with ~12k students and a Drupal 10 CMS.
              Rebuilt their directory in 14 weeks using the principles in this document.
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
              <Placeholder height="420px" className="flex-1 border border-line text-xs">
                Screenshot &middot; Before directory
              </Placeholder>
              <p className="mt-2 text-sm font-light leading-relaxed text-ink-soft">
                180 programs &middot; A&ndash;Z only &middot; single search box &middot; no
                filters &middot; ~38% bounce.
              </p>
            </div>

            {/* After */}
            <div className="flex min-w-0 flex-1 flex-col">
              <Tag variant="yellow" className="mb-3 self-start">After</Tag>
              <Placeholder
                height="420px"
                className="flex-1 border border-line text-xs"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg,#fef7d6 0 12px,#fffbe6 12px 24px)",
                }}
              >
                Screenshot &middot; After directory
              </Placeholder>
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
        pageNum="16"
      />
    </section>
  );
}
