import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  variant?: "navy" | "yellow" | "ink";
  className?: string;
  style?: CSSProperties;
}

const variantClasses: Record<string, string> = {
  navy: "text-navy",
  yellow: "text-orange",
  ink: "text-ink-soft",
};

export function Eyebrow({
  children,
  variant = "navy",
  className,
  style,
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "text-[18px] font-bold uppercase tracking-[0.24em]",
        variantClasses[variant],
        className
      )}
      style={style}
    >
      {children}
    </span>
  );
}
