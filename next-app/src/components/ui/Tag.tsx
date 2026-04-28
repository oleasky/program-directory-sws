import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface TagProps {
  variant?: "default" | "navy" | "yellow" | "teal" | "orange";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const variantClasses: Record<string, string> = {
  default: "bg-line text-ink",
  navy: "bg-navy text-paper",
  yellow: "bg-yellow text-ink",
  teal: "bg-teal-bg text-navy",
  orange: "bg-orange-pale text-orange",
};

export function Tag({
  variant = "default",
  children,
  className,
  style,
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3.5 py-1.5",
        "text-sm font-bold uppercase tracking-wider",
        variantClasses[variant],
        className
      )}
      style={style}
    >
      {children}
    </span>
  );
}
