import { Suspense } from "react";
import { connection } from "next/server";
import { bilingualGuides } from "../../bilingual-travel-guides";
import { GuideLanguageLinks } from "../../components/guide-language-links";
import { DestinationDirectoryLinks } from "../../components/destination-directory-links";
import { heritageItineraryFor } from "../../city-itineraries";
import { HeritageItinerary } from "../../components/heritage-itinerary";
import { liveEvents, livePlacesOnFile } from "../../live-directory";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { disclaimer } from "../../brand";
import {
  CITY_INDEX_MIN_VERIFIED,
  citiesOnFile,
  cityBySlug,
  cityDescription,
  cityIsThin,
  cityVerifiedCount,
} from "../../cities";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { CityEventList, CityPlaceList } from "../../components/city-listings";
import { JsonLd } from "../../components/json-ld";
import {
  breadcrumbJsonLd,
  cityPlaceJsonLd,
  cityPlacesItemListJsonLd,
} from "../../jsonld";
import { countriesOnFile } from "../../countries";
import { shareImageForCity } from "../../share-images";
import { pageMetadata } from "../../site";
import { fitTitleFrom } from "../../seo";

// The source-backed date index may refresh between requests.
export const instant = false;

export function generateStaticParams() {
  return citiesOnFile().map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [events, places] = await Promise.all([liveEvents(), livePlacesOnFile()]);
  const city = cityBySlug(slug, events, places);
  if (!city) return { title: "City not found", robots: { index: false, follow: false }, alternates: { canonical: null } };
  const thin = cityIsThin(city);
  return pageMetadata({
    title: fitTitleFrom(
      city.city === "Lagos"
        ? [
            "Lagos Travel Guide: Events, Food, Beaches and Stays",
            "Lagos Travel Guide: Events, Food & Places to Stay",
          ]
        : city.city === "Accra"
          ? [
              "Accra Travel Guide: Events, Food and Places to Stay",
              "Accra Travel Guide: Events, Food & Places to Stay",
            ]
          : city.city === "Abidjan"
            ? [
                "Abidjan Travel Guide: Concerts, Food and Places to Stay",
                "Abidjan Travel Guide: Events, Food & Places to Stay",
              ]
          : [
              `${city.city} Travel Guide: Events, Food & Places to Stay`,
              `${city.city}, ${city.country}: Things to Do & Where to Stay`,
              `${city.city} City Guide: What to See, Eat and Do`,
              `${city.city}, ${city.country}: Travel, Events & Places`,
            ],
    ),
    description: cityDescription(city),
    path: `/cities/${city.slug}`,
    image: shareImageForCity(city.city),
    // Thin city rule: events + organiser places < 3 → noindex, follow.
    ...(thin
      ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }
      : {}),
  });
}

export default function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<main id="top" className="mx-auto max-w-6xl px-5 pt-28">Loading directory…</main>}><CityBody params={params} /></Suspense>;
}

async function CityBody({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const [events, places] = await Promise.all([liveEvents(), livePlacesOnFile()]);
  const city = cityBySlug(slug, events, places);
  if (!city) notFound();
  const description = cityDescription(city);
  const heritageItinerary = heritageItineraryFor(city.slug);
  const bilingualGuide = bilingualGuides.find((guide) => guide.citySlug === city.slug);
  const path = `/cities/${city.slug}`;
  const country = countriesOnFile(events, places).find((item) => item.country === city.country);
  const placesWithPins = cityPlacesItemListJsonLd(city);
  const thin = cityIsThin(city);
  const verified = cityVerifiedCount(city);

  return (
    <main
      id="top"
      className="mx-auto w-full max-w-6xl px-5 pt-28 pb-28 md:px-8 md:pt-36 lg:pb-16"
    >
      {!thin ? <JsonLd data={cityPlaceJsonLd(city)} /> : null}
      {!thin && placesWithPins ? <JsonLd data={placesWithPins} /> : null}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cities", path: "/cities" },
          ...(country
            ? [{ name: country.country, path: `/countries/${country.slug}` }]
            : []),
          { name: city.city, path },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Cities", href: "/cities" },
          ...(country
            ? [{ name: country.country, href: `/countries/${country.slug}` }]
            : []),
          { name: city.city },
        ]}
      />
      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-lagoon">
        {city.country}
      </p>
      <h1 className="mt-3 font-display text-5xl leading-none tracking-tight md:text-7xl">
        {city.city}
        <span className="mt-3 block font-sans text-lg font-normal leading-7 tracking-normal text-muted md:text-xl">
          Travel guide: upcoming events, where to stay and places to visit
        </span>
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{description}</p>
      {thin ? (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
          This city page lists {verified} verified{" "}
          {verified === 1 ? "record" : "records"} on file (confirmed events plus
          organiser pages). Pages with fewer than {CITY_INDEX_MIN_VERIFIED} are
          kept for browsing but are not offered for search indexing.
        </p>
      ) : null}

      <DestinationDirectoryLinks places={city.places} country={city.country} city={city.city} />

      {heritageItinerary ? <HeritageItinerary itinerary={heritageItinerary} /> : null}
      {bilingualGuide ? (
        <section className="mt-10 border border-ink/15 bg-chart px-5 py-6 md:px-6">
          <h2 className="font-display text-3xl tracking-tight">{city.city}: year-round travel guide</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{bilingualGuide.copy.en.description}</p>
          <GuideLanguageLinks pair={bilingualGuide} />
        </section>
      ) : null}

      <CityEventList events={city.events} cityName={city.city} />
      <CityPlaceList places={city.places} cityName={city.city} />

      <p className="mt-10 text-sm leading-7 text-muted">
        <Link href="/cities" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          All cities
        </Link>
        {" · "}
        <Link href="/places" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          All organiser pages
        </Link>
        {" · "}
        <Link href="/events" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Confirmed events
        </Link>
        {" · "}
        <Link href="/guide#entry" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Visa and entry
        </Link>
        {" · "}
        <Link href="/map" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Map
        </Link>
        {" · "}
        <Link href="/detty-december/calendar" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Detty December 2026 calendar
        </Link>
        {country ? (
          <>
            {" · "}
            <Link href={`/countries/${country.slug}`} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              {country.country} guide
            </Link>
          </>
        ) : null}
        {city.slug === "lagos" ? (
          <>
            {" · "}
            <Link href="/lagos" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              Lagos year-round guides
            </Link>
            {" · "}
            <Link href="/guides/things-to-do-in-lagos-in-december-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              Things to do in Lagos
            </Link>
          </>
        ) : null}
        {city.slug === "accra" ? (
          <>
            {" · "}
            <Link href="/guides/accra-ghana-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              Accra December guide
            </Link>
          </>
        ) : null}
        {city.slug === "abidjan" ? (
          <>
            {" · "}
            <Link href="/guides/abidjan-december-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              Abidjan December guide
            </Link>
            {" · "}
            <Link href="/guides/abidjan-decembre-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              Guide Abidjan décembre
            </Link>
          </>
        ) : null}
      </p>
      <p className="mt-6 max-w-xl text-sm leading-7 text-muted">{disclaimer}</p>
    </main>
  );
}
