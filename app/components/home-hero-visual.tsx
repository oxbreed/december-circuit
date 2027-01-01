"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { heroGallery, heroMode, photoIndex } from "../home-hero-gallery";
import { PhotoInformation } from "./photo-information";

const visualFrame = "relative aspect-[5/3] overflow-hidden bg-ink md:aspect-[4/5] lg:aspect-[5/6]";

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 30_000);
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

// A photographic editorial greeting, using a real, previously supplied site image.
export function NewYearGreeting() {
  return (
    <figure className={`${visualFrame} isolate`} aria-label="Happy New Year 2027 from Dirty December">
      <Image src="/hubs/lekki-link-bridge-card.webp"
        alt="The illuminated Lekki–Ikoyi Link Bridge reflected in Lagos lagoon at night"
        fill priority sizes="(max-width: 767px) 100vw, 45vw" className="object-cover object-[58%_center]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,14,19,0.22)_0%,transparent_34%,rgba(12,14,19,0.14)_50%,rgba(12,14,19,0.9)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-4 text-chart sm:px-7 sm:pb-7 lg:px-9 lg:pb-9">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-7 bg-[#dfc18a] sm:w-10" />
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f0d4a2] sm:text-xs">Happy New Year · 2027</p>
        </div>
        <p className="mt-2 max-w-[15ch] font-display text-[clamp(1.9rem,6.8vw,3.9rem)] leading-[1.02] tracking-[-0.035em] text-chart sm:mt-3 md:text-[clamp(2rem,4vw,3.9rem)]">Here’s to new journeys.</p>
        <p className="mt-2 text-[11px] leading-4 text-[#f4eadc] sm:mt-3 sm:text-sm">From Lagos to the rest of West Africa.</p>
      </div>
    </figure>
  );
}

export function HomeHeroVisual() {
  // The static/initial render displays the original hero. Client time rechecks
  // the temporary promotion and daily lead even if a cached HTML response is old.
  const day = useSyncExternalStore(subscribe, heroMode, () => 0);
  const [manual, setManual] = useState<{ day: number; offset: number }>({ day: 0, offset: 0 });
  if (day === -1) return <NewYearGreeting />;

  const offset = manual.day === day ? manual.offset : 0;
  const index = photoIndex(day, offset);
  const photo = heroGallery[index];
  const move = (step: number) => setManual(current => ({
    day,
    offset: (current.day === day ? current.offset : 0) + step,
  }));

  return (
    <figure className="relative min-w-0" aria-label="West Africa destination photo gallery">
      <div className={visualFrame}>
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill priority={index === 0}
          sizes="(max-width: 767px) 100vw, 45vw" className="object-cover" />
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-ink/80 text-chart ring-1 ring-chart/30">
          <button type="button" onClick={() => move(-1)} aria-label="Previous destination photo"
            className="grid h-11 w-11 place-items-center text-xl hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chart">‹</button>
          <span aria-hidden="true" className="font-mono text-xs tabular-nums">{index + 1} / {heroGallery.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next destination photo"
            className="grid h-11 w-11 place-items-center text-xl hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chart">›</button>
        </div>
        <span className="sr-only" role="status" aria-live="polite">{photo.label}, photo {index + 1} of {heroGallery.length}</span>
      </div>
      {photo.credit && <PhotoInformation key={photo.src} label={photo.label}
        credit={photo.credit} creditUrl={photo.creditUrl} licenseUrl={photo.licenseUrl}
        licenseLabel="CC BY-SA 4.0" changes={photo.changes} compact />}
    </figure>
  );
}
