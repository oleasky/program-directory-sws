import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { DataTable } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Card } from "@/components/ui";
import { Chip } from "@/components/ui";
import type { ReactNode } from "react";

const headers = ["Handoff item", "Status", "Description"];

const rows: ReactNode[][] = [
  [
    <strong key="t">Program content model</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "Field definitions, required/optional rules, data types",
  ],
  [
    <strong key="t">Controlled vocabularies</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "Academic level, credential, modality, interest area, status",
  ],
  [
    <strong key="t">Component requirements</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "Card, snapshot, filter, search, CTA modules",
  ],
  [
    <strong key="t">Search &amp; filter requirements</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "Scoped search, autocomplete, synonym map, facets",
  ],
  [
    <strong key="t">URL &amp; redirect rules</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "Canonical URL policy, redirect behavior for retired programs",
  ],
  [
    <strong key="t">Structured data mapping</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "JSON-LD graph per program page, aligned with visible content",
  ],
  [
    <strong key="t">Analytics event requirements</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "Event taxonomy, parameters, naming conventions",
  ],
  [
    <strong key="t">Accessibility acceptance criteria</strong>,
    <Chip key="c" variant="yes">Required</Chip>,
    "WCAG 2.2 AA criteria, QA checklist",
  ],
  [
    <strong key="t">Governance workflow</strong>,
    <Chip key="c" variant="part">Recommended</Chip>,
    "Status workflow, review cadence, content owners",
  ],
  [
    <strong key="t">QA checklist</strong>,
    <Chip key="c" variant="part">Recommended</Chip>,
    "Pre-launch validation for content, schema, a11y, analytics",
  ],
];

const acceptanceCriteria = [
  "Program records can be created, edited, reviewed, paused, archived, and redirected.",
  "Required fields block publishing or trigger warnings.",
  "Directory cards and program pages pull from the same program record.",
  "Structured data and search index pull from program records.",
  "Analytics parameters use stable program IDs.",
  "CMS supports content owner and review date fields.",
];

export function Slide30() {
  return (
    <section data-screen-label="27 CMS Handoff" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          CMS Implementation Handoff
        </h2>

        <div className="flex flex-1 items-stretch gap-8">
          {/* LEFT — Table */}
          <div className="min-w-0" style={{ flex: 2 }}>
            <DataTable headers={headers} rows={rows} dense />
          </div>

          {/* RIGHT — Acceptance criteria */}
          <div className="min-w-0" style={{ flex: 1 }}>
            <Card variant="teal" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                CMS acceptance criteria
              </span>
              <CheckList
                items={acceptanceCriteria}
                variant="teal"
                className="mt-3 text-[14px]"
              />
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="27"
      />
    </section>
  );
}
