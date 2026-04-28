import { AccentLine } from "@/components/ui";

export function Slide23() {
  return (
    <section
      data-screen-label="23 Section divider 04"
      className="relative h-full w-full"
    >
      <div className="relative flex h-full w-full flex-col justify-center bg-navy px-[160px] py-[120px] text-paper">
        {/* Part label */}
        <span className="text-sm font-bold uppercase tracking-widest text-white/60">
          Part 4 of 4
        </span>

        {/* Title */}
        <h1 className="mt-4 text-[120px] font-bold leading-none text-paper">
          Custom Consultancy
          <br />
          Scope
        </h1>

        {/* Accent line */}
        <AccentLine className="my-[24px] mb-[32px] h-1.5 w-40 bg-yellow" />

        {/* Lede */}
        <p className="max-w-[1200px] text-2xl font-light leading-relaxed text-white/[0.82]">
          Where a reusable playbook stops and partner-specific work begins.
          Here&rsquo;s the shape of an engagement we&rsquo;d recommend for EAB
          University.
        </p>

        {/* Large background number */}
        <span
          className="pointer-events-none absolute bottom-10 right-20 select-none text-[280px] font-bold leading-none text-white/[0.08]"
          aria-hidden="true"
        >
          04
        </span>
      </div>
    </section>
  );
}
