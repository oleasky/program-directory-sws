import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface WireBlockProps {
  variant?: "default" | "light" | "dark" | "brand" | "accent";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const variantClasses: Record<string, string> = {
  default: "bg-[#b9babc] text-black/50",
  light: "bg-[#d0d1d3] text-black/45",
  dark: "bg-[#7d7f83] text-white",
  brand: "bg-navy text-white",
  accent: "bg-yellow text-ink",
};

export function WireBlock({
  variant = "default",
  children,
  className,
  style,
}: WireBlockProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded text-xs font-bold uppercase tracking-wider",
        variantClasses[variant],
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
