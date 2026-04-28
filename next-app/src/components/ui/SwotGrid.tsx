import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface SwotGridProps {
  children: ReactNode;
  className?: string;
}

export function SwotGrid({ children, className }: SwotGridProps) {
  return (
    <div className={cn("grid flex-1 grid-cols-2 grid-rows-2 gap-6", className)}>
      {children}
    </div>
  );
}
