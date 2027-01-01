import { connection } from "next/server";
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cityRecordFor } from "../../cities";
import { cityHubPath } from "../../city-hub-path";
import { countriesOnFile } from "../../countries";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { ListingRatings } from "../../components/listing-ratings";
import { VisitorReviews } from "../../components/listing-visitor-reviews";
import { JsonLd } from "../../components/json-ld";
import { ListedStayPartners } from "../../components/partner-modules";
import { PlaceAtAGlance } from "../../components/place-at-a-glance";
import { SaveTripButton } from "../../components/save-trip-button";
import { VenueEditorialHeader } from "../../components/venue-editorial-header";
import { pinForName } from "../../geo";
import { lagosNeighbourhoods, lagosNeighbourhoodsFor } from "../../lagos-neighbourhoods";
import { quietDisclosure } from "../../quiet-disclosure";
import { breadcrumbJsonLd, listedPlaceJsonLd } from "../../jsonld";
import { categorySlug, placeDescription } from "../../place-catalog";
import { liveEvents, livePlaceBySlug, livePlacesOnFile } from "../../live-directory";
import { pageMetadata } from "../../site";
import { categorySingular, fitTitleFrom } from "../../seo";
import { placeIsThin } from "../../place-seo";
import { shareImageForCity } from "../../share-images";
import { eventSlug, presentEvent } from "../../event-view";
import { isEventExpired } from "../../event-expiry";
import { fullEventDateLabel } from "../../event-dates";
import { placeTripId } from "../../trip";

function sourceLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "the source page";
  }
}

export const instant = false;

// Place identities can receive CMS overlays after a deployment. Allow the
// route to resolve its slug at request time instead of baking seed metadata
// (including noindex) into a build-time prerender. The directory data itself
// retains its shared short-lived cache.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  // Match PlaceBody: both metadata and content must read the live catalogue.
  await connection();
  const { slug } = await params;
  const place = await livePlaceBySlug(slug);
  if (!place) return { title: "Place not found", robots: { index: false, follow: false }, alternates: { canonical: null } };
  return pageMetadata({
    title: fitTitleFrom([
      `${place.name}: ${categorySingular(place.category)} in ${place.city}, ${place.country}`,
      `${place.name}: ${categorySingular(place.category)} in ${place.city}`,
      `${place.name}, ${place.city}: ${categorySingular(place.category)} Guide`,
      `${place.name}, ${place.city}, ${place.country}`,
    ]),
    description: placeDescription(place),
    path: `/place/${place.slug}`,
    image: shareImageForCity(place.city),
    ...(placeIsThin(place)
      ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }
      : {}),
  });
}

export default function PlacePage({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<main id="top" className="mx-auto max-w-6xl px-5 pt-28">Loading directory…</main>}><PlaceBody params={params} /></Suspense>;
}

