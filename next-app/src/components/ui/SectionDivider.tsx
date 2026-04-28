import { cn } from "@/lib/cn";

type SectionTheme = "navy" | "teal" | "violet";

interface SectionDividerProps {
  partLabel: string;
  title: string;
  lede: string;
  sectionNumber: string;
  theme?: SectionTheme;
}

const themeStyles: Record<
  SectionTheme,
  {
    bg: string;
    accent: string;
    accentClass: string;
    overlayGradient: string;
    geoPatternColor: string;
    geoType: "circles" | "diagonals" | "dots";
  }
> = {
  navy: {
    bg: "bg-navy",
    accent: "bg-yellow",
    accentClass: "from-yellow to-yellow-bright",
    overlayGradient:
      "radial-gradient(ellipse 900px 600px at 90% 80%, rgba(247,202,15,0.08), transparent 70%)",
    geoPatternColor: "rgba(255,255,255,0.03)",
    geoType: "circles",
  },
  teal: {
    bg: "bg-navy-deep",
    accent: "bg-teal",
    accentClass: "from-teal to-blue",
    overlayGradient:
      "radial-gradient(ellipse 1000px 700px at 85% 75%, rgba(0,148,144,0.12), transparent 60%), radial-gradient(ellipse 600px 600px at 10% 20%, rgba(0,105,191,0.08), transparent 60%)",
    geoPatternColor: "rgba(0,148,144,0.06)",
    geoType: "diagonals",
  },
  violet: {
    bg: "bg-navy-deep",
    accent: "bg-violet",
    accentClass: "from-violet to-violet-pale",
    overlayGradient:
      "radial-gradient(ellipse 800px 800px at 80% 70%, rgba(92,89,138,0.14), transparent 60%), radial-gradient(ellipse 500px 500px at 15% 85%, rgba(214,213,234,0.06), transparent 50%)",
    geoPatternColor: "rgba(92,89,138,0.05)",
    geoType: "dots",
  },
};

function GeoPattern({
  type,
  color,
}: {
  type: "circles" | "diagonals" | "dots";
  color: string;
}) {
  if (type === "circles") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            top: -120,
            right: -80,
            border: `2px solid ${color}`,
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 400,
            height: 400,
            top: 30,
            right: 20,
            border: `1.5px solid ${color}`,
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 200,
            height: 200,
            bottom: 180,
            right: 300,
            border: `1px solid ${color}`,
          }}
        />
      </div>
    );
  }

  if (type === "diagonals") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              width: 2,
              height: 800,
              background: color,
              transform: "rotate(-35deg)",
              transformOrigin: "top left",
              top: -100,
              right: 100 + i * 90,
            }}
          />
        ))}
      </div>
    );
  }

  // dots
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute"
        style={{
          top: 60,
          right: 60,
          width: 400,
          height: 400,
          backgroundImage: `radial-gradient(${color} 2px, transparent 2px)`,
          backgroundSize: "24px 24px",
        }}
      />
    </div>
  );
}

export function SectionDivider({
  partLabel,
  title,
  lede,
  sectionNumber,
  theme = "navy",
}: SectionDividerProps) {
  const t = themeStyles[theme];

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col justify-center px-[160px] py-[120px] text-paper",
        t.bg
      )}
    >
      {/* Atmospheric overlay gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: t.overlayGradient }}
        aria-hidden="true"
      />

      {/* Geometric pattern layer */}
      <GeoPattern type={t.geoType} color={t.geoPatternColor} />

      {/* Part label */}
      <span className="relative text-sm font-bold uppercase tracking-widest text-white/60">
        {partLabel}
      </span>

      {/* Title */}
      <h1 className="relative mt-4 text-[120px] font-bold leading-none text-paper">
        {title.split("\n").map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </h1>

      {/* Accent line with gradient */}
      <div
        className={cn("accent-line relative my-6 mb-8 h-1.5 w-40 rounded-sm bg-gradient-to-r", t.accentClass)}
      />

      {/* Lede */}
      <p className="relative max-w-[1200px] text-[28px] font-light leading-relaxed text-white/[0.82]">
        {lede}
      </p>

      {/* Large background number */}
      <span
        className="section-bg-number pointer-events-none absolute bottom-10 right-20 select-none text-[280px] font-bold leading-none tracking-tighter text-white/[0.06]"
        aria-hidden="true"
      >
        {sectionNumber}
      </span>
    </div>
  );
}
