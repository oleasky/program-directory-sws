import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { StatBlock } from "@/components/ui";

export function Slide02() {
  return (
    <section data-screen-label="02 Why this matters" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>Introduction</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          The directory is where intent meets reality.
        </h2>
        <AccentLine />

        <div className="grid flex-1 grid-cols-2 gap-16">
          {/* Left column */}
          <div className="flex flex-col gap-6">
            <p className="text-[28px] font-light leading-relaxed text-ink">
              Prospective students arrive at the program directory with{" "}
              <em>high intent</em> &mdash; they already know they want to study
              something. The directory&rsquo;s job is to{" "}
              <em>match that intent to the right program</em> as quickly and
              confidently as possible.
            </p>
            <p className="max-w-[720px] text-[22px] font-medium leading-relaxed text-ink">
              When the directory falls short &mdash; through buried navigation,
              poor search, thin cards, or dead-end pages &mdash; the institution
              loses prospective students at its highest-value touchpoint.
            </p>
          </div>

          {/* Right column */}
          <div className="grid grid-cols-2 gap-6">
            <Card variant="teal">
              <StatBlock
                value="3.2×"
                label="RFI rate on program pages vs. campus-life pages (EAB benchmark, 2024)"
              />
            </Card>
            <Card variant="yellow">
              <StatBlock
                value="57%"
                label="of prospective students report abandoning a .edu site because they couldn't find the program info they needed"
              />
            </Card>
            <Card variant="sand">
              <StatBlock
                value="18s"
                label="median time before a user bounces from a program-directory page with no filtering or search"
              />
            </Card>
            <Card variant="violet">
              <StatBlock
                value="41%"
                label="of .edu directories fail at least one WCAG 2.2 AA criterion on core filter and card elements"
              />
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB · Site-Wide Strategy"
        sectionTag="Introduction"
        pageNum="02"
      />
    </section>
  );
}
