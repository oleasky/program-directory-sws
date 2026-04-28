'use client';

import { useDeck } from './DeckContext';
import { type UseDeckOverlayReturn } from './useDeckOverlay';

interface DeckOverlayProps {
  overlay: UseDeckOverlayReturn;
}

function ChevronLeft() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12.5 15L7.5 10L12.5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7.5 15L12.5 10L7.5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DeckOverlay({ overlay }: DeckOverlayProps) {
  const { currentIndex, total, next, prev, reset } = useDeck();
  const { isVisible } = overlay;

  return (
    <div
      role="toolbar"
      aria-label="Deck controls"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/80 px-3 py-2 text-white backdrop-blur-sm"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: `translateX(-50%) translateY(${isVisible ? '0' : '12px'})`,
        filter: isVisible ? 'blur(0)' : 'blur(4px)',
        transition: 'opacity 300ms ease, transform 300ms ease, filter 300ms ease',
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
    >
      <button
        type="button"
        onClick={prev}
        className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/20"
        aria-label="Previous slide"
      >
        <ChevronLeft />
      </button>

      <span
        aria-live="polite"
        className="min-w-[4rem] select-none text-center text-sm tabular-nums"
      >
        {currentIndex + 1} / {total}
      </span>

      <button
        type="button"
        onClick={next}
        className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/20"
        aria-label="Next slide"
      >
        <ChevronRight />
      </button>

      <div className="mx-1 h-5 w-px bg-white/30" aria-hidden="true" />

      <button
        type="button"
        onClick={reset}
        className="flex h-8 items-center gap-1 rounded-full px-2 text-sm transition-colors hover:bg-white/20"
        aria-label="Reset to first slide"
      >
        Reset
        <kbd className="rounded bg-white/20 px-1.5 py-0.5 text-xs">R</kbd>
      </button>
    </div>
  );
}
