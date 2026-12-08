import { events } from "./events";
import { compareEventStarts } from "./event-dates";
import { isFeaturedNightExpired } from "./event-expiry";
import { eventSlug, presentEvent } from "./event-view";
import { heroNightSlides, type HeroSlide, type HeroPosterSlide } from "./hero-nightlife";
import { homeFeaturesFrom } from "./home-featured";
import { landmarks } from "./landmarks";

/**
 * Event posters after the featured ones, shown before the city night photos.
 * Each points at an existing sourced event row; a missing row or poster is skipped.
 */
const morePosterKeys: ReadonlyArray<{ poster: string; sourceId: string; when?: string; date?: string }> = [
  { poster: "/landmarks/iconiq-fest-abuja-2026.jpg", sourceId: "iconiq-fest", when: "16 December" },
  { poster: "/landmarks/afrofuture-future-club-2026.jpg", sourceId: "afrofuture-residency" },
  { poster: "/landmarks/detty-december-fest-summer-walker-2026.jpg", sourceId: "detty-december-fest", date: "27 December" },
  { poster: "/landmarks/detty-december-fest-young-thug-2026.jpg", sourceId: "detty-december-fest", date: "28 December" },
  { poster: "/landmarks/detty-december-fest-2026.jpg", sourceId: "detty-december-fest" },
  { poster: "/landmarks/victony-bonfire-experience-2026.jpg", sourceId: "victony-bonfire-lagos" },
  { poster: "/landmarks/alo-once-upon-a-song-2026.jpg", sourceId: "alo-once-upon-a-song" },
  { poster: "/landmarks/carnival-calabar-2026.jpg", sourceId: "carnival-calabar", when: "26-30 December" },
];

function creditLabel(credit: string | undefined) {
  return credit ? credit.replace(/\s*https?:\/\/\S+$/, "").replace(/\.$/, "") : undefined;
}

/**
 * Homepage hero carousel: dated event posters in chronological order,
 * one slide per poster, then the undated city night photos.
 * Changes only the carousel; card fallbacks in share-images.ts still follow
 * the landmarks.ts order.
 */
export function homeHeroSlides(rows = events, now = new Date()): HeroSlide[] {
  const slides: HeroPosterSlide[] = [];
  const seen = new Set<string>();

  const eventsByHref = new Map(rows.map((event) => [`/events/${eventSlug(event)}`, event]));
  for (const feature of homeFeaturesFrom(rows)) {
    const event = eventsByHref.get(feature.href);
    if (!event || seen.has(feature.poster.src) || isFeaturedNightExpired(event, feature.date, now)) continue;
    seen.add(feature.poster.src);
    slides.push({
      kind: "poster",
      src: feature.poster.src,
      alt: feature.poster.alt,
      place: `${feature.artist}, ${feature.title}`,
      city: feature.region,
      date: feature.date,
      href: feature.href,
      credit: creditLabel(feature.poster.credit),
      creditUrl: feature.poster.creditUrl,
    });
  }

  for (const key of morePosterKeys) {
    if (seen.has(key.poster)) continue;
    const event = rows.find(
      (row) => row.sourceId === key.sourceId && (key.when === undefined || row.when === key.when),
    );
    const shot = landmarks.find((item) => item.src === key.poster);
    if (!event || !shot || isFeaturedNightExpired(event, key.date ?? event.when, now)) continue;
    seen.add(key.poster);
    const view = presentEvent(event);
    slides.push({
      kind: "poster",
      src: shot.src,
      alt: shot.alt ?? `${shot.name}, ${shot.city}`,
      place: shot.name,
      city: view.region,
      date: key.date ?? event.when,
      href: view.href,
      credit: creditLabel(shot.credit),
      creditUrl: shot.creditUrl,
    });
  }

  return [...slides.sort((a, b) => compareEventStarts(a.date, b.date)), ...heroNightSlides];
}

/**
 * The homepage hero slideshow: the ONE place to change which posters it shows.
 * Add or remove rows here; the visible slides are sorted by event date.
 *
 * Each row names a poster already in `homeHeroSlides()` (the featured posters in
 * home-featured.ts and the extra ones above), so the caption, date and link always come from a
 * sourced event row. No events are invented here: a `src` with no matching slide is skipped.
 * Pick posters that are roughly 4:5 portrait; the stage frame is 4:5 and crops with object-cover,
 * so a landscape banner would lose most of its artwork.
 */
export const HERO_POSTER_SLIDES: ReadonlyArray<{
  /** Public path of the poster, as in landmarks.ts. */
  src: string;
  /** Optional CSS object-position for the 4:5 crop, e.g. "50% 30%". Default is centred. */
  objectPosition?: string;
}> = [
  { src: "/landmarks/tungba-christmas-portrait-2026.webp" },
  { src: "/landmarks/olamide-ybnl-reunion-2026.jpg" },
  { src: "/landmarks/live-out-loud-wizkid-abuja-2026.jpg" },
  { src: "/landmarks/asake-money-in-lagos-2026.jpg" },
  { src: "/landmarks/apitainment-seyi-vibez-abuja-2026.jpg" },
  { src: "/landmarks/coca-cola-rhythm-unplugged-2026.jpg" },
  { src: "/landmarks/lagbaja-afrojazz-fest-2026.jpg" },
  { src: "/landmarks/adekunle-gold-greatest-showman-2026.jpg" },
  { src: "/landmarks/iconiq-fest-abuja-2026.jpg" },
  { src: "/landmarks/abe-lagos-christmas-night-2026.jpg" },
];

export type HeroStagePoster = {
  /** Public path of the poster image. */
  src: string;
  alt: string;
  /** Headline of the caption, e.g. "Olamide, YBNL: The Reunion, Future Fest '26". */
  title: string;
  /** City shown beside the date. */
  place: string;
  /** The night shown on the poster, e.g. "18 December". */
  date: string;
  /** Internal event page. */
  href: string;
  credit?: string;
  creditUrl?: string;
  /** CSS object-position for the 4:5 crop, e.g. "50% 30%". */
  objectPosition?: string;
};

/** Dated slideshow posters, earliest first. Missing or expired rows are skipped. */
export function heroStagePosters(rows = events): HeroStagePoster[] {
  const all = homeHeroSlides(rows);
  const posters: HeroStagePoster[] = [];
  for (const pick of HERO_POSTER_SLIDES) {
    const slide = all.find((item) => item.kind === "poster" && item.src === pick.src);
    if (!slide || slide.kind !== "poster") continue;
    posters.push({
      src: slide.src,
      alt: slide.alt,
      title: slide.place,
      place: slide.city,
      date: slide.date,
      href: slide.href,
      credit: slide.credit,
      creditUrl: slide.creditUrl,
      objectPosition: pick.objectPosition,
    });
  }
  return posters.sort((a, b) => compareEventStarts(a.date, b.date));
}
