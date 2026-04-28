import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { Pin } from "@/components/ui";
import { Tag } from "@/components/ui";

const annotations = [
  {
    pin: 1,
    text: (
      <>
        <strong>Interest area</strong> &mdash; the user&rsquo;s mental model,
        not your college name.
      </>
    ),
  },
  {
    pin: 2,
    text: (
      <>
        <strong>Program name + credential</strong> &mdash; strongest visual
        weight; one H3.
      </>
    ),
  },
  {
    pin: 3,
    text: (
      <>
        <strong>Department / school</strong> &mdash; secondary; for users who
        care about reporting line.
      </>
    ),
  },
  {
    pin: 4,
    text: (
      <>
        <strong>1-sentence summary</strong> &mdash; what makes this program
        concrete. No marketing filler.
      </>
    ),
  },
  {
    pin: 5,
    text: (
      <>
        <strong>At-a-glance facts</strong> &mdash; modality, length, credits,
        start term. Matches filter chips.
      </>
    ),
  },
  {
    pin: 6,
    text: (
      <>
        <strong>Outcome teaser</strong> &mdash; career pathway in one line;
        validates fit.
      </>
    ),
  },
  {
    pin: 7,
    text: (
      <>
        <strong>Primary CTA</strong> &mdash; &ldquo;View program.&rdquo; One
        intent, one destination.
      </>
    ),
  },
  {
    pin: 8,
    text: (
      <>
        <strong>Save / compare</strong> &mdash; persists across session; feeds
        compare tray.
      </>
    ),
    variant: "yellow" as const,
  },
];

export function Slide12() {
  return (
    <section data-screen-label="19 Card anatomy" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Program card anatomy &mdash; answer the next-click question
        </h2>
        <AccentLine />
        <p className="mb-6 max-w-[1100px] text-[22px] font-light leading-relaxed text-ink">
          Each card must give the prospective student enough information to
          decide whether to click &mdash; or move on &mdash; without opening the
          program page.
        </p>

        <div className="flex flex-1 items-stretch gap-12">
          {/* LEFT: Annotated mock card */}
          <div className="relative flex flex-1 items-center justify-center">
            {/* Mock program card */}
            <div className="w-[460px] rounded-xl border border-line bg-paper p-8 shadow-lg">
              {/* Interest area */}
              <span className="text-[13px] font-bold uppercase tracking-widest text-blue">
                Health &amp; Life Sciences
              </span>

              {/* Program name */}
              <h3 className="mt-2 text-[26px] font-extrabold leading-snug text-navy">
                Bachelor of Science in Nursing
              </h3>

              {/* Subtitle */}
              <p className="mt-1 text-[15px] text-[#555]">
                B.S.N. &middot; College of Health Professions
              </p>

              {/* Summary */}
              <p className="mt-4 text-[15px] leading-relaxed text-ink">
                Prepare for a career in professional nursing with clinical
                rotations beginning in year two, NCLEX-aligned curriculum, and
                embedded leadership training.
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                <Tag variant="teal">On-campus</Tag>
                <Tag variant="teal">4 years</Tag>
                <Tag variant="teal">120 credits</Tag>
                <Tag variant="teal">Fall start</Tag>
              </div>

              {/* Outcomes */}
              <p className="mt-4 text-[15px] font-medium text-ink">
                Leads to: RN, nurse practitioner pathway
              </p>

              {/* Buttons */}
              <div className="mt-5 flex gap-3">
                <button className="rounded-lg bg-navy px-6 py-3 text-[15px] font-bold text-paper">
                  View program
                </button>
                <button className="rounded-lg border-2 border-navy px-6 py-3 text-[15px] font-bold text-navy">
                  Save
                </button>
              </div>
            </div>

            {/* Pins positioned around the card */}
            <Pin className="absolute top-[4%] left-[6%]">1</Pin>
            <Pin className="absolute top-[14%] left-[6%]">2</Pin>
            <Pin className="absolute top-[30%] left-[6%]">3</Pin>
            <Pin className="absolute top-[42%] left-[6%]">4</Pin>
            <Pin className="absolute top-[60%] left-[6%]">5</Pin>
            <Pin className="absolute top-[72%] left-[6%]">6</Pin>
            <Pin className="absolute bottom-[6%] left-[6%]">7</Pin>
            <Pin className="absolute right-[6%] bottom-[6%]">8</Pin>
          </div>

          {/* RIGHT: Annotation list */}
          <div className="flex flex-1 flex-col gap-3">
            {annotations.map((a) => (
              <Card
                key={a.pin}
                variant={a.variant === "yellow" ? "yellow" : "default"}
                className="flex items-start gap-3.5 !p-4"
              >
                <Pin>{a.pin}</Pin>
                <p className="text-[17px] leading-relaxed text-ink">{a.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="02 &middot; Future State"
        pageNum="19"
      />
    </section>
  );
}
