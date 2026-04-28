import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface CardProps {
  variant?: "default" | "teal" | "sand" | "yellow" | "violet" | "navy";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const variantClasses: Record<string, string> = {
  default:
    "bg-paper border-line shadow-[0_1px_3px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.03)]",
  teal: "bg-teal-bg border-teal-bg shadow-[0_1px_3px_rgba(0,148,144,0.06)]",
  sand: "bg-sand border-orange-pale/60 shadow-[0_1px_3px_rgba(217,104,0,0.04)]",
  yellow:
    "bg-yellow-pale border-yellow-pale shadow-[0_1px_3px_rgba(247,202,15,0.08)]",
  violet:
    "bg-violet-pale border-violet-pale/80 shadow-[0_1px_3px_rgba(92,89,138,0.06)]",
  navy: "bg-navy text-paper border-navy shadow-[0_2px_8px_rgba(0,53,95,0.2)]",
};

export function Card({
  variant = "default",
  children,
  className,
  style,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-8 transition-shadow duration-200",
        variantClasses[variant],
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
