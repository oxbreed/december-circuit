"use client";

import { useEffect, useState, type ReactNode } from "react";
import { landmarks } from "../landmarks";
import { LandmarkPhotoInformation } from "./landmark-photo-information";

const INTERVAL_MS = 8000;

const imgClass = "h-16 w-full object-cover lg:h-52";

/**
 * `firstSlide` should be server-rendered markup (e.g. the first landmark <img>)
 * so LCP is in the initial HTML before this carousel hydrates.
 */
export function LandmarkFrame({ firstSlide }: { firstSlide?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!hydrated || reduceMotion || paused || focused || landmarks.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % landmarks.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [hydrated, paused, focused, reduceMotion]);

  const slide = landmarks[index];
  const useServerFirst = Boolean(firstSlide) && (!hydrated || index === 0);

  return (
    <figure
      className="relative min-w-0 max-w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="bg-chart p-1.5 shadow-[8px_8px_0_0_#b8432f] ring-1 ring-ink">
        <div className="ring-1 ring-gold">
          {useServerFirst ? (
            firstSlide
          ) : (
            <img
              key={slide.src}
              src={slide.src}
              alt={`${slide.alt ?? `${slide.name}, ${slide.city}`}${slide.credit ? `. ${slide.credit}` : ""}`}
              width={960}
              height={540}
              decoding="async"
              fetchPriority={index === 0 ? "high" : "low"}
              className={`${imgClass} ${reduceMotion ? "" : "landmark-fade"}`}
            />
          )}
        </div>
      </div>
      <div aria-live={reduceMotion ? "off" : "polite"} className="mt-1.5 lg:mt-3">
        <div className="flex items-baseline justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span className="min-w-0">{slide.name}</span>
          <span className="shrink-0 text-gold">{slide.city}</span>
        </div>
      </div>
      <LandmarkPhotoInformation key={slide.src} src={slide.src} label={slide.alt ?? slide.name} />
    </figure>
  );
}
