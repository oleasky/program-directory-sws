import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { Wire } from "@/components/ui";
import { WireBlock } from "@/components/ui";

const rules = [
  {
    variant: "teal" as const,
    title: "One program, one record",
    body: "Every block above pulls from the same canonical record. Curriculum links to the course catalog by ID, not hand-maintained text.",
  },
  {
    variant: "yellow" as const,
    title: "Faculty ↔ courses ↔ program",
    body: "Faculty profiles list the courses they teach, which resolve back to the program(s) those courses belong to. No orphan profiles.",
  },
  {
    variant: "sand" as const,
    title: "Admissions stays in its home",
    body: "Requirements and deadlines are authored once in Admissions and embedded here. No duplicate content, no drift.",
  },
  {
    variant: "violet" as const,
    title: "Outcomes are decision support",
    body: "Career titles, median salary, top employers, grad-school placements. Source your accreditation data; don’t invent.",
  },
];

export function Slide14() {
  return (
    <section data-screen-label="21 Program page future" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Program page &mdash; content blocks
        </h2>

        <div className="flex flex-1 items-stretch gap-10">
          {/* LEFT: Wireframe */}
          <Wire className="flex-1 p-3.5">
            <WireBlock variant="brand" className="h-10">Global nav</WireBlock>
            <WireBlock variant="dark" className="h-10 text-[11px]">
              Breadcrumb &middot; Academics &rsaquo; Programs &rsaquo; B.S. Nursing
            </WireBlock>

            <div className="flex gap-1.5">
              <Wire className="gap-1.5" style={{ flex: 2, backgroundColor: "#c7c8ca" }}>
                <WireBlock variant="accent" className="h-[100px]">
                  Program snapshot &middot; Length &middot; Credits &middot; Cost &middot; Modality &middot; Next start
                </WireBlock>
                <WireBlock variant="light" className="h-7">
                  Sticky CTA bar &middot; Apply &middot; RFI &middot; Visit &middot; Compare
                </WireBlock>
              </Wire>
              <Wire className="gap-1.5" style={{ flex: 1, backgroundColor: "#c7c8ca" }}>
                <WireBlock className="h-16 text-[11px]">Hero image</WireBlock>
                <WireBlock variant="light" className="h-16 text-[11px]">Quick facts</WireBlock>
              </Wire>
            </div>

            <div className="flex gap-1.5">
              <WireBlock variant="light" className="h-[86px] flex-1 text-[11px]">
                What you&rsquo;ll learn &middot; outcomes
              </WireBlock>
              <WireBlock variant="light" className="h-[86px] flex-1 text-[11px]">
                Curriculum &middot; linked to courses
              </WireBlock>
            </div>

            <div className="flex gap-1.5">
              <WireBlock variant="light" className="h-[86px] flex-1 text-[11px]">
                Faculty &middot; linked to profiles
              </WireBlock>
              <WireBlock variant="light" className="h-[86px] flex-1 text-[11px]">
                Careers &amp; outcomes data
              </WireBlock>
            </div>

            <div className="flex gap-1.5">
              <WireBlock variant="light" className="h-[70px] flex-1 text-[11px]">
                Admissions &middot; requirements &middot; deadlines
              </WireBlock>
              <WireBlock variant="light" className="h-[70px] flex-1 text-[11px]">
                Cost &amp; financial aid
              </WireBlock>
            </div>

            <WireBlock variant="accent" className="h-[60px]">
              Related / adjacent programs
            </WireBlock>
            <WireBlock variant="dark" className="h-10">Footer</WireBlock>
          </Wire>

          {/* RIGHT: Content-correlation rules */}
          <div className="flex flex-col" style={{ flex: 0.9 }}>
            <h3 className="text-[32px] font-bold text-ink">Content-correlation rules</h3>
            <AccentLine variant="teal" />

            <div className="mt-4 flex flex-col gap-4">
              {rules.map((rule) => (
                <Card key={rule.title} variant={rule.variant} className="p-5">
                  <h4 className="text-[22px] font-bold text-ink">{rule.title}</h4>
                  <p className="mt-2 text-[18px] font-light leading-relaxed text-ink">
                    {rule.body}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="02 &middot; Future State"
        pageNum="21"
      />
    </section>
  );
}
