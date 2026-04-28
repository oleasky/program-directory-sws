'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface DeckState {
  currentIndex: number;
  total: number;
}

export interface DeckActions {
  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;
  reset: () => void;
}

export type DeckContextValue = DeckState & DeckActions;

const DeckContext = createContext<DeckContextValue | null>(null);

function readHashIndex(): number | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash) return null;
  const n = parseInt(hash.replace('#', ''), 10);
  if (Number.isNaN(n) || n < 1) return null;
  // Hash is 1-indexed, convert to 0-indexed
  return n - 1;
}

function writeHash(index: number): void {
  // Write 1-indexed value to hash
  const hash = `#${index + 1}`;
  window.history.replaceState(null, '', hash);
}

interface DeckProviderProps {
  children: ReactNode;
  total: number;
}

export function DeckProvider({ children, total }: DeckProviderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // On mount, restore slide from hash
  useEffect(() => {
    const restored = readHashIndex();
    if (restored !== null && restored >= 0 && restored < total) {
      setCurrentIndex(restored);
    }
  }, [total]);

  // Sync hash on slide change
  useEffect(() => {
    writeHash(currentIndex);
  }, [currentIndex]);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, total - 1));
      setCurrentIndex(clamped);
    },
    [total],
  );

  const next = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, total - 1));
  }, [total]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setCurrentIndex(0);
  }, []);

  const value = useMemo<DeckContextValue>(
    () => ({ currentIndex, total, goTo, next, prev, reset }),
    [currentIndex, total, goTo, next, prev, reset],
  );

  return <DeckContext.Provider value={value}>{children}</DeckContext.Provider>;
}

export function useDeck(): DeckContextValue {
  const ctx = useContext(DeckContext);
  if (!ctx) {
    throw new Error('useDeck must be used within a <DeckProvider>');
  }
  return ctx;
}
