'use client';

import { useEffect } from 'react';

interface UseDeckNavigationOptions {
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  reset: () => void;
  total: number;
}

const IGNORED_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export function useDeckNavigation({
  next,
  prev,
  goTo,
  reset,
  total,
}: UseDeckNavigationOptions): void {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Ignore when typing in form elements or contentEditable
      const target = e.target as HTMLElement;
      if (IGNORED_TAGS.has(target.tagName)) return;
      if (target.isContentEditable) return;

      // Ignore if modifier keys are held
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      let handled = true;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          next();
          break;

        case 'ArrowLeft':
        case 'PageUp':
          prev();
          break;

        case 'Home':
          goTo(0);
          break;

        case 'End':
          goTo(total - 1);
          break;

        case 'r':
        case 'R':
          reset();
          break;

        default: {
          // Digit keys: 1-9 map to indices 0-8, 0 maps to index 9
          const digit = parseInt(e.key, 10);
          if (!Number.isNaN(digit) && e.key.length === 1 && e.key >= '0' && e.key <= '9') {
            const targetIndex = digit === 0 ? 9 : digit - 1;
            if (targetIndex < total) {
              goTo(targetIndex);
            }
          } else {
            handled = false;
          }
          break;
        }
      }

      if (handled) {
        e.preventDefault();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [next, prev, goTo, reset, total]);
}
