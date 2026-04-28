import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface CheckListProps {
  items: ReactNode[];
  variant?: "yellow" | "teal";
  className?: string;
}

export function CheckList({
  items,
  variant = "yellow",
  className,
}: CheckListProps) {
  return (
    <ul className={cn("flex list-none flex-col gap-2.5", className)}>
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-3 text-lg font-light leading-relaxed"
        >
          <span
            className={cn(
              "mt-[7px] h-3.5 w-3.5 shrink-0 rounded-full",
              variant === "yellow" ? "bg-yellow" : "bg-navy"
            )}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
