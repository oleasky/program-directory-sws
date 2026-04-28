interface StatBlockProps {
  value: string;
  label: string;
}

export function StatBlock({ value, label }: StatBlockProps) {
  return (
    <div>
      <div className="text-[80px] font-bold leading-none tracking-tight tabular-nums text-navy">
        {value}
      </div>
      <div className="mt-2 text-lg font-medium leading-snug text-ink">
        {label}
      </div>
    </div>
  );
}
