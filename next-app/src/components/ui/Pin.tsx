import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface PinProps {
  children: ReactNode;
  variant?: "default" | "red" | "teal";
  className?: string;
  style?: CSSProperties;
}

const variantClasses: Record<string, string> = {
  default: "bg-yellow",
  red: "bg-[#f5c2c2]",
  teal: "bg-teal-bg",
};

export function Pin({
  children,
  variant = "default",
  className,
  style,
}: PinProps) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center",
        "rounded-full border-2 border-ink-2 text-lg font-bold text-ink-2 shadow-md",
        variantClasses[variant],
        className
      )}
      style={style}
    >
      {children}
    </span>
  );
}
