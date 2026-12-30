import { Suspense } from "react";
import { connection } from "next/server";
import { bilingualGuides } from "../bilingual-travel-guides";
import { GuideLanguageLinks } from "../components/guide-language-links";
import { heritageItineraries, heritageItineraryHref } from "../city-itineraries";
import { liveEvents, livePlacesOnFile } from "../live-directory";
import Link from "next/link";
import { disclaimer } from "../brand";
import { Breadcrumbs } from "../components/breadcrumbs";
import { JsonLd } from "../components/json-ld";
import {
  WestAfricaCategoriesLoadMore,
  WestAfricaCityLinksLoadMore,
  WestAfricaCountriesLoadMore,
} from "../components/west-africa-load-more";
import { countriesOnFile } from "../countries";
import { categoryIndex } from "../explore-categories";
import {
  breadcrumbJsonLd,
  citiesItemListJsonLd,
  webPageJsonLd,
} from "../jsonld";
import { citiesOnFile } from "../cities";
import { pageMetadata } from "../site";
import { shareImageForCity } from "../share-images";

export const metadata = pageMetadata({
  title: "West Africa tourism directory",
  description:
    "Year-round West Africa tourism directory: cities, organiser pages, hotels, restaurants, clubs, maps, and flights across Nigeria, Ghana, and neighbouring countries on file — plus Detty December season pages. Outbound bookings only.",
  path: "/west-africa",
  image: shareImageForCity("Lagos"),
});

export default function WestAfricaPage() {
  return <Suspense fallback={<main id="top" className="mx-auto max-w-6xl px-5 pt-28">Loading directory…</main>}><WestAfricaBody /></Suspense>;
}

async function WestAfricaBody() {
  await connection();
  const [events, places] = await Promise.all([liveEvents(), livePlacesOnFile()]);
  const listedCountries = countriesOnFile(events, places).filter((country) => country.placeCount > 0);
  const countries = listedCountries.filter((country) => country.slug !== "cameroon");
  const nearby = listedCountries.filter((country) => country.slug === "cameroon");
  const categories = categoryIndex(places);
  const cities = citiesOnFile(events, places);

  return (
    <main id="top" className="mx-auto w-full max-w-6xl px-5 pb-28 pt-28 md:px-8 md:pt-36 lg:pb-16">
      <JsonLd
        data={webPageJsonLd({
          path: "/west-africa",
          name: "West Africa tourism directory",
          description:
            "Year-round West Africa tourism directory of sourced cities, places, and December season pages on dirtydecember.info.",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "West Africa", path: "/west-africa" },
        ])}
      />
      <JsonLd data={citiesItemListJsonLd(cities)} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "West Africa" },
        ]}
      />
      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-lagoon">On file</p>
      <h1 className="mt-3 font-display text-5xl leading-none tracking-tight md:text-7xl">
        West Africa year-round travel guides
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
        Plan a trip beyond December with city and heritage guides, plus hotels, restaurants,
        nightlife and practical stops across West Africa. Selected guides are available in English
        and French. Booking always leaves this site. {disclaimer}
      </p>
      <nav aria-label="West Africa hub" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm leading-6">
        <Link href="/detty-december" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Detty December
        </Link>
        <Link href="/detty-december/calendar" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Detty December 2026 events calendar
        </Link>
        <a href="#guides-in-french" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Guides in English and French
        </a>
        <Link href="/guide" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Tourist guide
        </Link>
        <Link href="/visa" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Visa and entry
        </Link>
        <Link href="/map" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Map
        </Link>
        <Link href="/flights" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Flights
        </Link>
        <Link href="/guides/africa-december-travel-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Africa December travel
        </Link>
        <Link href="/guides/abidjan-decembre-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide" hrefLang="fr">
          Abidjan décembre 2026
        </Link>
        <Link href="/cities" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          All cities
        </Link>
        <Link href="/places" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Places
        </Link>
      </nav>

      <section className="mt-12 border border-ink/15 bg-chart px-5 py-6 md:px-6">
        <h2 className="font-display text-2xl tracking-tight md:text-3xl">
          Year-round directory
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          This hub is not only for the December season. It lists sourced cities and organiser
          pages across West Africa for travel any time of year. Detty December pages and confirmed
          event counts appear when those records are already on file — nothing is invented for
          the calendar.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl tracking-tight">Countries on file</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Open a country landing for its cities, or browse that country&apos;s organiser pages in
          Places. Counts are from records already listed — places and confirmed events only.
        </p>
        <WestAfricaCountriesLoadMore countries={countries} />
      </section>

      <section aria-labelledby="heritage-routes" className="mt-12">
        <h2 id="heritage-routes" className="font-display text-3xl tracking-tight">
          Heritage routes for your next visit
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Short routes for visitors and returning diaspora, with links to the venues so you can plan before you go. Start in Lagos, Accra or Dakar, outside December as well as during the season.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {heritageItineraries.map((itinerary) => (
            <li key={itinerary.citySlug}>
              <Link
                href={heritageItineraryHref(itinerary)}
                className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
              >
                {itinerary.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="guides-in-french">
        <h2 id="guides-in-french" className="font-display text-3xl tracking-tight">Guides in English and French</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {bilingualGuides.filter((guide) => !guide.nearby).map((guide) => (
            <li key={guide.citySlug} className="border border-ink/15 p-4">
              <h3 className="font-display text-2xl">{guide.city}</h3>
              <GuideLanguageLinks pair={guide} />
            </li>
          ))}
        </ul>
      </section>

      {nearby.length ? (
        <section className="mt-12" aria-labelledby="nearby-destinations">
          <h2 id="nearby-destinations" className="font-display text-3xl tracking-tight">Nearby in Central Africa</h2>
          <WestAfricaCountriesLoadMore countries={nearby} />
          {bilingualGuides.filter((guide) => guide.nearby).map((guide) => (
            <div key={guide.citySlug} className="mt-4 border border-ink/15 p-4">
              <h3 className="font-display text-2xl">{guide.city} heritage guide</h3>
              <GuideLanguageLinks pair={guide} />
            </div>
          ))}
        </section>
      ) : null}

      <section className="mt-14">
        <h2 className="font-display text-3xl tracking-tight">Browse by category</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Organiser pages already listed, plus Explore map hubs for shopping, car shops, and
          landmarks — not reviews or prices.
        </p>
        <WestAfricaCategoriesLoadMore categories={categories} />
      </section>

      <section className="mt-14">
        <h2 className="font-display text-3xl tracking-tight">City entry points</h2>
        <WestAfricaCityLinksLoadMore cities={cities} />
        <p className="mt-4 text-sm text-muted">
          <Link href="/cities" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            All cities →
          </Link>
        </p>
      </section>
    </main>
  );
}
