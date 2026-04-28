import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";
import type { ReactNode } from "react";

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-line px-1.5 py-0.5 text-[14px] font-medium">{children}</code>
);

const tableRows: {
  field: ReactNode;
  tier: ReactNode;
  powers: string;
  owner: string;
}[] = [
  {
    field: <><Code>official_name</Code>, <Code>display_name</Code></>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Heading, card, search, nav",
    owner: "Registrar / Mktg",
  },
  {
    field: <><Code>credential_type</Code>, <Code>academic_level</Code></>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Filter, schema, card tag",
    owner: "Registrar",
  },
  {
    field: <Code>interest_areas[]</Code>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Intent picker, facet, related",
    owner: "Marketing",
  },
  {
    field: <><Code>college</Code> / <Code>department</Code></>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Facet, breadcrumbs",
    owner: "Registrar",
  },
  {
    field: <><Code>modality[]</Code>, <Code>campus_location[]</Code></>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Card tag, facet, schema",
    owner: "Academic unit",
  },
  {
    field: <Code>summary_1_line</Code>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#fff1c2", color: "#8a6d00" }}>Recommended</span>,
    powers: "Card, meta description",
    owner: "Marketing",
  },
  {
    field: <Code>career_outcomes[]</Code>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#fff1c2", color: "#8a6d00" }}>Recommended</span>,
    powers: "Card teaser, snapshot, SEO",
    owner: "Career svcs",
  },
  {
    field: <Code>related_programs[]</Code>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#fff1c2", color: "#8a6d00" }}>Recommended</span>,
    powers: "Page footer, zero-result",
    owner: "Academic unit",
  },
  {
    field: <><Code>length</Code>, <Code>credits</Code>, <Code>start_terms[]</Code></>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#fff1c2", color: "#8a6d00" }}>Recommended</span>,
    powers: "Snapshot, schema",
    owner: "Registrar",
  },
  {
    field: <><Code>admission_url</Code>, <Code>rfi_url</Code>, <Code>apply_url</Code></>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#fff1c2", color: "#8a6d00" }}>Recommended</span>,
    powers: "Program CTAs",
    owner: "Admissions",
  },
  {
    field: <><Code>tuition_ref</Code>, <Code>aid_url</Code></>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#e6dcf2", color: "#5a3ea0" }}>Partner</span>,
    powers: "Snapshot; optional by unit",
    owner: "Bursar / Aid",
  },
  {
    field: <><Code>accreditor</Code>, <Code>license_ref</Code></>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#e6dcf2", color: "#5a3ea0" }}>Partner</span>,
    powers: "Trust module",
    owner: "Academic unit",
  },
  {
    field: <><Code>status</Code>: active / paused / archived</>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Index, redirects, sitemap",
    owner: "Registrar",
  },
  {
    field: <><Code>canonical_url</Code></>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "SEO, governance, schema",
    owner: "CMS / Mktg",
  },
  {
    field: <><Code>redirect_target_url</Code></>,
    tier: <span className="inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" style={{ background: "#e6dcf2", color: "#5a3ea0" }}>Conditional</span>,
    powers: "Retired program handling",
    owner: "CMS / Mktg",
  },
  {
    field: <><Code>last_reviewed_at</Code>, <Code>content_owner</Code></>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Governance dashboard",
    owner: "Mktg ops",
  },
  {
    field: <><Code>next_review_due</Code></>,
    tier: <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>,
    powers: "Review cadence, stale alerts",
    owner: "Mktg ops",
  },
];

const downstreamItems = [
  "Card template",
  "Snapshot module on program page",
  "JSON-LD emitter",
  "Sitemap & robots",
  "GA4 event parameters",
  "RFI / apply deep links",
];

export function Slide15() {
  return (
    <section data-screen-label="22 Content model" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Program content model &mdash; one record, many surfaces
        </h2>
        <p className="mb-5 max-w-[1400px] text-xl font-light leading-relaxed text-ink-soft">
          The directory, program page, filters, structured data, and analytics all pull from one
          governed record. If a field isn&rsquo;t in the model, it won&rsquo;t stay consistent.
        </p>

        <div className="flex flex-1 items-stretch gap-8">
          {/* LEFT: Table */}
          <div className="min-w-0" style={{ flex: 3 }}>
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr>
                  <th className="border-b-2 border-navy bg-teal-bg px-2 py-2 text-left text-xs font-bold uppercase tracking-wider text-ink" style={{ width: "32%" }}>Field</th>
                  <th className="border-b-2 border-navy bg-teal-bg px-2 py-2 text-left text-xs font-bold uppercase tracking-wider text-ink" style={{ width: "18%" }}>Tier</th>
                  <th className="border-b-2 border-navy bg-teal-bg px-2 py-2 text-left text-xs font-bold uppercase tracking-wider text-ink" style={{ width: "30%" }}>Powers</th>
                  <th className="border-b-2 border-navy bg-teal-bg px-2 py-2 text-left text-xs font-bold uppercase tracking-wider text-ink">Owner</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-[#fafbfb]" : ""}>
                    <td className="border-b border-line px-2 py-1.5 align-top font-light">{row.field}</td>
                    <td className="border-b border-line px-2 py-1.5 align-top font-light">{row.tier}</td>
                    <td className="border-b border-line px-2 py-1.5 align-top font-light">{row.powers}</td>
                    <td className="border-b border-line px-2 py-1.5 align-top font-light">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* RIGHT: Principle cards */}
          <div className="flex min-w-0 flex-col gap-3.5" style={{ flex: 1.2 }}>
            <Card variant="teal" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">Principle</span>
              <p className="mt-1.5 text-[18px] leading-relaxed">
                <strong>One canonical record</strong>, sourced from the catalog / SIS where possible.
                The CMS mirrors; it does not author.
              </p>
            </Card>

            <Card variant="sand" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-orange">Downstream</span>
              <CheckList items={downstreamItems} variant="teal" className="mt-2 text-[15px]" />
            </Card>

            <Card variant="yellow" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-orange">Governance trigger</span>
              <p className="mt-1.5 text-[15px] leading-relaxed">
                Any field marked{" "}
                <Tag variant="navy" className="px-2 py-0.5 text-[11px]">Required</Tag>{" "}
                failing review = program flagged as stale in the CMS dashboard.
              </p>
            </Card>

            <Card variant="violet" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#5a3ea0" }}>Controlled vocabularies</span>
              <CheckList
                items={[
                  "Academic level",
                  "Credential type",
                  "Interest area",
                  "Modality",
                  "Campus / location",
                  "Start term",
                  "Program status",
                ]}
                variant="teal"
                className="mt-2 text-[13px]"
              />
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="02 &middot; Future State"
        pageNum="22"
      />
    </section>
  );
}
