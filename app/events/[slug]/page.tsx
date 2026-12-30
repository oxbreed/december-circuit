import { Suspense } from "react";
import { PhotoInformation } from "../../components/photo-information";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { disclaimer } from "../../brand";
import { AddToCalendar } from "../../components/add-to-calendar";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { ListingRatings } from "../../components/listing-ratings";
import { VisitorReviews } from "../../components/listing-visitor-reviews";
import { isEventExpired } from "../../event-expiry";
import { JsonLd } from "../../components/json-ld";
import { RelatedEvents } from "../../components/related-events";
import { DateBlock, PrimaryAction } from "../../components/event-card";
import { ExperiencePartners, StayPartners, seasonCities } from "../../components/partner-modules";
import { SaveTripButton } from "../../components/save-trip-button";
import { FeaturedBadge } from "../../components/sponsor-spot";
import { calendarLinksFor } from "../../event-calendar";
import { eventDateSpan, fullEventDateLabel } from "../../event-dates";
import { checkedOn, eventSlug, isNewsSource, presentEvent } from "../../event-view";
import { events } from "../../events";
import { posterForEvent } from "../../home-featured";
import { reviewEventBySlug } from "../../live-directory";
import { nearbyStaysFor } from "../../nearby-stays";
import { eventTripId } from "../../trip";
import { breadcrumbJsonLd, eventJsonLd } from "../../jsonld";
import { shareImageForEvent } from "../../share-images";
import { isFeaturedEvent } from "../../sponsors";
import { pageMetadata } from "../../site";
import { eventSeoDescription, eventSeoTitle } from "../../event-seo";

// The source-backed date index may refresh between requests.
export const instant = false;

