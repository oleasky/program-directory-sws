'use client';

import { useEffect, useState } from 'react';

const DECK_WIDTH = 1920;
const DECK_HEIGHT = 1080;

function computeScale(): number {
  if (typeof window === 'undefined') return 1;
  return Math.min(
    window.innerWidth / DECK_WIDTH,
    window.innerHeight / DECK_HEIGHT,
  );
}

export function useDeckScaling(): { scale: number } {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function handleResize() {
      setScale(computeScale());
    }

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { scale };
}
