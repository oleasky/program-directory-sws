import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Chip } from "@/components/ui";
import type { ReactNode } from "react";

const rows: {
  platform: ReactNode;
  record: ReactNode;
  filter: ReactNode;
  schema: ReactNode;
  confidence: ReactNode;
  blocker: string;
}[] = [
  {
    platform: <><strong>WordPress</strong><div className="text-xs font-light text-ink-soft">w/ custom post types</div></>,
    record: <>CPT + ACF &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>REST / Algolia / FacetWP &middot; <Chip variant="yes">Yes</Chip></>,
    schema: <>Yoast / RankMath or custom &middot; <Chip variant="yes">Yes</Chip></>,
    confidence: <Chip variant="yes">High</Chip>,
    blocker: "Plugin sprawl & data governance",
  },
  {
    platform: <><strong>Drupal</strong><div className="text-xs font-light text-ink-soft">8/9/10</div></>,
    record: <>Content type + Paragraphs &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Views + Search API + Facets &middot; <Chip variant="yes">Yes</Chip></>,
    schema: <>Schema.org Metatag &middot; <Chip variant="yes">Yes</Chip></>,
    confidence: <Chip variant="yes">High</Chip>,
    blocker: "Configuration complexity",
  },
  {
    platform: <><strong>Omni CMS</strong><div className="text-xs font-light text-ink-soft">(Modern Campus)</div></>,
    record: <>XSL + PCF &middot; <Chip variant="part">Partial</Chip></>,
    filter: <>Static rebuild; client-side &middot; <Chip variant="part">Partial</Chip></>,
    schema: <>Template partials &middot; <Chip variant="yes">Yes</Chip></>,
    confidence: <Chip variant="part">Medium</Chip>,
    blocker: "Static publishing limits",
  },
  {
    platform: <><strong>T4</strong></>,
    record: <>Content types + mirroring &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Publish-time JSON + JS &middot; <Chip variant="part">Partial</Chip></>,
    schema: <>JSON-LD partials &middot; <Chip variant="yes">Yes</Chip></>,
    confidence: <Chip variant="part">Medium</Chip>,
    blocker: "Mirroring & publish workflow",
  },
  {
    platform: <><strong>Cascade</strong><div className="text-xs font-light text-ink-soft">(Hannon Hill)</div></>,
    record: <>Data definitions &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Publish-time index + JS &middot; <Chip variant="part">Partial</Chip></>,
    schema: <>Velocity / XSLT &middot; <Chip variant="yes">Yes</Chip></>,
    confidence: <Chip variant="part">Medium</Chip>,
    blocker: "Data-definition governance",
  },
  {
    platform: <><strong>Sitecore</strong></>,
    record: <>Templates + Experience Edge &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Coveo / SXA &middot; <Chip variant="yes">Yes</Chip></>,
    schema: <>Rendering-level &middot; <Chip variant="yes">Yes</Chip></>,
    confidence: <Chip variant="yes">High</Chip>,
    blocker: "Implementation cost",
  },
  {
    platform: <><strong>Headless</strong><div className="text-xs font-light text-ink-soft">Contentful · Sanity · Strapi</div></>,
    record: <>First-class model &middot; <Chip variant="yes">Native</Chip></>,
    filter: <>Algolia / Meilisearch &middot; <Chip variant="yes">Native</Chip></>,
    schema: <>Programmatic at render &middot; <Chip variant="yes">Native</Chip></>,
    confidence: <Chip variant="yes">High</Chip>,
    blocker: "Initial setup & integration",
  },
];

export function Slide18() {
  return (
    <section data-screen-label="26 CMS archetypes" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          CMS archetypes &mdash; what&rsquo;s realistic
        </h2>
        <p className="mb-4 max-w-[1400px] text-xl font-light leading-relaxed text-ink-soft">
          Directory capabilities differ sharply by CMS. We calibrate recommendations to your
          platform &mdash; not to a reference architecture you can&rsquo;t ship.
        </p>

        <table className="w-full border-collapse text-[14px]">
          <thead>
            <tr>
              <th className="border-b-2 border-navy bg-teal-bg px-2 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-ink" style={{ width: 140 }}>Platform</th>
              <th className="border-b-2 border-navy bg-teal-bg px-2 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-ink">Canonical record</th>
              <th className="border-b-2 border-navy bg-teal-bg px-2 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-ink">Faceted filter</th>
              <th className="border-b-2 border-navy bg-teal-bg px-2 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-ink">Structured data</th>
              <th className="border-b-2 border-navy bg-teal-bg px-2 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-ink">Confidence</th>
              <th className="border-b-2 border-navy bg-teal-bg px-2 py-2.5 text-left text-[11px] font-bold uppercase tracking-wider text-ink">Common blocker</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i % 2 === 1 ? "bg-[#fafbfb]" : ""}>
                <td className="border-b border-line px-2 py-2 align-top">{row.platform}</td>
                <td className="border-b border-line px-2 py-2 align-top font-light">{row.record}</td>
                <td className="border-b border-line px-2 py-2 align-top font-light">{row.filter}</td>
                <td className="border-b border-line px-2 py-2 align-top font-light">{row.schema}</td>
                <td className="border-b border-line px-2 py-2 align-top">{row.confidence}</td>
                <td className="border-b border-line px-2 py-2 align-top font-light text-ink-soft">{row.blocker}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-4 text-sm font-light text-ink-soft">
          Effort estimates assume an existing design system and a team that has shipped in this
          platform.
        </p>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="26"
      />
    </section>
  );
}
