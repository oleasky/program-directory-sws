import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface SlideInnerProps {
  children: ReactNode;
  className?: string;
}

export function SlideInner({ children, className }: SlideInnerProps) {
  return (
    <div
      className={cn(
        "absolute top-0 right-0 left-0 flex flex-col overflow-y-auto",
        "px-[128px] pt-[88px] pb-[48px]",
        className
      )}
      style={{ bottom: 56 }}
    >
      {children}
    </div>
  );
}
