import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  variant?: "navy" | "yellow" | "ink";
}

const variantClasses: Record<string, string> = {
  navy: "text-navy",
  yellow: "text-orange",
  ink: "text-ink-soft",
};

export function Eyebrow({ children, variant = "navy" }: EyebrowProps) {
  return (
    <span
      className={cn(
        "text-[18px] font-bold uppercase tracking-[0.24em]",
        variantClasses[variant]
      )}
    >
      {children}
    </span>
  );
}
