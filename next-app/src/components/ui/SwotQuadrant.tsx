import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface SwotQuadrantProps {
  variant: "s" | "w" | "o" | "t";
  title: string;
  tag: string;
  items: ReactNode[];
}

const variantClasses: Record<string, string> = {
  s: "bg-[#e6f3ec]",
  w: "bg-[#fbe6e6]",
  o: "bg-yellow-pale",
  t: "bg-violet-pale",
};

export function SwotQuadrant({
  variant,
  title,
  tag,
  items,
}: SwotQuadrantProps) {
  return (
    <div className={cn("flex flex-col rounded-xl p-8", variantClasses[variant])}>
      {/* Header */}
      <div className="mb-4 flex items-baseline justify-between">
        <h4 className="text-[32px] font-bold">{title}</h4>
        <span className="text-sm font-bold uppercase tracking-widest text-ink-soft">
          {tag}
        </span>
      </div>

      {/* Items */}
      <ul className="flex list-none flex-col">
        {items.map((item, i) => (
          <li
            key={i}
            className="border-t border-black/10 py-3 text-[18px] font-light"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
