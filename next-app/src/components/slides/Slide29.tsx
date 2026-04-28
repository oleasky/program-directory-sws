import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import type { ReactNode } from "react";

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-line px-1.5 py-0.5 text-[14px] font-medium">{children}</code>
);

const rules = [
  "Each active program must have one canonical program record.",
  "Each active program must have one canonical public URL.",
  "Alternate URLs must redirect to or canonicalize to the primary URL.",
  "Degree-level variants should be modeled intentionally.",
  "Archived or paused programs must have defined redirect behavior.",
  <>A&ndash;Z pages, interest-area pages, department pages, and search results must link to the canonical URL.</>,
  "The canonical URL must match the sitemap URL.",
  "The canonical URL should be present in structured data.",
  "Program naming must be consistent across directory cards, program pages, breadcrumbs, metadata, CRM routing, and schema.",
];

const fields = [
  <><Code>canonical_program_id</Code> &mdash; stable internal ID</>,
  <><Code>official_name</Code> &mdash; legal / catalog name</>,
  <><Code>display_name</Code> &mdash; user-facing name</>,
  <><Code>credential_type</Code> &mdash; degree / certificate</>,
  <><Code>academic_level</Code> &mdash; undergrad, grad, certificate</>,
  <><Code>canonical_url</Code> &mdash; single public URL</>,
  <><Code>status</Code> &mdash; active, paused, teach-out, archived</>,
  <><Code>redirect_target_url</Code> &mdash; for retired programs</>,
  <><Code>last_reviewed_at</Code> &mdash; governance timestamp</>,
  <><Code>content_owner</Code> &mdash; named owner or group</>,
];

export function Slide29() {
  return (
    <section data-screen-label="23 Canonical URL Policy" className="relative h-full w-full">
      <SlideInner>
        <Eyebrow>02 &middot; Future State</Eyebrow>
        <h2 className="mt-4 text-[56px] font-bold leading-tight text-ink">
          Canonical Program Record &amp; URL Policy
        </h2>
        <AccentLine />

        <div className="flex flex-1 items-stretch gap-10">
          {/* LEFT — Rules */}
          <div className="flex min-w-0 flex-col" style={{ flex: 1 }}>
            <h3 className="mb-3 text-xl font-bold text-ink">Required rules</h3>
            <CheckList items={rules} variant="teal" className="text-[16px]" />
          </div>

          {/* RIGHT — Fields + code */}
          <div className="flex min-w-0 flex-col gap-5" style={{ flex: 1 }}>
            <Card variant="teal" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                Recommended canonical fields
              </span>
              <ul className="mt-3 flex flex-col gap-1.5">
                {fields.map((f, i) => (
                  <li key={i} className="text-[14px] font-light leading-snug text-ink">
                    {f}
                  </li>
                ))}
              </ul>
            </Card>

            <Card variant="sand" className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-orange">
                Why this matters
              </span>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-ink">
                Without a canonical URL policy, the same program may appear at multiple
                URLs across the directory, department pages, interest-area pages, and search
                results &mdash; confusing students, search engines, and analytics.
              </p>
            </Card>
          </div>
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="02 &middot; Future State"
        pageNum="23"
      />
    </section>
  );
}
