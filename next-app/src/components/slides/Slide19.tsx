import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { CheckList } from "@/components/ui";
import type { ReactNode } from "react";

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-line px-1.5 py-0.5 text-[15px] font-medium">{children}</code>
);

const checkItems = [
  <><Code>name</Code>, <Code>description</Code>, <Code>url</Code>, <Code>provider</Code> (your institution).</>,
  <><Code>educationalCredentialAwarded</Code> &mdash; degree or credential name.</>,
  <><Code>programType</Code>, <Code>timeToComplete</Code>, <Code>numberOfCredits</Code>.</>,
  <><Code>offers</Code> (tuition), <Code>applicationDeadline</Code>, <Code>startDate</Code>.</>,
  <><Code>occupationalCategory</Code> (BLS SOC codes, maps to careers).</>,
];

const jsonLd = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "EducationalOccupationalProgram",
  "name": "Bachelor of Science in Nursing",
  "url": "https://eab-university.edu/programs/bsn",
  "provider": {
    "@type": "CollegeOrUniversity",
    "name": "EAB University",
    "url": "https://eab-university.edu"
  },
  "educationalCredentialAwarded": "Bachelor of Science",
  "programType": "Undergraduate",
  "timeToComplete": "P4Y",
  "numberOfCredits": 120,
  "occupationalCategory": "29-1141.00",
  "offers": {
    "@type": "Offer",
    "category": "Tuition",
    "priceCurrency": "USD",
    "price": 28400
  },
  "applicationDeadline": "2026-01-15",
  "startDate": "2026-08-26"
}
</script>`;

export function Slide19() {
  return (
    <section data-screen-label="28 Structured data" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Structured data &mdash; the machine-readability layer
        </h2>

        <div className="flex min-h-0 flex-1 items-stretch gap-12">
          {/* LEFT */}
          <div className="flex min-w-0 flex-1 flex-col">
            <p className="text-[22px] font-light leading-relaxed text-ink">
              Schema.org&rsquo;s{" "}
              <code className="rounded bg-line px-2 py-1 text-lg font-medium">
                EducationalOccupationalProgram
              </code>{" "}
              paired with canonical URLs, BreadcrumbList markup, Organization/CollegeOrUniversity
              markup, and consistent taxonomy, makes program information easier for search engines,
              AI assistants, internal systems, and external reviewers to interpret.
            </p>

            <h4 className="mt-4 text-2xl font-bold text-ink">Required on every program page</h4>
            <CheckList items={checkItems} variant="teal" className="mt-3 text-[17px]" />

            <p className="mt-3 text-base font-light text-ink-soft">
              <strong className="text-ink">Beyond schema:</strong> canonical URLs, single sitemap,{" "}
              <code className="rounded bg-line px-1.5 py-0.5 text-sm font-medium">hreflang</code>{" "}
              if multilingual, and{" "}
              <code className="rounded bg-line px-1.5 py-0.5 text-sm font-medium">BreadcrumbList</code>.
            </p>
          </div>

          {/* RIGHT: Code block */}
          <div
            className="flex min-w-0 flex-1 overflow-hidden rounded-xl p-6"
            style={{ backgroundColor: "#0f1720" }}
          >
            <pre className="m-0 whitespace-pre-wrap font-mono text-[15px] leading-relaxed text-[#e8eef5]">
              {jsonLd}
            </pre>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="28"
      />
    </section>
  );
}
