import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { disclaimer } from "../../brand";
import { eventSlug, presentEvent } from "../../event-view";
import { fullEventDateLabel } from "../../event-dates";
import { cityRecordFor } from "../../cities";
import { countriesOnFile } from "../../countries";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { ListingRatings } from "../../components/listing-ratings";
import { VisitorReviews } from "../../components/listing-visitor-reviews";
import { JsonLd } from "../../components/json-ld";
import { ListedStayPartners } from "../../components/partner-modules";
import { pinForName } from "../../geo";
import {
  breadcrumbJsonLd,
  listedPlaceJsonLd,
} from "../../jsonld";
import {
  categorySlug,
  placeBySlug,
  placeDescription,
  placesOnFile,
} from "../../place-catalog";
import { liveEvents, livePlaceBySlug, livePlacesOnFile } from "../../live-directory";
import { pageMetadata } from "../../site";
import { categorySingular, fitTitleFrom } from "../../seo";
import { placeIsThin } from "../../place-seo";
import { shareImageForCity } from "../../share-images";

function sourceLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "the source page";
  }
}

// The source-backed date index may refresh between requests.
export const instant = false;

export function generateStaticParams() {
  return placesOnFile().map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = (await livePlaceBySlug(slug)) ?? placeBySlug(slug);
  if (!place) return { title: "Place" };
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

export default async function PlacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = (await livePlaceBySlug(slug)) ?? placeBySlug(slug);
  if (!place) notFound();

  const city = cityRecordFor(place.city, place.country);
  const country = countriesOnFile().find((item) => item.country === place.country);
  const pin = pinForName(place.city, place.name);
  const related = (await livePlacesOnFile())
    .filter(
      (item) =>
        item.slug !== place.slug &&
        item.city === place.city &&
        item.country === place.country,
    );
  const cityEvents = (await liveEvents()).filter((event) => event.region === place.city).slice(0, 4);
  const sameCategory = related.filter((item) => item.category === place.category);
  const otherKinds = related.filter((item) => item.category !== place.category);
  const nearby = [...sameCategory, ...otherKinds].slice(0, 8);
  const cityPhoto = shareImageForCity(place.city);
  const hasCityPhoto = cityPhoto.url !== "/hero-lagos-night.jpg";
  const path = `/place/${place.slug}`;
  const catPath = `/categories/${categorySlug(place.category)}`;

  return (
    <main id="top" className="mx-auto w-full max-w-3xl px-5 pb-28 pt-28 md:px-8 md:pt-36 lg:pb-20">
      <JsonLd data={listedPlaceJsonLd(place)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Places", path: "/places" },
          ...(country
            ? [{ name: country.country, path: `/countries/${country.slug}` }]
            : []),
          ...(city ? [{ name: city.city, path: `/cities/${city.slug}` }] : []),
          { name: place.name, path },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Places", href: "/places" },
          ...(city ? [{ name: city.city, href: `/cities/${city.slug}` }] : []),
          { name: place.name },
        ]}
      />
      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-lagoon">
        {place.category}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight sm:text-6xl">
        {place.name}
      </h1>
      <a href="#visitor-reviews" className="mt-3 inline-flex text-sm underline underline-offset-4">Been here? Leave a review</a>
      <p className="mt-4 text-sm text-ink">
        {place.area ? `${place.area}, ` : null}
        {place.city}, {place.country}
      </p>
      <p className="mt-6 text-base leading-8 text-ink">{placeDescription(place)}</p>
      {hasCityPhoto ? (
        <figure className="mt-6">
          <Image
            src={cityPhoto.url}
            alt={`${cityPhoto.alt.replace(/ — dirtydecember\.info$/, "")}: ${place.city}, where ${place.name} is`}
            width={960}
            height={540}
            sizes="(max-width: 768px) 100vw, 672px"
            className="h-auto w-full border border-ink/15"
          />
          <figcaption className="mt-2 text-[11px] leading-5 text-muted">
            {place.city} city photo. It is not a photo of {place.name}.
          </figcaption>
        </figure>
      ) : null}
      {place.detail ? (
        <p className="mt-4 text-base leading-8 text-ink">{place.detail}</p>
      ) : null}
      {place.checked ? (
        <p className="mt-2 text-sm leading-7 text-muted">
          Checked {place.checked} against{" "}
          <a
            href={place.source ?? place.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
          >
            {sourceLabel(place.source ?? place.url)}
          </a>
          . Ratings are as the named source states them; this site does not grade places.
        </p>
      ) : null}
      {pin ? (
        <p className="mt-4 text-sm leading-7 text-muted">
          Sourced map coordinates are on file for this name.
          {" "}
          <Link href="/map" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Open the map
          </Link>
        </p>
      ) : null}
      <div className="mt-8 flex flex-col items-start gap-3">
        <a
          href={place.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-chart"
        >
          Organiser page — leaves this site
        </a>
        <Link
          href={catPath}
          className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide"
        >
          More {place.category.toLowerCase()}
        </Link>
      </div>

      {place.category === "Hotels" ||
      place.category === "Short-stay" ||
      place.category === "Beach resorts" ? (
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
          <h2 className="font-display text-3xl tracking-tight">
            Detty December 2026 events in {place.city}
          </h2>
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
          <p className="mt-3 text-sm">
            <Link
              href="/detty-december/calendar"
              className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
            >
              Full Detty December 2026 calendar
            </Link>
          </p>
        </section>
      ) : null}

      {nearby.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">More in {place.city}</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            {nearby.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/place/${item.slug}`}
                  className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
                >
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
            <Link
              href={`/cities/${city.slug}`}
              className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
            >
              {city.city}
            </Link>
            {" · "}
          </>
        ) : null}
        <Link href="/west-africa" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          West Africa
        </Link>
        {" · "}
        <Link href="/places" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Places
        </Link>
        {" · "}
        <Link href="/detty-december" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Detty December
        </Link>
      </p>
      <p className="mt-6 max-w-xl text-sm leading-7 text-muted">{disclaimer}</p>
      <Suspense fallback={null}>
        <VisitorReviews kind="place" slug={slug} />
        <ListingRatings kind="place" slug={slug} readOnly />
      </Suspense>
    </main>
  );
}
