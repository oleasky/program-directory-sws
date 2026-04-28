import { cn } from "@/lib/cn";

interface CoverBackgroundProps {
  className?: string;
}

export function CoverBackground({ className }: CoverBackgroundProps) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{
        background: [
          "radial-gradient(1400px 900px at 82% 115%, rgba(247,202,15,0.18), transparent 50%)",
          "radial-gradient(800px 600px at 8% -8%, rgba(0,75,135,0.09), transparent 55%)",
          "radial-gradient(600px 600px at 50% 50%, rgba(224,241,241,0.15), transparent 60%)",
          "linear-gradient(145deg, #fafbfb 0%, #f4f5f6 100%)",
        ].join(", "),
      }}
    >
      {/* Large teal circle — primary organic shape */}
      <div
        className="absolute rounded-full"
        style={{
          right: -180,
          top: 120,
          width: 920,
          height: 920,
          background:
            "radial-gradient(circle at 40% 40%, rgba(224,241,241,0.9), rgba(224,241,241,0.4) 70%)",
        }}
      />
      {/* Yellow-pale circle — warm accent */}
      <div
        className="absolute rounded-full"
        style={{
          right: 140,
          top: 400,
          width: 540,
          height: 540,
          background:
            "radial-gradient(circle at 50% 50%, rgba(254,252,205,0.85), rgba(254,252,205,0.3) 70%)",
        }}
      />
      {/* Small navy circle — depth anchor */}
      <div
        className="absolute rounded-full"
        style={{
          right: 520,
          top: 200,
          width: 120,
          height: 120,
          background:
            "radial-gradient(circle, rgba(0,75,135,0.06), rgba(0,75,135,0.02) 70%)",
        }}
      />
      {/* Subtle top-right dot grid */}
      <div
        className="absolute"
        aria-hidden="true"
        style={{
          top: 40,
          right: 40,
          width: 280,
          height: 280,
          backgroundImage:
            "radial-gradient(rgba(0,75,135,0.06) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />
    </div>
  );
}
