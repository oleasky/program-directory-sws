import { CoverBackground } from "@/components/ui";
import { SlideInner } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Eyebrow } from "@/components/ui";

export function Slide01() {
  return (
    <section data-screen-label="01 Cover" className="relative h-full w-full">
      <CoverBackground />

      <SlideInner className="justify-between">
        {/* Top */}
        <div>
          <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
            Site-Wide Strategy
          </span>
          <AccentLine className="mt-4" />
        </div>

        {/* Middle */}
        <div className="relative z-[1]">
          <Eyebrow>Program Directory</Eyebrow>
          <h1
            className="max-w-[1500px] font-bold leading-none text-ink"
            style={{ fontSize: 128 }}
          >
            Program Directory
            <br />
            Strategy
          </h1>
          <div className="mt-8 max-w-[1100px] text-[28px] font-light leading-relaxed text-ink">
            A full-spectrum audit of the current program directory experience,
            paired with a prioritized design and content strategy to increase
            discoverability, engagement, and conversion.
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-[1] flex items-end justify-between">
          <div>
            <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink-soft">
              Prepared for
            </span>
            <div
              className="font-bold text-navy"
              style={{ fontSize: 40 }}
            >
              EAB University
            </div>
          </div>
          <div className="text-right">
            <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink-soft">
              Presentation date
            </span>
            <div
              className="font-medium text-ink"
              style={{ fontSize: 24 }}
            >
              April 24, 2026
            </div>
          </div>
        </div>
      </SlideInner>
    </section>
  );
}
