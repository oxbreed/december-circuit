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

// Original typography and vector ornament: no third-party image in the greeting.
export function NewYearGreeting() {
  return (
    <div className={`${visualFrame} isolate bg-[#211913] text-chart`} aria-label="Happy New Year 2027 from Dirty December">
      <svg aria-hidden="true" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
        <defs>
          <radialGradient id="new-year-warmth" cx="42%" cy="47%" r="66%">
            <stop stopColor="#4a3524" />
            <stop offset="1" stopColor="#211913" />
          </radialGradient>
        </defs>
        <rect width="600" height="600" fill="url(#new-year-warmth)" />
        <g stroke="#c5a46c" opacity=".48" strokeWidth="1">
          <g transform="translate(495 101)">
            <path d="M0-12V-80M0 12V80M12 0H80M-12 0H-80M9-9L55-55M-9 9L-55 55M9 9L55 55M-9-9L-55-55M5-14L25-63M14-5L63-25M14 5L63 25M5 14L25 63M-5 14L-25 63M-14 5L-63 25M-14-5L-63-25M-5-14L-25-63" />
            <circle r="3" fill="#c5a46c" />
          </g>
          <g transform="translate(81 487) scale(.66)">
            <path d="M0-12V-80M0 12V80M12 0H80M-12 0H-80M9-9L55-55M-9 9L-55 55M9 9L55 55M-9-9L-55-55" />
            <circle r="3" fill="#c5a46c" />
          </g>
          <path d="M104 72V92M94 82H114M520 451V467M512 459H528M143 432V444M137 438H149M420 151V161M415 156H425" />
        </g>
      </svg>
      <div aria-hidden="true" className="absolute inset-3 border border-[#c5a46c]/55 sm:inset-5" />
      <div className="relative flex h-full min-w-0 flex-col items-center justify-center px-5 py-3 text-center sm:px-8">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#e2c48b] sm:text-xs">Happy New Year</p>
        <p className="mt-1 font-display text-[clamp(3.2rem,14vw,7.2rem)] leading-[0.95] tracking-[-0.055em] text-[#e3c28b] sm:mt-2 md:text-[clamp(4rem,9vw,8rem)]">2027</p>
        <span aria-hidden="true" className="my-2 h-px w-12 bg-[#c5a46c]/70 sm:my-4 sm:w-20" />
        <p className="font-display text-lg leading-tight text-chart sm:text-2xl md:text-3xl">The adventure continues.</p>
        <p className="mt-1 max-w-[19rem] text-[11px] leading-4 text-[#f0e1cc] sm:mt-3 sm:text-sm sm:leading-5">Explore West Africa, all year round.</p>
      </div>
    </div>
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
