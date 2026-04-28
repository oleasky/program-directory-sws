import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface WireProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Wire({ children, className, style }: WireProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 rounded-lg bg-line-2 p-2",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
