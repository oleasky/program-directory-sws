interface SectionDividerProps {
  partLabel: string;
  title: string;
  lede: string;
  sectionNumber: string;
}

export function SectionDivider({
  partLabel,
  title,
  lede,
  sectionNumber,
}: SectionDividerProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center bg-navy px-[160px] py-[120px] text-paper">
      {/* Part label */}
      <span className="text-sm font-bold uppercase tracking-widest text-white/60">
        {partLabel}
      </span>

      {/* Title */}
      <h1 className="mt-4 text-[120px] font-bold leading-none text-paper">
        {title}
      </h1>

      {/* Accent line */}
      <div
        className="h-1.5 w-40 rounded-sm bg-yellow"
        style={{ margin: "24px 0 32px" }}
      />

      {/* Lede */}
      <p className="max-w-[1200px] text-2xl font-light leading-relaxed text-white/[0.82]">
        {lede}
      </p>

      {/* Large background number */}
      <span
        className="pointer-events-none absolute bottom-10 right-20 select-none text-[280px] font-bold leading-none text-white/[0.08]"
        aria-hidden="true"
      >
        {sectionNumber}
      </span>
    </div>
  );
}
