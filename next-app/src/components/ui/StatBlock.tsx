import { cn } from "@/lib/cn";

interface StatBlockProps {
  value: string;
  label: string;
  className?: string;
}

export function StatBlock({ value, label, className }: StatBlockProps) {
  return (
    <div className={cn(className)}>
      <div className="text-[80px] font-bold leading-none tracking-tight tabular-nums text-navy">
        {value}
      </div>
      <div className="mt-3 text-lg font-medium leading-snug text-ink">
        {label}
      </div>
    </div>
  );
}
