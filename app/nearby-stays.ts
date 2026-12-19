import type { CircuitEvent } from "./events";
import { pinForName } from "./geo";
import { placeBySlug, placeRecordFor, type PlaceRecord } from "./place-catalog";
import { places } from "./places";

const stayCategories = new Set(["Hotels", "Short-stay", "Beach resorts"]);

export type NearbyStay = {
  place: PlaceRecord;
  /** True when a sourced pin matched the place name in the event city. */
  hasPin: boolean;
  atVenue?: true;
};

/**
 * Sourced Hotels / Short-stay rows in the same city as the event region.
 * No invented venues — empty when the region has no stay listings on file
 * (e.g. region "Ghana" with no city match).
 */
export function nearbyStaysFor(event: CircuitEvent, limit = 6, verifiedVenueStaySlug?: string): NearbyStay[] {
  if (limit < 1) return [];
  const city = event.region;
  const rows = places.filter(
    (place) => place.city === city && stayCategories.has(place.category),
  );
  const out: NearbyStay[] = [];
  const venueStay = verifiedVenueStaySlug ? placeBySlug(verifiedVenueStaySlug) : null;
  if (venueStay && venueStay.city === city && stayCategories.has(venueStay.category)) {
    out.push({
      place: venueStay,
      hasPin: Boolean(pinForName(city, venueStay.name)),
      atVenue: true,
    });
  }
  for (const place of rows) {
    if (out.length >= limit) break;
    const record = placeRecordFor(place);
    if (!record || out.some(({ place }) => place.slug === record.slug)) continue;
    out.push({
      place: record,
      hasPin: Boolean(pinForName(city, place.name)),
    });
  }
  return out;
}
