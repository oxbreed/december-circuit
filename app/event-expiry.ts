import { datesOnFile } from "./event-dates";

type EventDate = { when: string; region: string; timeZone?: string; endsAt?: string };

const countryTimeZones: Record<string, string> = {
  // Nigeria: WAT. Ghana and Côte d'Ivoire: GMT, no DST.
  lagos: "Africa/Lagos",
  abuja: "Africa/Lagos",
  calabar: "Africa/Lagos",
  nigeria: "Africa/Lagos",
  accra: "Africa/Accra",
  kumasi: "Africa/Accra",
  ghana: "Africa/Accra",
  abidjan: "Africa/Abidjan",
  "cote d ivoire": "Africa/Abidjan",
  "ivory coast": "Africa/Abidjan",
};

function normalisedRegion(region: string) {
  return region.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, " ").trim();
}

function eventZone(region: string) {
  return countryTimeZones[normalisedRegion(region)] ?? "UTC";
}

function validIsoDay(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(`${day}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day;
}

function validSpan(when: string) {
  const normalized = when.trim().replace(/[–—]/g, "-").replace(/\s*-\s*/g, "-").replace(/\s+/g, " ");
  const { startDate: start, endDate = start } = datesOnFile(normalized);
  if (!validIsoDay(start) || !validIsoDay(endDate) || endDate < start) return null;
  return { start, end: endDate };
}

function localDay(now: Date, zone: string) {
  if (!Number.isFinite(now.getTime())) return null;
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const at = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value;
  return `${at("year")}-${at("month")}-${at("day")}`;
}

/** Exact source-backed ends take precedence; otherwise use inclusive local calendar days. */
export function isEventExpired(event: EventDate, now = new Date()) {
  const span = validSpan(event.when);
  if (span && event.endsAt && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(event.endsAt) &&
      validIsoDay(event.endsAt.slice(0, 10))) {
    const end = Date.parse(event.endsAt);
    if (Number.isFinite(end) && Number.isFinite(now.getTime())) return now.getTime() >= end;
  }
  let today: string | null;
  try {
    today = localDay(now, event.timeZone ?? eventZone(event.region));
  } catch {
    today = localDay(now, eventZone(event.region));
  }
  return span !== null && today !== null && span.end < today;
}

/** A headline on a particular night can expire while its festival is still active. */
export function isFeaturedNightExpired(event: EventDate, night: string, now = new Date()) {
  if (isEventExpired(event, now)) return true;
  const eventSpan = validSpan(event.when);
  const nightSpan = validSpan(night);
  if (!eventSpan || !nightSpan || nightSpan.start < eventSpan.start || nightSpan.end > eventSpan.end) return false;
  let today: string | null;
  try {
    today = localDay(now, event.timeZone ?? eventZone(event.region));
  } catch {
    today = localDay(now, eventZone(event.region));
  }
  return today !== null && nightSpan.end < today;
}

export function unexpiredEvents<T extends EventDate>(rows: readonly T[], now = new Date()): T[] {
  return rows.filter((row) => !isEventExpired(row, now));
}
