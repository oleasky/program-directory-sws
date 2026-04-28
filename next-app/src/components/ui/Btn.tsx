import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface BtnProps {
  variant?: "default" | "solid" | "yellow";
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<string, string> = {
  default: "border-2 border-navy bg-transparent text-navy",
  solid: "bg-navy text-paper",
  yellow: "border-2 border-yellow bg-yellow text-ink",
};

export function Btn({ variant = "default", children, className }: BtnProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full px-[22px] py-3",
        "text-lg font-bold tracking-tight",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
