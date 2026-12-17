import { eventDateSpan } from "./event-dates";
import type { CircuitEvent } from "./events";
import { presentEvent } from "./event-view";
import { posterForEvent, posterFrom, homeFeatureKeys, type HomePoster } from "./home-featured";
import { landmarks } from "./landmarks";
import { eventTripId } from "./trip";
import { upcomingEventsFrom } from "./upcoming-events";
import type { RailCard } from "./featured-rail-count";

export { FEATURED_RAIL_PAGE, initialRailCount, nextRailCount } from "./featured-rail-count";
export type { RailCard } from "./featured-rail-count";

type TopSpec = {
  id: string;
  sourceId: string;
  when: string;
  artist: string;
  title: string;
  /** Poster already on file for this listing. Omitted when none exists. */
  posterId?: string;
};

/**
 * Homepage order. Each row is an existing listing, matched by sourceId and when
 * so a shared sourceId (Flytime Fest and Flytime Circle) cannot collide.
 */
const topSpecs: readonly TopSpec[] = [
  {
    id: "flytime-fest",
    sourceId: "flytime-fest-home",
    when: "22-24 December",
    artist: "Flytime Fest",
    title: "Davido, Wizkid, Ayra Starr, Babyface, Aṣa",
  },
  {
    id: "afrofuture-residency",
    sourceId: "afrofuture-residency",
    when: "16-31 December",
    artist: "AfroFuture",
    title: "Future Club, Accra",
    posterId: "afrofuture-residency",
  },
  {
    id: "fuze-festival",
    sourceId: "fuze-festival-tikkbay",
    when: "19 December",
    artist: "FUZE Festival 5.0",
    title: "Flavour, Tiwa Savage, Adekunle Gold",
  },
  {
    id: "rapperholic",
    sourceId: "rapperholic-home",
    when: "25 December",
    artist: "Rapperholic",
    title: "Sarkodie, Grand Arena",
  },
  {
    id: "fally-ipupa",
    sourceId: "fally-ipupa-tikerama",
    when: "24-25 December",
    artist: "Fally Ipupa",
    title: "Stade Félix Houphouët-Boigny",
  },
  {
    id: "promiseland",
    sourceId: "promiseland-home",
    when: "26 December",
    artist: "Promiseland",
    title: "King Promise, GHUD Park",
  },
  {
    id: "future-fest",
    sourceId: "future-fest-pulse",
    when: "11-20 December",
    artist: "Future Fest",
    title: "Asake, Lagos",
    posterId: "asake-mney-in-lagos",
  },
  {
    id: "cavy-fest-lagos",
    sourceId: "cavy-fest-lagos",
    when: "27 December",
    artist: "Cavy Fest",
    title: "The Cavemen, Muri Okunola Park",
  },
  {
    id: "swaguu-live",
    sourceId: "swaguu-live-mainland",
    when: "29 December",
    artist: "Seyi Vibez",
    title: "Swaguu Live, Tafawa Balewa Square",
  },
  {
    id: "zaama-disco",
    sourceId: "zaama-disco-dailypost",
    when: "20 December",
    artist: "Zaama Disco",
    title: "Black Sherif, Accra",
    posterId: "black-sherif-zaama-disco",
  },
];

function listedPoster(event: CircuitEvent, posterId?: string): HomePoster | undefined {
  if (!posterId) {
    const exact = posterForEvent(event);
    return exact ?? undefined;
  }
  const key = homeFeatureKeys.find((item) => item.id === posterId && item.sourceId === event.sourceId);
  const shot = key ? landmarks.find((item) => item.src === key.poster) : undefined;
  return shot ? posterFrom(shot) : undefined;
}

function cardFrom(event: CircuitEvent, spec?: TopSpec): RailCard {
  const view = presentEvent(event);
  return {
    id: spec?.id ?? view.slug,
    artist: spec?.artist ?? view.name,
    title: spec?.title ?? (view.venue || view.region),
    date: event.when,
    region: view.region,
    href: view.href,
    tripId: eventTripId(event),
    poster: spec ? listedPoster(event, spec.posterId) : (posterForEvent(event) ?? undefined),
  };
}

export function featuredRailFrom(listed: readonly CircuitEvent[], now = new Date()) {
  const upcoming = upcomingEventsFrom(now, listed);
  const used = new Set<string>();
  const top: RailCard[] = [];
  for (const spec of topSpecs) {
    const event = upcoming.find((row) => row.sourceId === spec.sourceId && row.when === spec.when);
    if (!event) continue;
    const card = cardFrom(event, spec);
    if (used.has(card.href)) continue;
    used.add(card.href);
    top.push(card);
  }
  const more = upcoming
    .filter((event) => !used.has(presentEvent(event).href))
    .map((event) => cardFrom(event));
  return { top, more };
}

export function railIsDateOrdered(cards: readonly RailCard[]) {
  const starts = cards.map((card) => eventDateSpan(card.date)?.start ?? "9999");
  return starts.every((day, index) => index === 0 || starts[index - 1] <= day);
}
