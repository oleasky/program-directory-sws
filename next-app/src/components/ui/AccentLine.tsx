import { cn } from "@/lib/cn";

interface AccentLineProps {
  variant?: "default" | "teal";
  className?: string;
}

export function AccentLine({ variant = "default", className }: AccentLineProps) {
  return (
    <div
      className={cn(
        "rounded-sm",
        variant === "default" && "my-[24px] mb-[32px] h-1.5 w-[120px] bg-yellow",
        variant === "teal" && "h-1 w-20 bg-navy",
        className
      )}
      style={
        variant === "default" ? { margin: "24px 0 32px" } : undefined
      }
    />
  );
}
