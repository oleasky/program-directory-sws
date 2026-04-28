import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { DataTable } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";
import type { ReactNode } from "react";

const lifecycleHeaders = ["State", "Meaning", "Public behavior"];
const lifecycleRows: ReactNode[][] = [
  [
    <Tag key="t" variant="teal" className="px-2 py-0.5 text-[11px]">Draft</Tag>,
    "Program record exists but is not public",
    "Not indexed",
  ],
  [
    <Tag key="t" variant="yellow" className="px-2 py-0.5 text-[11px]">Review</Tag>,
    "Awaiting approval",
    "Not indexed or hidden from directory",
  ],
  [
    <Tag key="t" variant="navy" className="px-2 py-0.5 text-[11px]">Active</Tag>,
    "Program is accepting interest/applications",
    "Included in directory and sitemap",
  ],
  [
    <Tag key="t" variant="orange" className="px-2 py-0.5 text-[11px]">Paused</Tag>,
    "Temporarily not accepting applicants",
    "Visible only if institution chooses; CTA adjusted",
  ],
  [
    <Tag key="t" variant="orange" className="px-2 py-0.5 text-[11px]">Teach-out</Tag>,
    "Exists for current students only",
    "Excluded from prospect directory; redirect or explanation page",
  ],
  [
    <Tag key="t" variant="default" className="px-2 py-0.5 text-[11px]">Archived</Tag>,
    "No longer active",
    "Redirected or canonicalized to relevant alternative",
  ],
];

const acceptanceCriteria = [
  "Every active program has a named content owner.",
  "Every active program has a review date.",
  "Every active program has a canonical URL.",
  "Every active program has a valid status.",
  "Every active program has a CRM/program code if RFIs are routed by program.",
  "Any required field missing triggers a CMS warning.",
  "Any program past its review date appears in a governance dashboard.",
];

const governanceFields = [
  "program_id, official_name, display_name",
  "status, status_effective_date",
  "content_owner, academic_owner, marketing_owner",
  "last_reviewed_at, next_review_due, review_status",
  "approved_by, canonical_url, redirect_target_url",
  "crm_program_code, catalog_program_code",
  "schema_validation_status, a11y_review_status",
];

export function Slide35() {
  return (
    <section data-screen-label="36 Data Governance" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Program Data Governance Model
        </h2>

        <div className="flex flex-1 items-stretch gap-8">
          {/* LEFT — Lifecycle table */}
          <div className="min-w-0" style={{ flex: 1.5 }}>
            <h3 className="mb-2 text-lg font-bold text-ink">Program lifecycle states</h3>
            <DataTable headers={lifecycleHeaders} rows={lifecycleRows} dense />
          </div>

          {/* RIGHT — Acceptance criteria + fields */}
          <div className="flex min-w-0 flex-col gap-4" style={{ flex: 1 }}>
            <Card variant="teal" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                Governance acceptance criteria
              </span>
              <CheckList
                items={acceptanceCriteria}
                variant="teal"
                className="mt-3 text-[13px]"
              />
            </Card>

            <Card className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                Recommended governance fields
              </span>
              <ul className="mt-3 flex flex-col gap-1">
                {governanceFields.map((f) => (
                  <li key={f} className="text-[13px] font-light text-ink">
                    <code className="rounded bg-line px-1 py-0.5 text-[12px] font-medium">{f}</code>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="36"
      />
    </section>
  );
}
