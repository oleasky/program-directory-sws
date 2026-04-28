import { cn } from "@/lib/cn";

interface AccentLineProps {
  variant?: "default" | "teal";
  className?: string;
}

export function AccentLine({
  variant = "default",
  className,
}: AccentLineProps) {
  return (
    <div
      className={cn(
        "accent-line rounded-sm",
        variant === "default" && "mt-6 mb-8 h-1.5 w-[120px] bg-gradient-to-r from-yellow to-yellow-bright",
        variant === "teal" && "h-1 w-20 bg-navy",
        className
      )}
    />
  );
}
