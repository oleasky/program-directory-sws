import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface BrowserProps {
  address?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Browser({ address, children, className, style }: BrowserProps) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[10px] bg-[#1e1e1e]",
        className
      )}
      style={{
        boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
        ...style,
      }}
    >
      {/* Chrome bar */}
      <div className="flex h-9 items-center gap-2 bg-[#2a2a2a] px-4">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />

        {address !== undefined && (
          <div className="ml-4 flex h-[22px] flex-1 items-center rounded bg-[#3a3a3a] px-3 text-[13px] text-[#bbb]">
            {address}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-hidden bg-white">{children}</div>
    </div>
  );
}