export function generateStaticParams() {
  return events.map((event) => ({ slug: eventSlug(event) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await reviewEventBySlug(slug);
  if (!resolved) return { title: "Event not found", robots: { index: false, follow: false }, alternates: { canonical: null } };
  const { event } = resolved;
  const view = presentEvent(event);
  const francophone = /abidjan|cotonou|conakry|dakar|lome|lomé|douala/i.test(event.region);
  return pageMetadata({
    title: eventSeoTitle(event),
    description: eventSeoDescription(event),
    path: view.href,
    image: shareImageForEvent(event),
    locale: francophone ? "fr_CI" : "en_GB",
    ...(isEventExpired(event) ? { robots: { index: false, follow: true } } : {}),
  });
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = await reviewEventBySlug(slug);
  if (!resolved) notFound();
  if (!resolved.canonical) {
    permanentRedirect(`/events/${eventSlug(resolved.event)}`);
  }

  const event = resolved.event;
  const view = presentEvent(event);
  if (isEventExpired(event)) return (
    <main id="top" className="mx-auto w-full max-w-3xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <p className="text-sm font-semibold text-muted">Past event · This event has ended</p>
      <h1 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">{view.name}</h1>
      <p className="mt-3 text-sm text-muted">{fullEventDateLabel(event.when)} · {view.venue ?? view.region}</p>
      <a href="#visitor-reviews" className="mt-4 inline-flex bg-ink px-4 py-3 text-sm text-chart">Been here? Leave a review</a>
      <Suspense fallback={<p className="mt-6 text-sm">Loading reviews…</p>}><VisitorReviews kind="event" slug={slug} /><ListingRatings kind="event" slug={slug} readOnly /></Suspense>
      <Link href="/events" className="mt-6 inline-block underline underline-offset-4">Browse upcoming events</Link>
    </main>
  );
  const checked = checkedOn(event);
  const whenLabel = fullEventDateLabel(event.when);
  const span = eventDateSpan(event.when);
  const calendar = calendarLinksFor(event);
  // Eko's venue directory confirms this convention centre is part of the hotel.
  const venueStaySlug =
    slug === "lagos-21-december-2026-coca-cola-rhythm-unplugged-lil-baby-and-kehlani" &&
    view.region === "Lagos" && view.venue === "Eko Convention Centre"
      ? "eko-hotels-suites-lagos"
      : undefined;
  const stays = nearbyStaysFor(event, 6, venueStaySlug);
  const sourceLabel = event.urlLabel ?? "Source";
  const partnerCity = seasonCities.find((item) => item.city === view.region);
  const featured = isFeaturedEvent(eventSlug(event));
  const poster = posterForEvent(event);

  return (
    <main id="top" className="mx-auto w-full max-w-3xl px-5 pt-28 pb-28 md:px-8 md:pt-36 lg:pb-20">
      {/* December in Ghana is a national calendar, not one physical event. */}
      {event.sourceId !== "december-in-ghana-myjoy" && (
        <JsonLd data={eventJsonLd(event)} />
      )}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: view.name, path: view.href },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Events", href: "/events" },
          { name: view.name },
        ]}
      />
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
        <DateBlock when={event.when} />
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.18em] text-lagoon">
            {view.category}
          </p>
          {featured ? <FeaturedBadge className="mt-2" /> : null}
          <h1 className="mt-2 font-display text-4xl leading-[0.95] tracking-tight sm:text-6xl">
            {view.name}
          </h1>
          <p className="mt-4 text-sm text-ink">{view.region}</p>
          <p className="mt-2 text-base leading-7 text-ink">
            <time dateTime={span?.start}>{whenLabel}</time>
          </p>
          {view.venue ? (
            <p className="mt-2 text-sm text-muted">
              <span className="text-[10px] uppercase tracking-[0.16em] text-lagoon">Venue</span>
              <span className="mt-1 block text-ink">{view.venue}</span>
            </p>
          ) : null}
          {checked ? (
            <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted">{checked}</p>
          ) : null}
        </div>
      </div>
      <p className="mt-8 text-base leading-8 text-ink">{event.summary}</p>
      {event.organizerNames?.length ? (
        <p className="mt-2 text-sm text-ink">Organised by {event.organizerNames.join(" and ")}</p>
      ) : null}
      {poster ? (
        <figure className="relative mt-8 max-w-sm">
          <div className="border border-ink/15 bg-ink shadow-[4px_4px_0_0_rgba(184,67,47,0.12)]">
            <Image
              src={poster.src}
              alt={poster.alt}
              width={1290}
              height={1612}
              sizes="(max-width: 640px) 90vw, 384px"
              priority
              className="h-auto w-full"
            />
          </div>
          {poster.credit ? (
            <PhotoInformation label={poster.alt} credit={poster.credit} creditUrl={poster.creditUrl} />
          ) : null}
        </figure>
      ) : null}

      {isNewsSource(event) && event.url ? null : event.url ? (
        <p className="mt-6 text-sm leading-7 text-muted">
          <span className="text-[10px] uppercase tracking-[0.16em] text-lagoon">Source</span>
          <span className="mt-1 block">
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-ink/30 underline-offset-4 hover:text-oxide"
            >
              {sourceLabel} — leaves this site
            </a>
          </span>
        </p>
      ) : (
        <p className="mt-6 text-sm leading-7 text-muted">No source URL is listed for this row.</p>
      )}

      <div className="mt-8 flex flex-col items-start gap-4">
        <PrimaryAction event={event} placement="event-page" />
        <SaveTripButton kind="event" id={eventTripId(event)} />
      </div>

      {calendar ? (
        <section className="mt-10 border-t border-ink/10 pt-8">
          <h2 className="font-display text-2xl tracking-tight">Add to calendar</h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            Uses the sourced dates on file ({whenLabel}). No clock time is added.
          </p>
          <div className="mt-4">
            <AddToCalendar links={calendar} />
          </div>
        </section>
      ) : null}

      {stays.length > 0 ? (
        <section className="mt-10 border-t border-ink/10 pt-8">
          <h2 className="font-display text-2xl tracking-tight">Stays in {view.region}</h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            {stays[0]?.atVenue
              ? `The first stay is at the venue. Other stays in ${view.region} are not ranked by distance.`
              : "These stays are in the same city and are not ranked by distance."}
          </p>
          <ul className="mt-5 divide-y divide-ink/10 border border-ink/15 bg-chart">
            {stays.map(({ place, atVenue }) => (
              <li
                key={place.slug}
                className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-lagoon">
                    {atVenue ? "At the venue" : place.category}
                  </p>
                  <Link
                    href={`/place/${place.slug}`}
                    className="mt-1 block font-display text-xl leading-none hover:text-oxide"
                  >
                    {place.name}
                  </Link>
                </div>
                <a
                  href={place.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm text-muted underline decoration-ink/20 underline-offset-4 hover:text-oxide"
                >
                  Organiser page — leaves this site
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {partnerCity ? (
        <section className="mt-10 border-t border-ink/10 pt-8">
          <h2 className="font-display text-2xl tracking-tight">Plan the trip around it</h2>
          <StayPartners
            cities={[partnerCity]}
            placement="event-page-stays"
            heading={`Hotels in ${partnerCity.city}`}
            className="mt-5"
          />
          <ExperiencePartners
            cities={[partnerCity]}
            placement="event-page-tours"
            heading={`Things to do in ${partnerCity.city}`}
            className="mt-5"
          />
        </section>
      ) : null}

      <RelatedEvents event={event} />

      <p className="mt-8 text-sm leading-7 text-muted">
        <Link href="/events" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          All confirmed events
        </Link>
        {" · "}
        <Link href="/cities" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Cities
        </Link>
        {" · "}
        <Link href="/guide" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Tourist guide
        </Link>
      </p>
      <p className="mt-6 max-w-xl text-sm leading-7 text-muted">{disclaimer}</p>
      <Suspense fallback={null}>
        <VisitorReviews kind="event" slug={slug} open={false} />
        <ListingRatings kind="event" slug={slug} readOnly />
      </Suspense>
    </main>
  );
}
