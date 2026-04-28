import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface InsightProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Insight({ children, className, style }: InsightProps) {
  return (
    <blockquote
      className={cn(
        "relative border-l-[6px] border-yellow py-2 pl-6",
        "text-[28px] font-light leading-snug text-ink",
        "[&_strong]:font-bold [&_strong]:text-navy",
        className
      )}
      style={style}
    >
      {children}
    </blockquote>
  );
}