async function PlaceBody({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const place = await livePlaceBySlug(slug);
  if (!place) notFound();

  const livePlaces = await livePlacesOnFile();
  const city = cityRecordFor(place.city, place.country, livePlaces);
  const country = countriesOnFile([], livePlaces).find((item) => item.country === place.country);
  const pin = pinForName(place.city, place.name);
  const related = livePlaces.filter(
    (item) =>
      item.slug !== place.slug &&
      item.city === place.city &&
      item.country === place.country,
  );
  const cityEvents = (await liveEvents()).filter((event) => event.region === place.city && !isEventExpired(event)).slice(0, 4);
  const sameCategory = related.filter((item) => item.category === place.category);
  const otherKinds = related.filter((item) => item.category !== place.category);
  const nearby = [...sameCategory, ...otherKinds].slice(0, 8);
  const path = `/place/${place.slug}`;
  const catPath = `/categories/${categorySlug(place.category)}`;
  const cityHref = city ? cityHubPath(city.slug) : "/places";
  const hoods = lagosNeighbourhoodsFor(place);

  return (
    <main id="top" className="mx-auto w-full max-w-4xl px-5 pb-28 pt-24 md:px-8 md:pt-28 lg:pb-20">
      <JsonLd data={listedPlaceJsonLd(place)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Places", path: "/places" },
          ...(country ? [{ name: country.country, path: `/countries/${country.slug}` }] : []),
          ...(city ? [{ name: city.city, path: cityHref }] : []),
          { name: place.name, path },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Places", href: "/places" },
          ...(city ? [{ name: city.city, href: cityHref }] : []),
          { name: place.name },
        ]}
      />
      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-lagoon">{place.category}</p>
      <h1 className="mt-3 font-display text-4xl leading-[1.04] tracking-tight sm:text-6xl">{place.name}</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        {place.area ? `${place.area}, ` : null}
        {place.city}, {place.country}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a href={place.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center bg-oxide px-5 py-3 text-sm font-semibold text-chart">
          {place.url.includes("wikipedia.org/") ? "Read reference" : "Visit website"} <span aria-hidden="true" className="ml-2">↗</span>
        </a>
        <SaveTripButton kind="place" id={placeTripId(place)} label={place.city === "Lagos" ? "Save to My Lagos Trip" : "Save to My Trip"} shortLabel="Save to trip" appearance="outline" />
      </div>
      <VenueEditorialHeader place={place} />
      {place.detail ? <section className="mt-7" aria-labelledby="about-venue">
        <h2 id="about-venue" className="font-display text-2xl tracking-tight">About the place</h2>
        <p className="mt-2 text-base leading-7 text-ink">{place.detail}</p>
      </section> : <p className="mt-5 max-w-xl text-sm leading-6 text-muted">Check the linked website for current visitor information.</p>}
      <PlaceAtAGlance place={place} />
      {place.checked ? (
        <p className="mt-4 text-sm leading-7 text-muted">
          Source checked {place.checked} ·{" "}
          <a
            href={place.source ?? place.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
          >
            {sourceLabel(place.source ?? place.url)}
          </a>
          .
        </p>
      ) : null}
      {pin ? (
        <p className="mt-4 text-sm leading-7 text-muted">
          Explore the area on our map.{" "}
          <Link href="/map" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Open the map
          </Link>
        </p>
      ) : null}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link href={catPath} className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          More {place.category.toLowerCase()}
        </Link>
        {hoods.map((id) => {
          const hood = lagosNeighbourhoods.find((item) => item.id === id);
          return hood ? (
            <Link key={id} href={hood.path} className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              More in {hood.name}
            </Link>
          ) : null;
        })}
      </div>

      <Suspense fallback={null}>
        <VisitorReviews kind="place" slug={slug} />
        <ListingRatings kind="place" slug={slug} readOnly />
      </Suspense>

      {place.category === "Hotels" || place.category === "Short-stay" || place.category === "Beach resorts" ? (
        <ListedStayPartners
          name={place.name}
          city={place.city}
          country={place.country}
          area={place.area}
          category={place.category}
          placement="place-page"
        />
      ) : null}

      {cityEvents.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">Upcoming events in {place.city}</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            {cityEvents.map((event) => (
              <li key={eventSlug(event)}>
                <Link
                  href={`/events/${eventSlug(event)}`}
                  className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
                >
                  {presentEvent(event).name}
                </Link>
                <span className="text-muted"> — {fullEventDateLabel(event.when)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {nearby.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">More in {place.city}</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            {nearby.map((item) => (
              <li key={item.slug}>
                <Link href={`/place/${item.slug}`} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
                  {item.name}
                </Link>
                <span className="text-muted"> — {item.category}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-10 text-sm leading-7 text-muted">
        {city ? (
          <>
            <Link href={cityHref} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              {city.city}
            </Link>
            {" · "}
          </>
        ) : null}
        <Link href="/places" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Places
        </Link>
      </p>
      <p className="mt-6 max-w-xl text-sm leading-7 text-muted">
        {quietDisclosure}{" "}
        <Link href="/disclosure" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Disclosure
        </Link>
      </p>

    </main>
  );
}
