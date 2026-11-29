import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { disclaimer } from "../../brand";
import { AddToCalendar } from "../../components/add-to-calendar";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { ListingRatings } from "../../components/listing-ratings";
import { JsonLd } from "../../components/json-ld";
import { RelatedEvents } from "../../components/related-events";
import { DateBlock, PrimaryAction } from "../../components/event-card";
import { ExperiencePartners, StayPartners, seasonCities } from "../../components/partner-modules";
import { SaveTripButton } from "../../components/save-trip-button";
import { calendarLinksFor } from "../../event-calendar";
import { eventDateSpan, fullEventDateLabel } from "../../event-dates";
import { presentEvent } from "../../event-view";
import { events } from "../../events";
import { posterForEvent } from "../../home-featured";
import { nearbyStaysFor } from "../../nearby-stays";
import { eventTripId } from "../../trip";
import { breadcrumbJsonLd, eventJsonLd } from "../../jsonld";
import { shareImageForEvent } from "../../share-images";
import { pageMetadata } from "../../site";
import { eventSeoDescription, eventSeoTitle } from "../../event-seo";

const event = events.find((row) => row.sourceId === "eko-open-official" && row.slug === "eko-open-2026");

const officialLinks = [
  { href: "https://ekoopen.com/", label: "Official website" },
  { href: "https://ekoopen.com/tickets", label: "Tickets" },
  { href: "https://ekoopen.com/schedule", label: "Schedule" },
  { href: "https://ekoopen.com/players", label: "Players" },
  { href: "https://ekoopen.com/competitions", label: "Draw" },
  { href: "https://ekoopen.com/about", label: "About" },
  { href: "https://ekoopen.com/find-ticket", label: "Find your tickets" },
  { href: "https://www.instagram.com/ekoopenlagos/", label: "Instagram @ekoopenlagos" },
  { href: "https://x.com/ekoopenlagos", label: "X @ekoopenlagos" },
  { href: "https://www.youtube.com/@ekoopen", label: "YouTube @ekoopen" },
] as const;

const players = [
  "Friday Enang",
  "Okhinaye David",
  "Maliki Lukman",
  "Patrick Oche",
  "Osagie Ranos",
  "Nwaokocha Michael",
  "Sunday Igbinovia",
  "Akinyeju Babatunde Michael",
] as const;

const quarterfinals = [
  { time: "12:00 WAT", label: "First ball", match: "Maliki Lukman vs Akinyeju Babatunde Michael" },
  { time: "Followed by", label: null, match: "Friday Enang vs Osagie Ranos" },
  { time: "Followed by", label: null, match: "Okhinaye David vs Sunday Igbinovia" },
  { time: "Followed by", label: null, match: "Patrick Oche vs Nwaokocha Michael" },
] as const;

function OfficialLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-ink underline decoration-ink/30 underline-offset-4 hover:text-oxide"
    >
      {children}
    </a>
  );
}

export function generateMetadata(): Metadata {
  if (!event) return { title: "Event" };
  const view = presentEvent(event);
  return pageMetadata({
    title: eventSeoTitle(event),
    description: eventSeoDescription(event),
    path: view.href,
    image: shareImageForEvent(event),
  });
}

