import { AccentLine } from "@/components/ui";

export function Slide17() {
  return (
    <section data-screen-label="17 Section 03 divider" className="relative h-full w-full">
      <div className="relative flex h-full w-full flex-col justify-center bg-navy px-[160px] py-[120px] text-paper">
        {/* Part label */}
        <span className="text-sm font-bold uppercase tracking-widest text-white/60">
          Part 3 of 4
        </span>

        {/* Title */}
        <h1 className="mt-4 text-[120px] font-bold leading-none text-paper">
          Implementation
          <br />
          Patterns
        </h1>

        {/* Accent line */}
        <AccentLine className="my-[24px] mb-[32px] h-1.5 w-40 bg-yellow" />

        {/* Lede */}
        <p className="max-w-[1100px] text-2xl font-light leading-relaxed text-white/[0.82]">
          CMS archetypes, structured data, accessibility baselines, and measurement.
          There is no one-size-fits-all, but there is a shared vocabulary.
        </p>

        {/* Large background number */}
        <span
          className="pointer-events-none absolute bottom-10 right-20 select-none text-[280px] font-bold leading-none text-white/[0.08]"
          aria-hidden="true"
        >
          03
        </span>
      </div>
    </section>
  );
}
