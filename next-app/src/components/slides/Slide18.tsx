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
  effort: string;
}[] = [
  {
    platform: <><strong>WordPress</strong><div className="text-sm font-light text-ink-soft">w/ custom post types</div></>,
    record: <>Custom post type + ACF &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>JS + WP REST, or Algolia/FacetWP &middot; <Chip variant="yes">Yes</Chip></>,
    schema: <>Yoast / RankMath JSON-LD or hand-rolled &middot; <Chip variant="yes">Yes</Chip></>,
    effort: "Low–Medium",
  },
  {
    platform: <><strong>Drupal</strong><div className="text-sm font-light text-ink-soft">8/9/10</div></>,
    record: <>Content type + Paragraphs &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Views + Search API + Facets, or Solr &middot; <Chip variant="yes">Yes</Chip></>,
    schema: <>Schema.org Metatag module &middot; <Chip variant="yes">Yes</Chip></>,
    effort: "Medium",
  },
  {
    platform: <><strong>Modern Campus Omni CMS</strong><div className="text-sm font-light text-ink-soft">(OU Campus)</div></>,
    record: <>XSL templates + PCF &middot; <Chip variant="part">Partial</Chip></>,
    filter: <>Typically static rebuild; client-side JSON &middot; <Chip variant="part">Partial</Chip></>,
    schema: <>Injected via template partials &middot; <Chip variant="yes">Yes</Chip></>,
    effort: "Medium–High",
  },
  {
    platform: <><strong>Terminalfour (T4)</strong></>,
    record: <>Content types + content mirroring &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Requires publish-time JSON + JS facets &middot; <Chip variant="part">Partial</Chip></>,
    schema: <>Media library JSON-LD partials &middot; <Chip variant="yes">Yes</Chip></>,
    effort: "Medium",
  },
  {
    platform: <><strong>Cascade CMS</strong><div className="text-sm font-light text-ink-soft">(Hannon Hill)</div></>,
    record: <>Data definitions + structured data &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Publish-time index + JS facets &middot; <Chip variant="part">Partial</Chip></>,
    schema: <>Velocity / XSLT JSON-LD &middot; <Chip variant="yes">Yes</Chip></>,
    effort: "Medium",
  },
  {
    platform: <><strong>Sitecore</strong></>,
    record: <>Templates + Experience Edge &middot; <Chip variant="yes">Feasible</Chip></>,
    filter: <>Coveo or SXA search + facets &middot; <Chip variant="yes">Yes</Chip></>,
    schema: <>Rendering-level JSON-LD &middot; <Chip variant="yes">Yes</Chip></>,
    effort: "High",
  },
  {
    platform: <><strong>Headless</strong><div className="text-sm font-light text-ink-soft">Contentful &middot; Sanity &middot; Strapi + Next/Nuxt</div></>,
    record: <>First-class content model &middot; <Chip variant="yes">Native</Chip></>,
    filter: <>Algolia / Meilisearch / Typesense &middot; <Chip variant="yes">Native</Chip></>,
    schema: <>Programmatic at render &middot; <Chip variant="yes">Native</Chip></>,
    effort: "High setup · Low ongoing",
  },
];

export function Slide18() {
  return (
    <section data-screen-label="18 CMS archetypes" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          CMS archetypes &mdash; what&rsquo;s realistic
        </h2>
        <p className="mb-4 max-w-[1400px] text-xl font-light leading-relaxed text-ink-soft">
          Directory capabilities differ sharply by CMS. We calibrate recommendations to your
          platform &mdash; not to a reference architecture you can&rsquo;t ship.
        </p>

        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink" style={{ width: 230 }}>Platform</th>
              <th className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink">Canonical program record</th>
              <th className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink">Faceted filter UI</th>
              <th className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink">Structured data</th>
              <th className="border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink">Typical effort</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i % 2 === 1 ? "bg-[#fafbfb]" : ""}>
                <td className="border-b border-line px-4 py-3 align-top">{row.platform}</td>
                <td className="border-b border-line px-4 py-3 align-top font-light">{row.record}</td>
                <td className="border-b border-line px-4 py-3 align-top font-light">{row.filter}</td>
                <td className="border-b border-line px-4 py-3 align-top font-light">{row.schema}</td>
                <td className="border-b border-line px-4 py-3 align-top font-light">{row.effort}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-4 text-sm font-light text-ink-soft">
          Effort estimates assume an existing design system and a team that has shipped in this
          platform. Custom consultancy (Section 4) calibrates this for your actual environment.
        </p>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="18"
      />
    </section>
  );
}
