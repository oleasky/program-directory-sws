import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface ChipProps {
  variant: "yes" | "no" | "part" | "na";
  children: ReactNode;
}

const variantClasses: Record<string, string> = {
  yes: "bg-[#e6f3ec] text-good",
  no: "bg-[#fbe6e6] text-bad",
  part: "bg-[#fdeecf] text-warn",
  na: "bg-line text-ink-soft",
};

export function Chip({ variant, children }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1",
        "text-sm font-bold uppercase tracking-wide",
        variantClasses[variant]
      )}
    >
      {children}
    </span>
  );
}
