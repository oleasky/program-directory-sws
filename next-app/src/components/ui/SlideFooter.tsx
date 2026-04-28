import { cn } from "@/lib/cn";

interface SlideFooterProps {
  brand: string;
  sectionTag?: string;
  pageNum: string;
}

export function SlideFooter({ brand, sectionTag, pageNum }: SlideFooterProps) {
  return (
    <footer
      className={cn(
        "absolute bottom-0 left-0 right-0 h-[56px] border-t border-line",
        "flex items-center justify-between px-[128px]",
        "bg-gradient-to-r from-paper via-paper to-[#fafbfb]"
      )}
    >
      <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink">
        {brand}
      </span>

      {sectionTag && (
        <span className="text-[14px] uppercase tracking-[0.06em] text-ink-soft">
          {sectionTag}
        </span>
      )}

      <span className="text-[14px] font-bold tabular-nums text-ink">
        {pageNum}
      </span>
    </footer>
  );
}
