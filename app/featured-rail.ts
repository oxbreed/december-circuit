import { isFeaturedNightExpired } from "./event-expiry";
import { eventDateSpan } from "./event-dates";
import type { CircuitEvent } from "./events";
import { presentEvent } from "./event-view";
import { selectAutoFeatured } from "./auto-featured";
import {
  homeFeatureKeys,
  posterForEvent,
  posterFrom,
  type HomeFeatureKey,
  type HomePoster,
} from "./home-featured";
import { landmarks } from "./landmarks";
import { eventTripId } from "./trip";
import { upcomingEventsFrom } from "./upcoming-events";
import type { RailCard } from "./featured-rail-count";

export { FEATURED_RAIL_PAGE, initialRailCount, nextRailCount } from "./featured-rail-count";
export type { RailCard } from "./featured-rail-count";

type AddedSpec = {
  id: string;
  sourceId: string;
  when: string;
  artist: string;
  title: string;
  /** Local copy of an organiser image already seen on the sourced page. */
  poster?: HomePoster;
};

/**
 * New shows added beside the existing featured cards. Only events with a
 * picture are listed. AfroFuture, Zaama Disco and Future Fest are omitted
 * here because those listings are already in homeFeatureKeys.
 */
const addedWithImages: readonly AddedSpec[] = [
  {
    id: "fuze-festival",
    sourceId: "fuze-festival-tikkbay",
    when: "19 December",
    artist: "FUZE Festival 5.0",
    title: "Flavour, Tiwa Savage, Adekunle Gold",
    poster: {
      src: "/events/fuze-festival-2026.webp",
      alt: "FUZE Festival 5.0 poster with Flavour, Tiwa Savage, Adekunle Gold, Fola and OG Abbah, Tafawa Balewa Square, 19 December 2026",
      name: "FUZE Festival 5.0",
      city: "Lagos",
      credit: "Stanbic IBTC Pension Managers, via the TikkBay listing.",
      creditUrl: "https://www.tikkbay.com/discover-listings/fuze-festival-50-eFYbNO",
    },
  },
  {
    id: "rapperholic",
    sourceId: "rapperholic-home",
    when: "25 December",
    artist: "Rapperholic",
    title: "Sarkodie, Grand Arena",
    poster: {
      src: "/events/rapperholic-2026.webp",
      alt: "Sarkodie, from the Rapperholic concert site, Grand Arena, Accra, 25 December 2026",
      name: "Rapperholic",
      city: "Accra",
      credit: "Rapperholic / Sarkodie, organiser site.",
      creditUrl: "https://rapperholic.com/",
    },
  },
  {
    id: "fally-ipupa",
    sourceId: "fally-ipupa-tikerama",
    when: "24-25 December",
    artist: "Fally Ipupa",
    title: "Stade Félix Houphouët-Boigny",
    poster: {
      src: "/events/fally-ipupa-abidjan-2026.webp",
      alt: "Fally Ipupa concert poster for 24 and 25 December 2026 at Stade Félix Houphouët-Boigny, Abidjan",
      name: "Fally Ipupa",
      city: "Abidjan",
      credit: "Tikerama event cover.",
      creditUrl: "https://tikerama.com/fr/evenements/fally-ipupa-en-concert-au-stade-fhb",
    },
  },
  {
    id: "promiseland",
    sourceId: "promiseland-home",
    when: "26 December",
    artist: "Promiseland",
    title: "King Promise, GHUD Park",
    poster: {
      src: "/events/promiseland-2026.webp",
      alt: "Promiseland 2026 with King Promise at GHUD Park, Accra, 26 December",
      name: "Promiseland",
      city: "Accra",
      credit: "Promiseland, organiser site.",
      creditUrl: "https://promiseland.online/",
    },
  },
];

function keyPoster(key: HomeFeatureKey): HomePoster | undefined {
  const shot = landmarks.find((item) => item.src === key.poster);
  return shot ? posterFrom(shot) : undefined;
}

