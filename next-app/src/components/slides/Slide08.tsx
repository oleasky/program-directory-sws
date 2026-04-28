import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { SwotGrid } from "@/components/ui";
import { SwotQuadrant } from "@/components/ui";

export function Slide08() {
  return (
    <section
      data-screen-label="13 SWOT"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>01 &middot; Current State</Eyebrow>
        <h2 className="mt-4 mb-6 text-[64px] font-bold leading-tight text-ink">
          SWOT &mdash; Program Directory
        </h2>

        <SwotGrid>
          <SwotQuadrant
            variant="s"
            title="Strengths"
            tag="Internal / Positive"
            items={[
              <>
                <strong>Clean URL structure</strong> &mdash; each program has a human-readable, indexable path (<code className="rounded bg-white/60 px-1 py-0.5 font-mono text-[14px]">/programs/biology-bs</code>).
              </>,
              <>
                <strong>Consistent editorial voice</strong> &mdash; program descriptions are well-written and tonally aligned with the brand.
              </>,
              <>
                <strong>Faculty block present</strong> &mdash; linked faculty profiles on most program pages provide a personal connection point.
              </>,
              <>
                <strong>Fast page loads</strong> &mdash; desktop LCP under 3 seconds on program pages; minimal render-blocking resources.
              </>,
            ]}
          />

          <SwotQuadrant
            variant="w"
            title="Weaknesses"
            tag="Internal / Negative"
            items={[
              <>
                <strong>No scoped search</strong> &mdash; the site-wide search box returns pages, not programs, and lacks autocomplete or synonym support.
              </>,
              <>
                <strong>Filters are navigation links</strong> &mdash; clicking a filter navigates away instead of narrowing the result set in place.
              </>,
              <>
                <strong>Thin result cards</strong> &mdash; name and degree type only; no modality, length, format, or quick-stat metadata.
              </>,
              <>
                <strong>No zero-result recovery</strong> &mdash; empty search or filter combos show a dead-end page with no suggestions.
              </>,
              <>
                <strong>Accessibility gaps</strong> &mdash; filter UI fails keyboard navigation and screen-reader announcements (WCAG 2.2 AA).
              </>,
            ]}
          />

          <SwotQuadrant
            variant="o"
            title="Opportunities"
            tag="External / Positive"
            items={[
              <>
                <strong>Structured data adoption</strong> &mdash; adding <code className="rounded bg-white/60 px-1 py-0.5 font-mono text-[14px]">EducationalOccupationalProgram</code> schema can help describe programs in a machine-readable way, improving interpretability for search engines and AI assistants.
              </>,
              <>
                <strong>Career-outcome integration</strong> &mdash; linking BLS or Lightcast data to programs would add high-value decision content.
              </>,
              <>
                <strong>Personalization signals</strong> &mdash; saved programs, recently viewed, and &ldquo;students also considered&rdquo; cards could increase engagement.
              </>,
              <>
                <strong>Analytics instrumentation</strong> &mdash; directory-specific events (search, filter, card click, RFI) would unlock conversion-path analysis.
              </>,
            ]}
          />

          <SwotQuadrant
            variant="t"
            title="Threats"
            tag="External / Negative"
            items={[
              <>
                <strong>Competitor parity</strong> &mdash; peer institutions are shipping faceted, card-rich directories; standing still means falling behind.
              </>,
              <>
                <strong>AI-mediated discovery</strong> &mdash; AI assistants and answer engines may summarize program information before students visit the institution&rsquo;s site. Pages with crawlable content, consistent naming, canonical URLs, structured data, and clear headings are easier for machines to interpret and cite.
              </>,
              <>
                <strong>Enrollment cliff pressure</strong> &mdash; declining demographics mean fewer prospects; each bounce from the directory has a higher cost.
              </>,
              <>
                <strong>Governance fragmentation</strong> &mdash; split ownership across marketing, IT, and academic affairs slows iteration and creates inconsistency.
              </>,
            ]}
          />
        </SwotGrid>
      </SlideInner>

      <SlideFooter
        brand="EAB · Site-Wide Strategy"
        sectionTag="01 · Current State"
        pageNum="13"
      />
    </section>
  );
}