export default function EkoOpen2026Page() {
  if (!event) notFound();

  const view = presentEvent(event);
  const whenLabel = fullEventDateLabel(event.when);
  const span = eventDateSpan(event.when);
  const calendar = calendarLinksFor(event);
  const stays = nearbyStaysFor(event);
  const partnerCity = seasonCities.find((item) => item.city === view.region);
  const poster = posterForEvent(event);

  return (
    <main id="top" className="mx-auto w-full max-w-3xl px-5 pt-28 pb-28 md:px-8 md:pt-36 lg:pb-20">
      <JsonLd data={eventJsonLd(event)} />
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
          <p className="text-[10px] uppercase tracking-[0.18em] text-lagoon">{view.category}</p>
          <h1 className="mt-2 font-display text-4xl leading-[0.95] tracking-tight sm:text-6xl">
            {view.name}
          </h1>
          <p className="mt-4 text-sm text-ink">{view.region}</p>
          <p className="mt-2 text-base leading-7 text-ink">
            <time dateTime={span?.start}>{whenLabel}</time>
            <span className="mt-1 block text-sm text-muted">West Africa Time (WAT)</span>
          </p>
          {view.venue ? (
            <p className="mt-2 text-sm text-muted">
              <span className="text-[10px] uppercase tracking-[0.16em] text-lagoon">Venue</span>
              <span className="mt-1 block text-ink">{view.venue}</span>
            </p>
          ) : null}
        </div>
      </div>

      <p className="mt-8 text-base leading-8 text-ink">{event.summary}</p>
      <p className="mt-4 text-base leading-8 text-ink">
        The official site describes the first edition as a three-day men&apos;s singles event:
        one floodlit hard court, numbered seats, live scoring on site, and the final framed by
        an opening ceremony and a trophy ceremony. Details below were taken from{" "}
        <OfficialLink href="https://ekoopen.com/">ekoopen.com</OfficialLink> on 29 November 2026.
        Times are in West Africa Time.
      </p>

      {poster ? (
        <figure className="mt-8 max-w-sm">
          <div className="border border-ink/15 bg-ink shadow-[4px_4px_0_0_rgba(184,67,47,0.12)]">
            <Image
              src={poster.src}
              alt={poster.alt}
              width={1290}
              height={1280}
              sizes="(max-width: 640px) 90vw, 384px"
              priority
              className="h-auto w-full"
            />
          </div>
          {poster.credit ? (
            <figcaption className="mt-2 text-[11px] leading-5 text-muted">{poster.credit}</figcaption>
          ) : null}
        </figure>
      ) : null}

      <section className="mt-10 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl tracking-tight">Players and draw</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          Eight published player profiles, all listed as Nigeria (NGA), in a men&apos;s singles
          draw of seven matches. No seedings are published. Source:{" "}
          <OfficialLink href="https://ekoopen.com/players">ekoopen.com/players</OfficialLink>
          {" and "}
          <OfficialLink href="https://ekoopen.com/competitions">the official draw</OfficialLink>.
        </p>
        <ul className="mt-4 columns-1 gap-x-8 sm:columns-2">
          {players.map((name) => (
            <li key={name} className="text-base leading-8 text-ink">
              {name}
            </li>
          ))}
        </ul>
        <h3 className="mt-6 font-display text-xl tracking-tight">Quarter-finals, Friday 4 December</h3>
        <ul className="mt-3 space-y-3">
          {quarterfinals.map((item) => (
            <li key={item.match} className="border-t border-ink/10 pt-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-lagoon">
                {item.time}
                {item.label ? ` · ${item.label}` : ""}
              </p>
              <p className="mt-1 text-base text-ink">{item.match}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-7 text-muted">
          Saturday&apos;s two semi-finals and Sunday&apos;s final are scheduled, with the players
          still to be decided.
        </p>
      </section>

      <section className="mt-10 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl tracking-tight">Day-by-day schedule</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          From the official schedule on{" "}
          <OfficialLink href="https://ekoopen.com/schedule">ekoopen.com/schedule</OfficialLink>.
          All times are West Africa Time (Africa/Lagos).
        </p>
        <article className="mt-6 border-t border-ink/10 pt-5">
          <h3 className="font-display text-xl tracking-tight">Friday 4 December 2026 · Opening matches</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-8 text-ink">
            <li>10:00 WAT — Red carpet</li>
            <li>12:00 WAT — Men&apos;s singles quarter-final, Maliki Lukman vs Akinyeju Babatunde Michael (first ball)</li>
            <li>Followed by — Friday Enang vs Osagie Ranos</li>
            <li>Followed by — Okhinaye David vs Sunday Igbinovia</li>
            <li>Followed by — Patrick Oche vs Nwaokocha Michael</li>
          </ul>
        </article>
        <article className="mt-6 border-t border-ink/10 pt-5">
          <h3 className="font-display text-xl tracking-tight">Saturday 5 December 2026 · Semi-finals</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-8 text-ink">
            <li>10:00 WAT — Red carpet</li>
            <li>12:00 WAT — Men&apos;s singles semi-final (players to be decided)</li>
            <li>Followed by — second men&apos;s singles semi-final (players to be decided)</li>
          </ul>
        </article>
        <article className="mt-6 border-t border-ink/10 pt-5">
          <h3 className="font-display text-xl tracking-tight">Sunday 6 December 2026 · Finals day</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-8 text-ink">
            <li>13:00 WAT — Opening ceremony</li>
            <li>13:00 WAT — Afrobeats performance (the official site does not name the artist)</li>
            <li>15:00 WAT — Men&apos;s singles final (players to be decided)</li>
            <li>17:00 WAT — Awards ceremony and prize giving</li>
          </ul>
        </article>
      </section>

      <section className="mt-10 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl tracking-tight">Venue</h2>
        <p className="mt-3 text-base leading-8 text-ink">
          Lagos Lawn Tennis Club, Onikan, Lagos Island, Lagos, Nigeria. Centre Court is a
          floodlit hard court. The official about page lists 2,506 Centre Court seats, with
          the entrance on the south side.
        </p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-base leading-8 text-ink">
          <li>Gates open 60 minutes before the first match, according to the official about page.</li>
          <li>Limited parking at the club; ride-hailing drop-off at the gate.</li>
          <li>Step-free access to Centre Court, companion seating, and an assistance point beside the entrance. Select the accessibility option at checkout.</li>
          <li>One bag per person, A4 size or smaller. No professional camera equipment without accreditation.</li>
          <li>Food and drink are served inside the ground from gates open until an hour after the last match. Card and transfer accepted.</li>
          <li>Every person entering Centre Court needs a seat, including children. Under twos on a lap enter free.</li>
        </ul>
        <p className="mt-3 text-sm leading-7 text-muted">
          Source:{" "}
          <OfficialLink href="https://ekoopen.com/about">ekoopen.com/about</OfficialLink>.
        </p>
      </section>

      <section className="mt-10 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl tracking-tight">Tickets and entry</h2>
        <p className="mt-3 text-base leading-8 text-ink">
          Numbered seats on Centre Court are sold on the official tickets page. You choose a
          day or a multi-day bundle, then a section and how many seats; the organiser seats
          parties together and shows row and seat numbers before payment. Seats are held for
          10 minutes at checkout. After payment is confirmed, a private link to digital
          tickets is emailed.
        </p>
        <p className="mt-3 text-base leading-8 text-ink">
          Prices listed on{" "}
          <OfficialLink href="https://ekoopen.com/tickets">ekoopen.com/tickets</OfficialLink>
          {" "}on 29 November 2026: from ₦25,000 on Friday (opening matches) and Saturday
          (semi-finals), from ₦35,000 on Sunday (finals), and from ₦76,500 for all three days
          in the same seat.
        </p>
        <p className="mt-4">
          <OfficialLink href="https://ekoopen.com/tickets">Buy tickets on ekoopen.com — leaves this site</OfficialLink>
        </p>
      </section>

      <section className="mt-10 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl tracking-tight">Organisers and partners</h2>
        <p className="mt-3 text-base leading-8 text-ink">
          Official contact listed on ekoopen.com:{" "}
          <OfficialLink href="mailto:info@ekoopen.com">info@ekoopen.com</OfficialLink>
          {", "}
          <OfficialLink href="tel:+2349027015479">+234 902 701 5479</OfficialLink>
          . The official site also lists a tournament office at 21 Ibiyinka Salvador Street,
          Lekki, Lagos — that is not the match venue.
        </p>
        <p className="mt-3 text-base leading-8 text-ink">
          Official partners named on the about page: Nigson, Chowdeck, Daravit, Boz, Lacoste,
          and Mazzetti d&apos;Altavilla. The official poster supplied for this listing names
          Boz as Official Cup Sponsor.
        </p>
        <p className="mt-3 text-base leading-8 text-ink">
          Press reports from the 20 November 2026 launch name founder Tosin Giwa and Head of
          Communications Itty Okim. Sources:{" "}
          <OfficialLink href="https://thefrontierng.com/lagos-comes-alive-as-eko-open-brings-exciting-tennis-weekend/">
            The Frontier
          </OfficialLink>
          {" and "}
          <OfficialLink href="https://www.thisdaylive.com/2026/11/22/eko-open-taps-into-creative-pulse-of-detty-december/">
            ThisDay
          </OfficialLink>
          .
        </p>
      </section>

      <section className="mt-10 border-t border-ink/10 pt-8">
        <h2 className="font-display text-2xl tracking-tight">Official links</h2>
        <ul className="mt-4 space-y-2">
          {officialLinks.map((item) => (
            <li key={item.href}>
              <OfficialLink href={item.href}>
                {item.label} — leaves this site
              </OfficialLink>
            </li>
          ))}
        </ul>
      </section>

      {event.url ? (
        <p className="mt-8 text-sm leading-7 text-muted">
          <span className="text-[10px] uppercase tracking-[0.16em] text-lagoon">Source</span>
          <span className="mt-1 block">
            <OfficialLink href={event.url}>
              {event.urlLabel ?? "Source"} — leaves this site
            </OfficialLink>
          </span>
        </p>
      ) : null}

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
          <h2 className="font-display text-2xl tracking-tight">Nearby stays</h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            Hotels and short-stays already listed for {view.region} on this site —
            organiser pages only, no invented rates.
          </p>
          <ul className="mt-5 divide-y divide-ink/10 border border-ink/15 bg-chart">
            {stays.map(({ place }) => (
              <li
                key={place.slug}
                className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-lagoon">
                    {place.category}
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
        <ListingRatings kind="event" slug="eko-open-2026" />
      </Suspense>
    </main>
  );
}
