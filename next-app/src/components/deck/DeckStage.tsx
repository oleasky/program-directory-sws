'use client';

import React, { useEffect, type ReactNode } from 'react';
import { DeckProvider, useDeck } from './DeckContext';
import { DeckOverlay } from './DeckOverlay';
import { DeckTapZones } from './DeckTapZones';
import { useDeckNavigation } from './useDeckNavigation';
import { useDeckOverlay } from './useDeckOverlay';
import { useDeckScaling } from './useDeckScaling';

interface DeckStageInnerProps {
  children: ReactNode;
}

function DeckStageInner({ children }: DeckStageInnerProps) {
  const deck = useDeck();
  const { currentIndex, total, next, prev, goTo, reset } = deck;
  const { scale } = useDeckScaling();
  const overlay = useDeckOverlay();

  useDeckNavigation({ next, prev, goTo, reset, total });

  // Flash overlay on mount and on slide change
  useEffect(() => {
    overlay.flashOverlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const slides = React.Children.toArray(children);

  return (
    <>
      {/* Print styles for all-slides-visible layout */}
      <style>{`
        @media print {
          .deck-stage {
            position: static !important;
            overflow: visible !important;
            background: transparent !important;
          }
          .deck-stage-center {
            position: static !important;
            display: block !important;
          }
          .deck-canvas {
            width: auto !important;
            height: auto !important;
            transform: none !important;
          }
          .deck-slide {
            position: relative !important;
            opacity: 1 !important;
            visibility: visible !important;
            pointer-events: auto !important;
            break-after: page;
          }
          .deck-tap-zones,
          [role="toolbar"] {
            display: none !important;
          }
        }
      `}</style>

      {/* Stage: full viewport, black background */}
      <div className="deck-stage fixed inset-0 overflow-hidden bg-black">
        {/* Centering container */}
        <div className="deck-stage-center absolute inset-0 flex items-center justify-center">
          {/* Canvas: 1920x1080 scaled to fit */}
          <div
            className="deck-canvas relative"
            style={{
              width: 1920,
              height: 1080,
              transformOrigin: 'center',
              transform: `scale(${scale})`,
            }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="deck-slide absolute inset-0 h-full w-full overflow-hidden bg-paper"
                style={{
                  opacity: index === currentIndex ? 1 : 0,
                  visibility: index === currentIndex ? 'visible' : 'hidden',
                  pointerEvents: index === currentIndex ? 'auto' : 'none',
                  transition: 'opacity 200ms ease',
                }}
              >
                {slide}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation overlays */}
        <DeckTapZones />
        <DeckOverlay overlay={overlay} />
      </div>
    </>
  );
}

interface DeckStageProps {
  children: ReactNode;
}

export function DeckStage({ children }: DeckStageProps) {
  const total = React.Children.toArray(children).length;

  return (
    <DeckProvider total={total}>
      <DeckStageInner>{children}</DeckStageInner>
    </DeckProvider>
  );
}
