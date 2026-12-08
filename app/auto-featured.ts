import { eventDateSpan } from "./event-dates";
import { isEventExpired } from "./event-expiry";
import type { CircuitEvent } from "./events";
import { presentEvent } from "./event-view";
import type { HomeFeature } from "./home-featured";
import { eventTripId } from "./trip";

const zones = new Set([
  "Africa/Abidjan", "Africa/Accra", "Africa/Bamako", "Africa/Banjul",
  "Africa/Bissau", "Africa/Conakry", "Africa/Dakar", "Africa/Freetown",
  "Africa/Lagos", "Africa/Lome", "Africa/Monrovia", "Africa/Niamey",
  "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Atlantic/Cape_Verde",
]);
const latestVerificationMs = 14 * 24 * 60 * 60 * 1000;

function validDay(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const value = new Date(day + "T00:00:00Z");
  return Number.isFinite(value.getTime()) && value.toISOString().slice(0, 10) === day;
}

function secureLink(value: string | undefined) {
  if (!value) return false;
  try {
    const link = new URL(value);
    return link.protocol === "https:" && !link.username && !link.password;
  } catch {
    return false;
  }
}

export function selectAutoFeatured(
  events: readonly CircuitEvent[],
  manualHrefs: readonly string[],
  now: Date = new Date(),
): HomeFeature[] {
  const seen = new Set(manualHrefs);
  const picked: HomeFeature[] = [];
  const candidates = events.flatMap((event) => {
    const meta = event.autoFeatured;
    const poster = event.poster;
    const span = eventDateSpan(event.when);
    if (!meta?.artist.trim() || !event.venue?.trim() || !event.timeZone || !zones.has(event.timeZone) ||
        !secureLink(meta.officialUrl) || !secureLink(event.ticketsUrl ?? event.url) ||
        !poster?.alt.trim() || !poster.credit.trim() ||
        !/^\/landmarks\/[a-z0-9][a-z0-9._-]*\.(jpe?g|png|webp)$/i.test(poster.src) ||
        !["organiser-cleared", "licensed"].includes(meta.posterRights) ||
        !span || !validDay(span.start) || !validDay(span.end) || span.end < span.start ||
        !validDay(meta.verifiedOn) || isEventExpired(event, now)) return [];
    const age = now.getTime() - Date.parse(meta.verifiedOn);
    if (!Number.isFinite(age) || age < 0 || age > latestVerificationMs) return [];
    return [{ event, meta, poster, day: span.start }];
  }).sort((a, b) => a.day.localeCompare(b.day) || a.meta.artist.localeCompare(b.meta.artist));
  for (const { event, meta, poster } of candidates) {
    const view = presentEvent(event);
    if (seen.has(view.href)) continue;
    seen.add(view.href);
    picked.push({
      id: "auto:" + view.href,
      artist: meta.artist,
      title: view.name,
      date: event.when,
      region: view.region,
      href: view.href,
      tripId: eventTripId(event),
      poster: { ...poster, name: view.name, city: view.region, creditUrl: meta.officialUrl },
    });
    if (picked.length === 2) break;
  }
  return picked;
}
