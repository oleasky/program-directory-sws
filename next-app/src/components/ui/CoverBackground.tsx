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
          "radial-gradient(1200px 800px at 85% 110%, rgba(247,202,15,0.22), transparent 55%)",
          "radial-gradient(900px 600px at 10% -10%, rgba(0,75,135,0.10), transparent 60%)",
          "#fafbfb",
        ].join(", "),
      }}
    >
      {/* Large teal circle */}
      <div
        className="absolute rounded-full bg-teal-bg"
        style={{
          right: -220,
          top: 160,
          width: 900,
          height: 900,
          opacity: 0.8,
        }}
      />
      {/* Smaller yellow-pale circle */}
      <div
        className="absolute rounded-full bg-yellow-pale"
        style={{
          right: 120,
          top: 420,
          width: 520,
          height: 520,
        }}
      />
    </div>
  );
}
