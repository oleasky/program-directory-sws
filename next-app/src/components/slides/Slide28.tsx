import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { NumList } from "@/components/ui";

const nextSteps = [
  "Confirm stakeholders & scope for Phase 0 (discovery).",
  "Share CMS access, analytics access, and accreditation outcomes data.",
  "Provide a canonical program list from your system of record (catalog / SIS).",
  "Identify one executive sponsor and one content owner.",
  "Align on launch window and the single metric we’ll report against.",
];

const questions = [
  "Is our current directory helping or hurting enrollment conversion?",
  "What does a best-in-class program page look like for our audience?",
  "How do we keep 200+ program pages accurate without burning out staff?",
  "What should we measure, and what’s a realistic baseline?",
  "Where do we start — and what can we skip?",
];

export function Slide28() {
  return (
    <section
      data-screen-label="28 Next steps"
      className="relative h-full w-full"
    >
      <SlideInner className="px-[160px] pt-[120px]">
        <Eyebrow>Closing</Eyebrow>
        <h1 className="mt-4 text-[112px] font-bold leading-none text-ink">
          Thank you.
        </h1>
        <AccentLine />

        <div className="mt-6 grid grid-cols-2 gap-16">
          {/* LEFT — Next steps */}
          <div className="flex flex-col">
            <h3 className="text-[32px] font-bold text-ink">
              Next steps for EAB University
            </h3>
            <NumList items={nextSteps} className="mt-6" />
          </div>

          {/* RIGHT — Questions */}
          <div className="flex flex-col">
            <h3 className="text-[32px] font-bold text-ink">
              Questions this session should answer
            </h3>
            <CheckList items={questions} variant="teal" className="mt-6" />

            <Card variant="teal" className="mt-auto">
              <p className="text-[13px] font-bold uppercase tracking-wider text-navy">
                Your strategist
              </p>
              <p className="mt-2 text-[28px] font-bold text-ink">
                EAB Site-Wide Strategy team
              </p>
              <p className="mt-1 text-sm font-light text-ink-soft">
                sws@eab.com &middot; project Slack channel &middot; wiki page
                for style &amp; standards
              </p>
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="Closing"
        pageNum="28"
      />
    </section>
  );
}
