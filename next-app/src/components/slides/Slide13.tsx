import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Wire } from "@/components/ui";
import { WireBlock } from "@/components/ui";

const iaItems = [
  {
    num: "01",
    text: "Global nav gets a persistent “Programs” slot — the directory is never more than one click away.",
  },
  {
    num: "02",
    text: "Intent picker surfaces student goals (“I want to…”) before any program list, reducing cognitive load.",
  },
  {
    num: "03",
    text: "Facet rail lives beside results, not above. Filters are always visible, always combinable, always resettable.",
  },
  {
    num: "04",
    text: "Program cards carry at-a-glance metadata (degree, modality, length, start) so users compare without clicking.",
  },
  {
    num: "05",
    text: "“Didn’t find it?” fallback CTA catches users who filter to zero results — routes to advisor chat or contact form.",
  },
  {
    num: "06",
    text: "Footer A–Z index is the canonical alphabetical list — duplicate pages removed, one URL per program.",
  },
];

export function Slide13() {
  return (
    <section data-screen-label="13 Future state graybox" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Proposed directory IA &mdash; graybox
        </h2>
        <AccentLine />

        <div className="flex min-h-0 flex-1 items-stretch gap-10 overflow-hidden">
          {/* LEFT: Wireframe */}
          <div className="flex" style={{ flex: 1.2 }}>
            <Wire className="flex w-full flex-col gap-1.5">
              {/* Global nav */}
              <WireBlock variant="brand" className="h-[52px]">
                Global nav &middot; search (scoped)
              </WireBlock>

              {/* Intent + Hero row */}
              <div className="flex gap-1.5">
                <WireBlock variant="accent" className="h-24 flex-2 text-sm">
                  Intent picker: &ldquo;I want to&hellip;&rdquo;
                </WireBlock>
                <WireBlock variant="dark" className="h-24 flex-1">
                  Hero &middot; campus imagery
                </WireBlock>
              </div>

              {/* Facet rail + Results grid */}
              <div className="flex flex-1 gap-1.5">
                {/* Facet rail */}
                <Wire className="gap-1" style={{ flex: 0.9, backgroundColor: "#c7c8ca" }}>
                  <WireBlock variant="light" className="h-8">
                    Degree level
                  </WireBlock>
                  <WireBlock variant="light" className="h-8">
                    Format
                  </WireBlock>
                  <WireBlock variant="light" className="h-8">
                    Interest area
                  </WireBlock>
                  <WireBlock variant="light" className="h-8">
                    Start term
                  </WireBlock>
                  <WireBlock variant="light" className="h-8">
                    Location
                  </WireBlock>
                </Wire>

                {/* Results grid */}
                <Wire className="gap-1" style={{ flex: 2.1, backgroundColor: "#c7c8ca" }}>
                  <div className="flex gap-1">
                    <WireBlock className="h-7 flex-1 text-[10px]">
                      Sort &middot; view toggle
                    </WireBlock>
                    <WireBlock variant="accent" className="h-7 flex-1 text-[10px]">
                      Active filters &middot; clear all
                    </WireBlock>
                  </div>
                  <div className="grid flex-1 grid-cols-3 gap-1">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <WireBlock key={i} variant="light" className="flex items-center justify-center text-[10px]">
                        Program card
                      </WireBlock>
                    ))}
                  </div>
                  <WireBlock variant="light" className="h-6 text-[10px]">
                    Pagination &middot; load more
                  </WireBlock>
                </Wire>
              </div>

              {/* Didn't find it */}
              <WireBlock variant="accent" className="h-[68px] text-sm">
                Didn&rsquo;t find it? &middot; Talk to advisor&hellip;
              </WireBlock>

              {/* Footer */}
              <WireBlock variant="dark" className="h-11">
                Footer &middot; A&ndash;Z index (canonical)
              </WireBlock>
            </Wire>
          </div>

          {/* RIGHT: Reading the IA */}
          <div className="flex flex-col" style={{ flex: 0.9 }}>
            <h3 className="text-[28px] font-bold text-ink">Reading the IA</h3>
            <AccentLine variant="teal" className="mt-4 mb-6" />

            <div className="flex flex-col gap-5">
              {iaItems.map((item) => (
                <div key={item.num} className="grid grid-cols-[32px_1fr] gap-3">
                  <span className="text-[24px] font-extrabold leading-snug text-navy">
                    {item.num}
                  </span>
                  <p className="text-[17px] leading-relaxed text-ink">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="02 &middot; Future State"
        pageNum="13"
      />
    </section>
  );
}
