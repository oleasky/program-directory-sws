import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";

const onPageItems = [
  "Unique title tag per program page",
  "Unique meta description",
  "Canonical URL declared",
  "Breadcrumbs (visible + BreadcrumbList markup)",
  "Indexable HTML content (no JS-only rendering)",
  "Open Graph metadata for sharing",
  "Program-specific URL path",
];

const structuredDataItems = [
  "CollegeOrUniversity entity",
  "WebPage entity",
  "BreadcrumbList entity",
  "EducationalOccupationalProgram entity",
  "Course entity (when applicable)",
  "Offer entity (when tuition data is reliable)",
  "Connected JSON-LD graph (not isolated snippets)",
];

const indexingItems = [
  "Active program pages included in XML sitemap",
  "Archived programs excluded or redirected",
  "Sitemap URL matches canonical URL",
  "Duplicate URLs consolidated or canonicalized",
  <>Valid <code className="rounded bg-line px-1 py-0.5 text-[13px] font-medium">hreflang</code> if multilingual</>,
  "Internal links from directory and related pages",
];

export function Slide31() {
  return (
    <section data-screen-label="29 SEO Requirements" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          SEO Requirements &mdash; per-program page checklist
        </h2>

        <div className="mt-4 grid flex-1 grid-cols-3 gap-6">
          <Card variant="teal" className="p-5">
            <Tag variant="navy" className="px-2 py-0.5 text-[11px]">On-page</Tag>
            <h4 className="mt-3 text-lg font-bold text-ink">Page-level SEO</h4>
            <CheckList items={onPageItems} variant="teal" className="mt-3 text-[15px]" />
          </Card>

          <Card className="p-5">
            <Tag variant="teal" className="px-2 py-0.5 text-[11px]">Structured data</Tag>
            <h4 className="mt-3 text-lg font-bold text-ink">JSON-LD graph</h4>
            <CheckList items={structuredDataItems} variant="teal" className="mt-3 text-[15px]" />
          </Card>

          <Card variant="sand" className="p-5">
            <Tag variant="orange" className="px-2 py-0.5 text-[11px]">Indexing</Tag>
            <h4 className="mt-3 text-lg font-bold text-ink">Crawl &amp; index</h4>
            <CheckList items={indexingItems} variant="teal" className="mt-3 text-[15px]" />
          </Card>
        </div>

        <Card variant="yellow" className="mt-4 p-4">
          <div className="flex items-center gap-6">
            <Tag variant="navy" className="shrink-0 px-2 py-0.5 text-[11px]">Title pattern</Tag>
            <p className="text-[16px] font-light text-ink">
              <code className="rounded bg-line px-1.5 py-0.5 text-[14px] font-medium">
                [Program Name] | [Credential] | [Institution Name]
              </code>
              &emsp;&mdash;&emsp;e.g.&ensp;
              <em>Nursing | B.S.N. | EAB University</em>
            </p>
          </div>
        </Card>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="29"
      />
    </section>
  );
}
