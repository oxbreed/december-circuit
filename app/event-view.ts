import { whenSlugWithYear } from "./event-dates";
import { eventKind } from "./event-kind";
import { events, type CircuitEvent } from "./events";

export const eventCategory = "Confirmed event";

/** Editorial label used when the primary `url` is a named news or magazine report. */
export function isNewsSource(event: Pick<CircuitEvent, "urlLabel">) {
  return event.urlLabel === "News report";
}

const NEWS_PUBLICATIONS: Record<string, string> = {
  "pulse.ng": "Pulse",
  "essence.com": "Essence",
  "stylerave.com": "Style Rave",
  "guardian.ng": "The Guardian",
  "myjoyonline.com": "MyJoyOnline",
  "dailypost.com.gh": "Daily Post",
  "punchng.com": "Punch",
  "leadership.ng": "Leadership",
};

/** Short publication name from a news URL. Unknown hosts fall back to the first domain label. */
export function publicationNameFromUrl(url: string) {
  try {
    const host = new URL(url).hostname.replace(/^www\./i, "").toLowerCase();
    if (NEWS_PUBLICATIONS[host]) return NEWS_PUBLICATIONS[host];
    const first = host.split(".")[0] ?? "";
    if (!first) return host || "the report";
    return first.charAt(0).toUpperCase() + first.slice(1);
  } catch {
    return "the report";
  }
}

