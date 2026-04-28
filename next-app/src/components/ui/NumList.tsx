import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface NumListProps {
  items: ReactNode[];
  className?: string;
}

export function NumList({ items, className }: NumListProps) {
  return (
    <ul className={cn("flex list-none flex-col gap-4", className)}>
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-4 text-xl font-light leading-relaxed"
        >
          <span className="min-w-[44px] shrink-0 text-[22px] font-bold tabular-nums text-navy">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
