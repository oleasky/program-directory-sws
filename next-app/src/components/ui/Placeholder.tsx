import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface PlaceholderProps {
  children?: ReactNode;
  height?: string;
  className?: string;
  style?: CSSProperties;
}

export function Placeholder({
  children,
  height,
  className,
  style,
}: PlaceholderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-md font-mono text-sm",
        "uppercase tracking-wider text-ink-soft",
        className
      )}
      style={{
        height,
        background:
          "repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(0,0,0,0.04) 8px, rgba(0,0,0,0.04) 16px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
