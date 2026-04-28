import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Browser } from "@/components/ui";
import { Card } from "@/components/ui";
import { Pin } from "@/components/ui";
import { Tag } from "@/components/ui";

const annotations = [
  {
    num: 1,
    title: "Unscoped search",
    desc: "Single search box spans the whole site. No way to scope to programs, no autocomplete, no synonym handling. Students searching “data science” won’t find “Computer Information Systems.”",
  },
  {
    num: 2,
    title: "Filters are not filters",
    desc: "Tags act as links to separate pages rather than combinable facets. Clicking “Online” navigates away from the directory entirely, resetting context.",
  },
  {
    num: 3,
    title: "A–Z list is the primary IA",
    desc: "Alphabetical scan assumes the user already knows the exact program name. No category, interest-area, or outcome-based paths exist.",
  },
  {
    num: 4,
    title: "Thin result cards",
    desc: "Program name + degree type only. No modality, length, format, or quick facts. Users must click every card to learn anything useful.",
  },
  {
    num: 5,
    title: "Duplicate index surfaces",
    desc: "Directory, A–Z index, and footer links all surface programs differently. Governance unclear — canonical source of truth is ambiguous.",
  },
];

const programCards = [
  { name: "Accounting", degree: "B.S." },
  { name: "Biology", degree: "B.A." },
  { name: "Computer Science", degree: "B.S." },
  { name: "Data Analytics", degree: "M.S." },
];

export function Slide06() {
  return (
    <section
      data-screen-label="06 Annotated audit"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>01 &middot; Current State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Annotated audit &mdash;{" "}
          <span className="font-light text-ink-soft">
            EAB University /programs
          </span>
        </h2>

        <div className="mt-6 flex flex-1 items-stretch gap-12">
          {/* LEFT: Browser mockup */}
          <div style={{ flex: 1.1 }}>
            <Browser
              address="https://www.eab-university.edu/academics/programs"
              style={{ height: 780 }}
            >
              <div className="relative flex flex-col gap-3.5 overflow-hidden p-5">
                {/* Nav bar */}
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-[18px] font-bold text-navy">
                    EAB UNIVERSITY
                  </span>
                  <div className="flex gap-4">
                    {["Admissions", "Academics", "Campus", "About"].map(
                      (link) => (
                        <span
                          key={link}
                          className="text-[12px] text-[#555]"
                        >
                          {link}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Hero */}
                <div className="relative rounded-md bg-teal-bg p-6">
                  <Pin
                    className="absolute -top-3 -left-3"
                    style={{ zIndex: 2 }}
                  >
                    1
                  </Pin>
                  <h3 className="text-[22px] font-bold text-navy">
                    Academic Programs
                  </h3>
                  <p className="text-[13px] text-[#555]">
                    Browse all 180+ programs
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 rounded border border-line bg-white px-3 py-1.5 text-[13px] text-[#999]">
                      Search programs...
                    </div>
                    <span className="rounded bg-navy px-3 py-1.5 text-[12px] font-bold text-white">
                      GO
                    </span>
                  </div>
                </div>

                {/* Filter row */}
                <div className="relative flex flex-wrap gap-2">
                  <Pin
                    className="absolute -top-3 -left-3"
                    style={{ zIndex: 2 }}
                  >
                    2
                  </Pin>
                  {["Undergraduate", "Graduate", "Certificate", "Online", "On Campus"].map(
                    (tag) => (
                      <Tag key={tag} variant="teal" className="text-[12px]">
                        {tag}
                      </Tag>
                    )
                  )}
                </div>

                {/* A-Z line */}
                <div className="relative">
                  <Pin
                    className="absolute -top-3 -left-3"
                    style={{ zIndex: 2 }}
                  >
                    3
                  </Pin>
                  <p className="text-[12px] tracking-wider text-[#888]">
                    A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
                  </p>
                </div>

                {/* Results grid */}
                <div className="relative grid grid-cols-2 gap-3">
                  <Pin
                    className="absolute -top-3 -left-3"
                    style={{ zIndex: 2 }}
                  >
                    4
                  </Pin>
                  {programCards.map((card) => (
                    <div
                      key={card.name}
                      className="rounded-md border border-line p-3"
                    >
                      <span className="text-[14px] font-bold text-navy">
                        {card.name}
                      </span>
                      <span className="ml-2 text-[12px] text-[#888]">
                        {card.degree}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer bar */}
                <div className="relative mt-2 rounded-md bg-[#1e1e1e] p-3">
                  <Pin
                    className="absolute -top-3 -left-3"
                    style={{ zIndex: 2 }}
                  >
                    5
                  </Pin>
                  <div className="flex gap-4">
                    {["Quick Links", "Programs A–Z", "Admissions", "Contact"].map(
                      (link) => (
                        <span key={link} className="text-[11px] text-[#bbb]">
                          {link}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </Browser>
          </div>

          {/* RIGHT: Annotation cards */}
          <div className="flex flex-1 flex-col gap-4">
            {annotations.map((a) => (
              <Card key={a.num} className="p-5">
                <div className="grid gap-3" style={{ gridTemplateColumns: "44px 1fr" }}>
                  <Pin>{a.num}</Pin>
                  <div>
                    <h4 className="text-[20px] font-bold text-ink">
                      {a.title}
                    </h4>
                    <p className="mt-1 text-[15px] font-light leading-snug text-ink-soft">
                      {a.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB · Site-Wide Strategy"
        sectionTag="01 · Current State"
        pageNum="06"
      />
    </section>
  );
}
