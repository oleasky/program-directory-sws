import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { AccentLine } from "@/components/ui";
import { Card } from "@/components/ui";
import { CheckList } from "@/components/ui";
import { Tag } from "@/components/ui";

const directoryItems = [
  <>
    <strong>Filters are real form controls.</strong> Use{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      &lt;fieldset&gt;
    </code>
    ,{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      role=&quot;group&quot;
    </code>
    , and labels so assistive tech announces groupings, not a bag of
    unlabelled checkboxes.
  </>,
  <>
    <strong>Result count is announced.</strong>{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      aria-live=&quot;polite&quot;
    </code>{" "}
    region updates the &ldquo;Showing 24 programs&rdquo; string after every
    filter change.
  </>,
  <>
    <strong>Focus management.</strong> Filter changes don&rsquo;t steal focus
    from the current control. Only explicit user actions (e.g. &ldquo;Apply
    filters&rdquo;) shift focus to results.
  </>,
  <>
    <strong>Target size.</strong> WCAG 2.2 AA minimum 24&times;24 CSS px
    for all interactive targets; recommended 44&times;44 for high-frequency
    touch targets (filters, chips, card CTAs, sticky buttons).
  </>,
  <>
    <strong>Contrast.</strong> 4.5:1 for body text, 3:1 for large text and UI
    components. No information conveyed by colour alone.
  </>,
  <>
    <strong>Keyboard traversal.</strong> Entire directory operable with Tab,
    Arrow, Enter, Escape. No keyboard traps.
  </>,
];

const programItems = [
  <>
    <strong>Heading order.</strong> Exactly one{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      h1
    </code>{" "}
    (program name), then sequential{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      h2
    </code>
    &ndash;
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      h4
    </code>
    . No skipped levels.
  </>,
  <>
    <strong>Table semantics.</strong> Curriculum tables use{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      &lt;th scope&gt;
    </code>
    , not styled divs. Screen readers announce column and row headers.
  </>,
  <>
    <strong>Media.</strong> All program video has captions; all images have
    meaningful alt text (not &ldquo;image&rdquo;).
  </>,
  <>
    <strong>Plain language.</strong> Reading level &le; grade 10
    (Flesch&ndash;Kincaid). Avoid jargon; define acronyms on first use.
  </>,
  <>
    <strong>Link text.</strong> &ldquo;View curriculum&rdquo; &gt; &ldquo;click
    here.&rdquo; Every link&rsquo;s purpose is clear out of context.
  </>,
  <>
    <strong>Forms.</strong> RFI forms labelled, error-summary pattern, inline
    validation messages associated via{" "}
    <code className="rounded bg-line px-1.5 py-0.5 text-[16px] font-medium">
      aria-describedby
    </code>
    .
  </>,
];

export function Slide20() {
  return (
    <section
      data-screen-label="31 Accessibility baseline"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>03 &middot; Implementation</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Accessibility baseline &mdash; WCAG 2.2 AA
        </h2>

        <div className="mt-6 grid flex-1 grid-cols-2 gap-10">
          {/* LEFT column */}
          <div className="flex flex-col">
            <h3 className="text-[30px] font-bold text-ink">Directory UI</h3>
            <AccentLine variant="teal" />
            <CheckList items={directoryItems} variant="teal" />
          </div>

          {/* RIGHT column */}
          <div className="flex flex-col">
            <h3 className="text-[30px] font-bold text-ink">Program page</h3>
            <AccentLine variant="teal" />
            <CheckList items={programItems} variant="teal" />
          </div>
        </div>

        <Card variant="teal" className="mt-4">
          <div className="flex items-center gap-8">
            <Tag variant="navy">Why this compounds</Tag>
            <p className="text-[20px] font-light leading-relaxed text-ink">
              Accessible markup is structured markup. The same semantics that
              power screen readers also feed SEO, voice search, and LLM
              extraction &mdash; so every a11y fix improves discoverability too.
            </p>
          </div>
        </Card>
      </SlideInner>

      <SlideFooter
        brand="EAB &middot; Site-Wide Strategy"
        sectionTag="03 &middot; Implementation"
        pageNum="31"
      />
    </section>
  );
}
