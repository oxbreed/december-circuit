"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FEATURED_RAIL_PAGE, initialRailCount, nextRailCount, type RailCard } from "../featured-rail-count";
import { homeCard, homeSeeAll } from "./home-section";
import { SaveTripButton } from "./save-trip-button";

/** First row: a swipe rail on phones, two across on tablets, four from `lg`. */

function PosterFrame({ feature, index }: { feature: RailCard; index: number }) {
  if (!feature.poster) {
    return (
      <div aria-hidden="true" className="flex aspect-[4/5] w-full items-end bg-ink p-4">
        <p className="font-display text-3xl leading-none tracking-tight text-chart">{feature.artist}</p>
      </div>
    );
  }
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

function FeaturedCard({ feature, index }: { feature: RailCard; index: number }) {
  return (
    <li className={`flex w-[68%] min-w-0 shrink-0 snap-start flex-col sm:w-auto ${homeCard}`}>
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

export function FeaturedSeasonGrid({
  top,
  more,
  gridId = "featured-events-grid",
}: {
  top: RailCard[];
  more: RailCard[];
  gridId?: string;
}) {
  const total = top.length + more.length;
  const initial = initialRailCount(top.length, total);
  const [shown, setShown] = useState(initial);
  const visible = [...top, ...more].slice(0, shown);
  const expanded = shown > initial;
  const complete = shown >= total;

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
      {total > initial ? (
        <div className="mt-6">
          <button
            type="button"
            className={homeSeeAll}
            aria-expanded={expanded}
            aria-controls={gridId}
            onClick={() => setShown((count) => (complete ? initial : nextRailCount(count, top.length, total, FEATURED_RAIL_PAGE)))}
          >
            {complete ? "Show less" : "Show more"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