function cardFromKey(event: CircuitEvent, key: HomeFeatureKey): RailCard {
  const view = presentEvent(event);
  return {
    id: key.id,
    artist: key.artist,
    title: key.title,
    date: key.date,
    region: view.region,
    href: view.href,
    tripId: eventTripId(event),
    poster: keyPoster(key),
  };
}

function cardFromEvent(event: CircuitEvent, spec?: AddedSpec): RailCard {
  const view = presentEvent(event);
  const poster = spec?.poster ?? posterForEvent(event) ?? undefined;
  return {
    id: spec?.id ?? view.slug,
    artist: spec?.artist ?? view.name,
    title: spec?.title ?? (view.venue || view.region),
    date: event.when,
    region: view.region,
    href: view.href,
    tripId: eventTripId(event),
    poster,
  };
}

function findKeyEvent(listed: readonly CircuitEvent[], key: HomeFeatureKey) {
  return listed.find(
    (row) => row.sourceId === key.sourceId && (key.when === undefined || row.when === key.when),
  );
}

/**
 * The same featured cards as before, plus imaged upcoming extras, ordered by
 * start date. A range such as 16–31 December sorts on 16 December. Same-day
 * cards keep their previous relative order. Expired nights drop out.
 */
export function featuredRailFrom(listed: readonly CircuitEvent[], now = new Date()) {
  const upcoming = upcomingEventsFrom(now, listed);
  const top: RailCard[] = [];
  const seenIds = new Set<string>();

  for (const key of homeFeatureKeys) {
    const event = findKeyEvent(upcoming, key);
    if (!event || isFeaturedNightExpired(event, key.date, now)) continue;
    const card = cardFromKey(event, key);
    if (seenIds.has(card.id)) continue;
    seenIds.add(card.id);
    top.push(card);
  }

  const lojay = upcoming.find((event) => event.slug === "lojay-the-odyssey-lagos-2026" && event.poster);
  if (lojay && !seenIds.has("lojay-the-odyssey-lagos-2026")) {
    const view = presentEvent(lojay);
    top.push({
      id: "lojay-the-odyssey-lagos-2026",
      artist: "Lojay",
      title: "The Odyssey, Terra Kulture",
      date: lojay.when,
      region: view.region,
      href: view.href,
      tripId: eventTripId(lojay),
      poster: { ...lojay.poster!, name: "Lojay: The Odyssey", city: view.region },
    });
    seenIds.add("lojay-the-odyssey-lagos-2026");
  }

  const usedHrefs = new Set(top.map((card) => card.href));
  for (const spec of addedWithImages) {
    const event = upcoming.find((row) => row.sourceId === spec.sourceId && row.when === spec.when);
    if (!event || !spec.poster) continue;
    const card = cardFromEvent(event, spec);
    if (usedHrefs.has(card.href) || seenIds.has(card.id)) continue;
    usedHrefs.add(card.href);
    seenIds.add(card.id);
    top.push(card);
  }

  const reserved = selectAutoFeatured(upcoming, [...usedHrefs], now).map((card) => card.href);
  for (const href of reserved) usedHrefs.add(href);

  const more = upcoming.flatMap((event) => {
    const view = presentEvent(event);
    if (usedHrefs.has(view.href)) return [];
    const poster = posterForEvent(event);
    if (!poster) return [];
    usedHrefs.add(view.href);
    return [cardFromEvent(event)];
  });

  const ordered = [...top, ...more]
    .map((card, index) => ({ card, index, start: eventDateSpan(card.date)?.start ?? "9999" }))
    .sort((a, b) => a.start.localeCompare(b.start) || a.index - b.index)
    .map((row) => row.card);

  return { top: ordered, more: [] };
}

export function railIsDateOrdered(cards: readonly RailCard[]) {
  const starts = cards.map((card) => eventDateSpan(card.date)?.start ?? "9999");
  return starts.every((day, index) => index === 0 || starts[index - 1] <= day);
}
