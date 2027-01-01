import { africaSeoGuidePaths } from "./africa-seo-guides";
import { bilingualGuidePaths } from "./bilingual-travel-guides";
import type { MetadataRoute } from "next";
import { citiesOnFile, cityIsThin } from "./cities";
import { countriesOnFile } from "./countries";
import { eventSlug } from "./event-view";
import { liveEvents, livePlacesOnFile } from "./live-directory";
import { heroGallery } from "./home-hero-gallery";
import { categoryIndex } from "./explore-categories";
import { seasonGuideIndex, visaCheck } from "./season-guides";
import { placeIsThin } from "./place-seo";
import { absoluteUrl } from "./site";
import lastmodFile from "../data/lastmod.json";

type LastMod = {
  events: string;
  places: string;
  cities: string;
  home: string;
  static: Record<string, string | null>;
};
const lastmod = lastmodFile as LastMod;

/** Pages whose content does not follow the events or places data. */
const pageOnly = new Set([
  "/about", "/privacy", "/terms", "/eula", "/cookies", "/disclosure",
  "/faq", "/list", "/get-featured", "/feedback", "/sign-in", "/visa",
]);

/** Real last-change dates from data/lastmod.json (node scripts/update-lastmod.mjs). */
function modified(path: string): Date {
  let iso: string | null | undefined;
  if (bilingualGuidePaths.includes(path)) iso = "2026-12-12";
  else if (path === "/") iso = lastmod.home;
  else if (path.startsWith("/events/") && !lastmod.static[path]) iso = lastmod.events;
  else if (path.startsWith("/place/")) iso = lastmod.places;
  else if (/^\/(cities|countries|categories)\//.test(path)) iso = lastmod.cities;
  else if (pageOnly.has(path)) iso = lastmod.static[path] ?? lastmod.events;
  else iso = [lastmod.static[path], lastmod.events].filter(Boolean).sort().at(-1);
  return new Date(iso ?? lastmod.events);
}

// Fixture /preview pages are not listed here. They also return 404 in production.

type Entry = {
  path: string;
  changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority?: number;
  images?: string[];
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, places] = await Promise.all([liveEvents(), livePlacesOnFile()]);
  // Only current homepage imagery, including the six manually selectable gallery
  // destinations and genuine directory photographs. Do not include old event flyers.
  const homeImages = [...new Set([
    ...heroGallery.map(photo => photo.src),
    "/hubs/national-theatre-lagos-card.webp",
    "/hubs/la-campagne-tropicana-card.webp",
  ])].map(absoluteUrl);

  const entries: Entry[] = [
    {
      path: "/",
      changeFrequency: "daily",
      priority: 1,
      images: homeImages,
    },
    { path: "/detty-december", changeFrequency: "daily", priority: 0.98 },
    { path: "/west-africa", changeFrequency: "weekly", priority: 0.96 },
    { path: "/guide", changeFrequency: "weekly", priority: 0.9 },
    { path: "/guides", changeFrequency: "weekly", priority: 0.92 },
    { path: "/lagos", changeFrequency: "weekly", priority: 0.94 },
    { path: "/lagos/affordable-restaurants-jollof", changeFrequency: "weekly", priority: 0.91 },
    { path: "/lagos/beach-resorts-weekend-getaways", changeFrequency: "weekly", priority: 0.91 },
    { path: "/lagos/birthday-date-night-hangouts", changeFrequency: "weekly", priority: 0.9 },
    { path: "/lagos/weekend-budget-calculator", changeFrequency: "weekly", priority: 0.92 },
    { path: "/lagos/victoria-island", changeFrequency: "weekly", priority: 0.9 },
    { path: "/lagos/ikoyi", changeFrequency: "weekly", priority: 0.9 },
    { path: "/lagos/lekki", changeFrequency: "weekly", priority: 0.9 },
    { path: "/lagos/mainland", changeFrequency: "weekly", priority: 0.9 },
    { path: "/accra", changeFrequency: "weekly", priority: 0.9 },
    { path: "/abuja", changeFrequency: "weekly", priority: 0.88 },
    ...bilingualGuidePaths.map((path) => ({ path })),
    ...africaSeoGuidePaths
      .filter((path) => !seasonGuideIndex.some((guide) => guide.path === path))
      .map((path) => ({
        path,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      })),
    { path: "/visa", changeFrequency: "monthly", priority: 0.88 },
    ...visaCheck().nationalityPages.map((page) => ({
      path: page.path,
      changeFrequency: "monthly" as const,
      priority: 0.87,
    })),
    ...seasonGuideIndex.filter((guide) => !guide.path.startsWith("/events/") || events.some((event) => `/events/${eventSlug(event)}` === guide.path || (guide.path === "/events/flytime-fest-2026" && event.sourceId === "flytime-fest-home" && /^Flytime Fest\b/.test(event.summary)))).map((guide) => ({
      path: guide.path,
      changeFrequency: "daily" as const,
      priority: 0.93,
    })),
    { path: "/events", changeFrequency: "daily", priority: 0.95 },
    { path: "/places", changeFrequency: "weekly", priority: 0.85 },
    { path: "/cities", changeFrequency: "weekly", priority: 0.85 },
    { path: "/explore", changeFrequency: "weekly", priority: 0.7 },
    { path: "/flights", changeFrequency: "weekly", priority: 0.75 },
    { path: "/map", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.5 },
    { path: "/news", changeFrequency: "daily", priority: 0.7 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.2 },
    { path: "/eula", changeFrequency: "yearly", priority: 0.2 },
    { path: "/list", changeFrequency: "monthly", priority: 0.4 },
    { path: "/get-featured", changeFrequency: "monthly", priority: 0.4 },
    { path: "/disclosure", changeFrequency: "yearly", priority: 0.2 },
    { path: "/cookies", changeFrequency: "yearly", priority: 0.2 },
    ...countriesOnFile(events, places).map((country) => ({
      path: `/countries/${country.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.86,
    })),
    ...categoryIndex(places).filter(cat => cat.count > 0).map((cat) => ({
      path: `/categories/${cat.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    })),
    ...events.map((event) => ({
      path: `/events/${eventSlug(event)}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    // Thin cities (fewer than 3 verified records) stay noindex and out of the sitemap.
    ...citiesOnFile(events, places)
      .filter((city) => !cityIsThin(city) && city.slug !== "lagos" && city.slug !== "accra" && city.slug !== "abuja")
      .map((city) => ({
        path: `/cities/${city.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    // Thin stubs stay noindex and out of the sitemap. Hub-city listings with a sourced URL are included.
    ...places
      .filter((place) => !placeIsThin(place))
      .map((place) => ({
      path: `/place/${place.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  ];

  return entries.map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: modified(entry.path),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    ...(entry.images ? { images: entry.images } : {}),
  }));
}