function slugToken(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Pre-2026 ranking pass: region+when, title truncated to 48 chars when same-day
 * collisions. Kept only so slug_history can 301 old URLs → eventSlug().
 */
export function legacyEventSlug(
  event: Pick<CircuitEvent, "region" | "when" | "summary">,
) {
  const base = slugToken(`${event.region}-${event.when}`);
  const sameWhen = events.filter(
    (row) => row.region === event.region && row.when === event.when,
  ).length;
  if (sameWhen <= 1) return base;
  const title = slugToken(eventNameAndVenue(event.summary).name).slice(0, 48);
  return title ? `${base}-${title}` : base;
}

/**
 * Stable year-based untruncated slug: region + when (with year) + full title.
 * Never invents events — only routes existing sourced rows.
 */
export function eventSlug(
  event: Pick<CircuitEvent, "region" | "when" | "summary" | "slug">,
) {
  if (event.slug && event.slug.trim()) return slugToken(event.slug);
  const region = slugToken(event.region);
  const whenPart = whenSlugWithYear(event.when);
  const title = slugToken(eventNameAndVenue(event.summary).name);
  const base = `${region}-${whenPart}`;
  return title ? `${base}-${title}` : base;
}

/** Resolve a public slug to a sourced event (current or legacy). */
export function eventBySlug(slug: string, list: readonly CircuitEvent[] = events) {
  const current = list.find((item) => eventSlug(item) === slug);
  if (current) return { event: current, canonical: true as const };
  const legacy = list.find((item) => legacyEventSlug(item) === slug);
  if (legacy) return { event: legacy, canonical: false as const };
  return null;
}

/** Old → new pairs for redirects / next.config (only when they differ). */
export function slugHistory(): { from: string; to: string }[] {
  const pairs: { from: string; to: string }[] = [];
  const seen = new Set<string>();
  for (const event of events) {
    const from = legacyEventSlug(event);
    const to = eventSlug(event);
    if (from === to || seen.has(from)) continue;
    seen.add(from);
    pairs.push({ from, to });
  }
  return pairs;
}

const atThe = " at the ";
const eko = ", Eko Convention Centre";

export function eventNameAndVenue(summary: string) {
  const at = summary.indexOf(atThe);
  if (at !== -1) {
    return {
      name: summary.slice(0, at).replace(/,\s*$/, ""),
      venue: summary.slice(at + atThe.length).replace(/\.$/, ""),
    };
  }

  const centre = summary.indexOf(eko);
  if (centre !== -1) {
    return {
      name: summary.slice(0, centre),
      venue: "Eko Convention Centre",
    };
  }

  const sentence = summary.split(". ")[0]?.replace(/\.$/, "") ?? summary;
  return { name: sentence, venue: null };
}

export type DateFace =
  | { kind: "single"; month: string; day: string }
  | { kind: "range"; month: string; day: string }
  | {
      kind: "span";
      fromDay: string;
      fromMonth: string;
      fromYear: string;
      toDay: string;
      toMonth: string;
      toYear: string;
    }
  | { kind: "text"; text: string };

export function dateFace(when: string): DateFace {
  const span = when.match(
    /^(\d{1,2}) ([A-Za-z]+) (\d{4}) to (\d{1,2}) ([A-Za-z]+) (\d{4})$/,
  );
  if (span) {
    return {
      kind: "span",
      fromDay: span[1],
      fromMonth: span[2].slice(0, 3).toUpperCase(),
      fromYear: span[3],
      toDay: span[4],
      toMonth: span[5].slice(0, 3).toUpperCase(),
      toYear: span[6],
    };
  }

  const range = when.match(/^(\d{1,2})-(\d{1,2}) ([A-Za-z]+)$/);
  if (range) {
    return {
      kind: "range",
      day: `${range[1]}–${range[2]}`,
      month: range[3].slice(0, 3).toUpperCase(),
    };
  }

  const single = when.match(/^(\d{1,2}) ([A-Za-z]+)$/);
  if (single) {
    return {
      kind: "single",
      day: single[1],
      month: single[2].slice(0, 3).toUpperCase(),
    };
  }

  return { kind: "text", text: when };
}

export function eventNote(summary: string, name: string, venue: string | null) {
  let rest = summary;
  if (rest.startsWith(name)) rest = rest.slice(name.length);
  rest = rest.replace(/^[,.\s]+/, "");
  if (venue && rest.startsWith(`at the ${venue}`)) {
    rest = rest.slice(`at the ${venue}`.length);
  } else if (venue && rest.startsWith(venue)) {
    rest = rest.slice(venue.length);
  }
  rest = rest.replace(/^[,.\s]+/, "").trim();
  return rest.length > 0 ? rest : null;
}

export function presentEvent(event: CircuitEvent) {
  const parsed = eventNameAndVenue(event.summary);
  const name = event.name ?? parsed.name;
  const venue = event.venue ?? parsed.venue;
  const slug = eventSlug(event);
  return {
    slug,
    name,
    venue,
    note: eventNote(event.summary, name, parsed.venue),
    category: event.listingType === "travel-package" ? "Travel package" : event.listingType === "invitation-only" ? "Invitation only" : (eventKind(event) ?? eventCategory),
    region: event.region,
    when: event.when,
    summary: event.summary,
    href: `/events/${slug}`,
  };
}

const planCheckDate = "25 October 2026";

const openedSources = new Set([
  "https://www.dmwhq.com/residency",
  "https://dettydecfest.com/",
  "https://www.essence.com/entertainment/brandy-flytimes-house-of-r-and-b/",
  "https://www.stylerave.com/rhythm-unplugged-2026-headliners/",
  "https://www.carnival.crossriverstate.gov.ng/",
  "https://www.carnival.crossriverstate.gov.ng/schedule",
  "https://www.myjoyonline.com/gta-unveils-december-in-gh-2026-calendar-with-150-events/",
]);

export function checkedOn(event: Pick<CircuitEvent, "url">) {
  if (!event.url || !openedSources.has(event.url)) return null;
  return `Checked ${planCheckDate}`;
}

export function eventsInRegionOrder<T extends { region: string }>(rows: T[]) {
  const rank = (region: string) => (region === "Lagos" ? 0 : region === "Calabar" ? 1 : 2);
  return rows
    .map((row, index) => ({ row, index }))
    .sort((a, b) => rank(a.row.region) - rank(b.row.region) || a.index - b.index)
    .map((item) => item.row);
}
