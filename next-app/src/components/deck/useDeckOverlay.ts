'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const OVERLAY_TIMEOUT_MS = 1800;

export interface UseDeckOverlayReturn {
  isVisible: boolean;
  flashOverlay: () => void;
}

export function useDeckOverlay(): UseDeckOverlayReturn {
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flashOverlay = useCallback(() => {
    setIsVisible(true);

    // Clear any existing timeout
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setIsVisible(false);
      timerRef.current = null;
    }, OVERLAY_TIMEOUT_MS);
  }, []);

  // Listen for mousemove to flash the overlay
  useEffect(() => {
    function handleMouseMove() {
      flashOverlay();
    }

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [flashOverlay]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { isVisible, flashOverlay };
}
