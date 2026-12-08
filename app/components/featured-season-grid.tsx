"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FEATURED_COUNT, FEATURED_OVERFLOW_ONLY, type HomeFeature } from "../home-featured";
import { compareEventStarts } from "../event-dates";
import { homeCard, homeSeeAll } from "./home-section";
import { SaveTripButton } from "./save-trip-button";

/** First FEATURED_COUNT (8) cards: a swipe rail on phones, two across on tablets, 4x2 from `lg`. */

/** Every poster fills the same 4:5 frame; wide artwork is cropped, not boxed in black. */
function PosterFrame({ feature, index }: { feature: HomeFeature; index: number }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink">
      <Image
        src={feature.poster.src}
        alt={feature.poster.alt}
        fill
        sizes="(max-width: 639px) 68vw, (max-width: 1023px) 48vw, 25vw"
        loading={index < 2 ? "eager" : "lazy"}
        className="object-cover"
      />
    </div>
  );
}

function FeaturedCard({ feature, index }: { feature: HomeFeature; index: number }) {
  return (
    <li
      className={`flex w-[68%] min-w-0 shrink-0 snap-start flex-col sm:w-auto ${homeCard}`}
    >
      <Link prefetch={false} href={feature.href} className="block" tabIndex={-1} aria-hidden="true">
        <PosterFrame feature={feature} index={index} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-3 sm:p-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-oxide">{feature.date}</p>
        <div className="min-w-0">
          <h3 className="font-display text-xl leading-tight tracking-tight sm:text-2xl sm:leading-none">
            <Link prefetch={false} href={feature.href} className="hover:text-oxide">
              {feature.artist}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-5 text-ink">{feature.title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{feature.region}</p>
        </div>
        <div className="mt-auto pt-1">
          <SaveTripButton kind="event" id={feature.tripId} />
        </div>
      </div>
    </li>
  );
}

export function FeaturedSeasonGrid({ featured, gridId = "featured-events-grid" }: { featured: HomeFeature[]; gridId?: string }) {
  const [expanded, setExpanded] = useState(false);
  const lojay = featured.find((feature) => feature.id === "lojay-the-odyssey-lagos-2026");
  const dated = featured.filter((feature) => feature.id !== lojay?.id).sort((a, b) => compareEventStarts(a.date, b.date));
  // The editorial swap applies only to this homepage display, never the calendar.
  const whip = dated.findIndex((feature) => feature.id === "whip-charm-december-2026");
  const alo = dated.findIndex((feature) => feature.id === "alo-once-upon-a-song");
  if (whip >= 0 && alo >= 0 && whip !== alo) {
    [dated[alo], dated[whip]] = [dated[whip], dated[alo]];
  }
  if (lojay) {
    // Insert after the fourth visible card; preserve the pre-existing featured order.
    const fourth = dated.filter((feature) => !FEATURED_OVERFLOW_ONLY.has(feature.id))[3];
    dated.splice(fourth ? dated.indexOf(fourth) + 1 : dated.length, 0, lojay);
  }
  const primary = dated.filter((feature) => !FEATURED_OVERFLOW_ONLY.has(feature.id));
  const overflowOnly = dated.filter((feature) => FEATURED_OVERFLOW_ONLY.has(feature.id));
  const first = primary.slice(0, FEATURED_COUNT);
  const extras = [...primary.slice(FEATURED_COUNT), ...overflowOnly];
  const visible = expanded ? dated : first;

  return (
    <div>
      <ul
        id={gridId}
        aria-label="Featured events"
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:thin] sm:mx-0 sm:scroll-px-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {visible.map((feature, index) => (
          <FeaturedCard key={feature.id} feature={feature} index={index} />
        ))}
      </ul>
      {extras.length > 0 ? (
        <div className="mt-6">
          <button
            type="button"
            className={homeSeeAll}
            aria-expanded={expanded}
            aria-controls={gridId}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded ? "Show less" : "See more"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
