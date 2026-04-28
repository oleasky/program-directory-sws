import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface CardProps {
  variant?: "default" | "teal" | "sand" | "yellow" | "violet" | "navy";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const variantClasses: Record<string, string> = {
  default: "bg-paper border-line",
  teal: "bg-teal-bg border-transparent",
  sand: "bg-sand border-orange-pale",
  yellow: "bg-yellow-pale border-transparent",
  violet: "bg-violet-pale border-transparent",
  navy: "bg-navy text-paper border-transparent",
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
        "rounded-xl border p-8",
        variantClasses[variant],
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
