import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";

const principles = [
  {
    num: "01",
    title: "Design for exploratory intent",
    body: "Users arrive knowing an outcome, not a program name. The directory must support browsing by interest, not just keyword search.",
  },
  {
    num: "02",
    title: "Filters are a conversation",
    body: "Combinable facets, live result counts, and clear reset paths let users narrow without dead ends or zero-result traps.",
  },
  {
    num: "03",
    title: "Card-level decision support",
    body: "Every card answers: What is it? How long? What format? What outcome? Users decide whether to click without guessing.",
  },
  {
    num: "04",
    title: "One canonical program record",
    body: "A single source of truth feeds directory cards, program pages, defined schemas, and CRM integrations. No copy-paste, no drift.",
  },
  {
    num: "05",
    title: "Structured for machines",
    body: (
      <>
        <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
          Schema.org EducationalOccupationalProgram
        </code>{" "}
        markup can help describe academic programs in a machine-readable way. Paired with{" "}
        <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">BreadcrumbList</code>{" "}
        and{" "}
        <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">Course</code>{" "}
        structured data, it improves interpretability but does not guarantee rich results.
      </>
    ),
  },
  {
    num: "06",
    title: "Accessible by default",
    body: "WCAG 2.2 AA isn’t an overlay — it’s a design constraint. Keyboard navigation, color contrast, semantic HTML, and screen-reader labels are built in from day one.",
  },
];

export function Slide11() {
  return (
    <section data-screen-label="18 Six principles" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Six principles for a modern program directory
        </h2>
        <AccentLine />

        <div className="grid flex-1 grid-cols-3 gap-8">
          {principles.map((p) => (
            <Card key={p.num}>
              <span className="text-[48px] font-extrabold leading-none text-navy">
                {p.num}
              </span>
              <h4 className="mt-2 text-[22px] font-bold leading-snug text-ink">
                {p.title}
              </h4>
              <p className="mt-3 text-[18px] font-light leading-relaxed text-ink">
                {p.body}
              </p>
            </Card>
          ))}
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="02 &middot; Future State"
        pageNum="18"
      />
    </section>
  );
}
