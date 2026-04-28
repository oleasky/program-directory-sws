import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

interface DataTableProps {
  headers: string[];
  rows: ReactNode[][];
  dense?: boolean;
  className?: string;
  headerStyles?: CSSProperties[];
}

export function DataTable({
  headers,
  rows,
  dense = false,
  className,
  headerStyles,
}: DataTableProps) {
  return (
    <table className={cn("w-full border-collapse", className)}>
      <thead>
        <tr>
          {headers.map((header, i) => (
            <th
              key={i}
              className={cn(
                "text-left font-bold uppercase tracking-wider",
                dense
                  ? "px-2 py-[5px] text-xs"
                  : "border-b-2 border-navy bg-teal-bg px-4 py-3.5 text-xs text-ink"
              )}
              style={headerStyles?.[i]}
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIdx) => (
          <tr
            key={rowIdx}
            className={cn(
              "transition-colors duration-100",
              rowIdx % 2 === 1 ? "bg-[#f5f6f7]" : "bg-paper"
            )}
          >
            {row.map((cell, cellIdx) => (
              <td
                key={cellIdx}
                className={cn(
                  "border-b border-line align-top font-light",
                  dense ? "px-2 py-[5px]" : "px-4 py-3.5"
                )}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
