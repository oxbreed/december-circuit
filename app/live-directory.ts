import { cache } from "react";
import { cacheLife } from "next/cache";
import { isFeaturedNightExpired, unexpiredEvents } from "./event-expiry";
import { events } from "./events";
import { homeFeatureKeys, homeFeaturesFrom, type HomeFeature, type HomeFeatureKey } from "./home-featured";
import { landmarks, type FramePhoto } from "./landmarks";
import { places, type Place } from "./places";
import { placesOnFile, type PlaceRecord, placeSlug } from "./place-catalog";
import {
  listPublicDirectoryEntries,
  mergeEventsWithEntries,
  mergeFeaturedWithEntries,
  mergeLandmarksWithEntries,
  mergePlacesWithEntries,
  placementFromEntry,
  isLiveNow,
} from "./directory-entries";
import { eventBySlug, eventSlug } from "./event-view";
import type { CircuitEvent } from "./events";

async function loadPublishedEvents(): Promise<CircuitEvent[]> {
  "use cache";
  cacheLife({ stale: 0, revalidate: 60, expire: 300 });
  const entries = await listPublicDirectoryEntries();
  return entries.length ? mergeEventsWithEntries(events, entries) : events;
}

export const liveEvents = cache(async () => unexpiredEvents(await loadPublishedEvents()));

/** Public detail access only; never use this as an upcoming feed. */
export async function reviewEventBySlug(slug: string) {
  return eventBySlug(slug, await loadPublishedEvents());
}

// Publication windows use the current time. Evaluate inside a short-lived
// cache, as with live events, so populated directories can prerender.
async function loadLivePlaceOverlays(): Promise<Place[] | null> {
  "use cache";
  cacheLife({ stale: 0, revalidate: 60, expire: 300 });
  const entries = await listPublicDirectoryEntries();
  return entries.length ? mergePlacesWithEntries(places, entries) : null;
}

export const livePlaces = cache(async (): Promise<Place[]> => {
  return (await loadLivePlaceOverlays()) ?? places;
});

export const livePlacesOnFile = cache(async (): Promise<PlaceRecord[]> => {
  const list = await livePlaces();
  if (list === places) return placesOnFile();
  const used = new Map<string, number>();
  return list.map((place) => {
    let slug = place.slug ?? placeSlug(place);
    const n = (used.get(slug) ?? 0) + 1;
    used.set(slug, n);
    if (n > 1) slug = `${slug}-${n}`;
    return { ...place, slug };
  });
});

export const liveLandmarks = cache(async (): Promise<FramePhoto[]> => {
  const entries = await listPublicDirectoryEntries();
  if (entries.length === 0) return landmarks;
  return mergeLandmarksWithEntries(landmarks, entries);
});

export const liveFeaturedKeys = cache(async (): Promise<HomeFeatureKey[]> => {
  const entries = await listPublicDirectoryEntries();
  if (entries.length === 0) return [...homeFeatureKeys];
  return mergeFeaturedWithEntries(homeFeatureKeys, entries);
});

async function loadLiveHomeFeatures(): Promise<HomeFeature[]> {
  "use cache";
  cacheLife({ stale: 0, revalidate: 60, expire: 300 });
  const [keys, listed, shots] = await Promise.all([liveFeaturedKeys(), liveEvents(), liveLandmarks()]);
  // homeFeaturesFrom is bound to module landmarks/events; rebuild from keys here.
  const { posterFrom } = await import("./home-featured");
  const { presentEvent } = await import("./event-view");
  const { eventTripId } = await import("./trip");
  const features: HomeFeature[] = [];
  const now = new Date();
  for (const key of keys) {
    const event = listed.find((row) => row.sourceId === key.sourceId && (!key.when || row.when === key.when));
    const poster = shots.find((row) => row.src === key.poster);
    if (!event || !poster || isFeaturedNightExpired(event, key.date, now)) continue;
    const view = presentEvent(event);
    features.push({
      id: key.id,
      artist: key.artist,
      title: key.title,
      date: key.date,
      region: view.region,
      href: view.href,
      tripId: eventTripId(event),
      poster: posterFrom(poster),
    });
  }
  return features;
}

export const liveHomeFeatures = cache(loadLiveHomeFeatures);

export async function liveEventBySlug(slug: string) {
  const listed = await liveEvents();
  return eventBySlug(slug, listed);
}

export async function livePlaceBySlug(slug: string) {
  const listed = await livePlacesOnFile();
  return listed.find((place) => place.slug === slug) ?? null;
}

async function loadLivePlacements() {
  "use cache";
  cacheLife({ stale: 0, revalidate: 60, expire: 300 });
  const entries = await listPublicDirectoryEntries();
  return entries
    .filter((row) => row.kind === "placement" && isLiveNow(row))
    .map(placementFromEntry)
    .filter((row): row is NonNullable<typeof row> => Boolean(row));
}

export const livePlacements = cache(loadLivePlacements);

export function eventPublicHref(event: CircuitEvent) {
  return `/events/${eventSlug(event)}`;
}
