"use client";

import clsx from "clsx";
import { useRef, useState, type ReactNode } from "react";

const arrow = "M9 5l7 7-7 7";

/**
 * Photo slider for one product panel. The slides are server-rendered images; this only
 * moves between them. It is a native scroll-snap row, so phones can swipe, with previous
 * and next buttons and a counter. The buttons sit in the part of the photo that the
 * panel's text card does not cover (48px below lg, 110px from lg).
 */
export function ProductGallery({
  slides,
  label,
  prevLabel,
  nextLabel,
}: {
  slides: ReactNode[];
  label: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const last = slides.length - 1;

  const go = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const button = clsx(
    "pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full bg-cream/90 text-ink shadow-sm transition-[opacity,background-color] duration-300",
    "hover:bg-cream disabled:cursor-default disabled:opacity-0",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700",
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <div
        ref={trackRef}
        onScroll={onScroll}
        // Focusable so keyboard users can also scroll it with the arrow keys.
        tabIndex={0}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            className="relative aspect-[4/3] w-full flex-none snap-start overflow-hidden lg:aspect-[5/4]"
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-12 flex items-center justify-between px-3 lg:bottom-[110px] lg:px-5">
        <button
          type="button"
          aria-label={prevLabel}
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className={button}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 -scale-x-100">
            <path d={arrow} fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={nextLabel}
          disabled={index === last}
          onClick={() => go(index + 1)}
          className={button}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
            <path d={arrow} fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>

      <p
        aria-live="polite"
        className="absolute top-3 right-3 rounded-full bg-ink/65 px-3 py-1 text-xs font-semibold text-white tabular-nums lg:top-5 lg:right-5"
      >
        {index + 1} / {slides.length}
      </p>
    </div>
  );
}
