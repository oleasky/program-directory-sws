import { AccentLine } from "@/components/ui";

export function Slide10() {
  return (
    <section data-screen-label="10 Section divider 02" className="relative h-full w-full">
      <div className="relative flex h-full w-full flex-col justify-center bg-navy px-[160px] py-[120px] text-paper">
        {/* Part label */}
        <span className="text-sm font-bold uppercase tracking-widest text-white/60">
          Part 2 of 4
        </span>

        {/* Title */}
        <h1 className="mt-4 text-[120px] font-bold leading-none tracking-tight text-paper">
          Future State
          <br />
          Recommendations
        </h1>

        {/* Accent line */}
        <AccentLine className="my-6 mb-8 h-1.5 w-40 bg-yellow" />

        {/* Lede */}
        <p className="max-w-[1100px] text-[28px] font-light leading-relaxed text-white/[0.82]">
          Principles, an information-architecture proposal, a graybox mockup,
          and proposal playbook.
        </p>

        {/* Large background number */}
        <span
          className="pointer-events-none absolute bottom-10 right-20 select-none text-[280px] font-bold leading-none tracking-tighter text-white/[0.08]"
          aria-hidden="true"
        >
          02
        </span>
      </div>
    </section>
  );
}
