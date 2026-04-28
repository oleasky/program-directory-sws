'use client';

import { useDeck } from './DeckContext';

export function DeckTapZones() {
  const { prev, next } = useDeck();

  return (
    <>
      {/*
        Only visible on coarse pointers (touch devices).
        Hidden on devices with fine pointers and hover capability.
      */}
      <style>{`
        .deck-tap-zones { display: flex; }
        @media (hover: hover) and (pointer: fine) {
          .deck-tap-zones { display: none; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="deck-tap-zones fixed inset-0 z-40"
      >
        {/* Back zone: left third */}
        <button
          type="button"
          onClick={prev}
          className="absolute inset-y-0 left-0 w-1/3 cursor-pointer"
          tabIndex={-1}
        />

        {/* Mid zone: center third, no interaction */}
        <div className="pointer-events-none absolute inset-y-0 left-1/3 w-1/3" />

        {/* Forward zone: right third */}
        <button
          type="button"
          onClick={next}
          className="absolute inset-y-0 right-0 w-1/3 cursor-pointer"
          tabIndex={-1}
        />
      </div>
    </>
  );
}
