import Image from "next/image";
import { LandmarkPhotoInformation } from "./landmark-photo-information";
import Link from "next/link";
import { liveEvents, livePlacesOnFile } from "../live-directory";
import { eventSlug, presentEvent } from "../event-view";
import { fullEventDateLabel } from "../event-dates";
import {
  faqPageJsonLdFor,
  listedPlacesItemListJsonLd,
  touristDestinationJsonLd,
} from "../jsonld";
import { StayPartners, TravelEssentials } from "./partner-modules";
import { quietDisclosure } from "../quiet-disclosure";
import { HubEditorial, HubFaqList, type HubEditorialCopy } from "./hub-editorial";
import { JsonLd } from "./json-ld";

export async function CityDiscoveryHub({
  city,
  country,
  path,
  kicker,
  title,
  lede,
  image,
  guideHref,
  guideLabel,
  editorial,
}: {
  city: string;
  country: string;
  path: string;
  kicker: string;
  title: string;
  lede: string;
  image: { src: string; alt: string; caption: string };
  guideHref: string;
  guideLabel: string;
  editorial: HubEditorialCopy;
}) {
  const [places, events] = await Promise.all([livePlacesOnFile(), liveEvents()]);
  const cityPlaces = places.filter((place) => place.city === city && place.country === country);
  const cityEvents = events.filter((event) => event.region === city).slice(0, 8);
  const stays = cityPlaces.filter((place) =>
    ["Hotels", "Short-stay", "Beach resorts"].includes(place.category),
  );
  const restaurants = cityPlaces.filter((place) => place.category === "Restaurants");
  const nightlife = cityPlaces.filter((place) => ["Clubs", "Bars"].includes(place.category));
  const listedOnHub = [...stays, ...restaurants, ...nightlife];
  const itemList = listedPlacesItemListJsonLd({
    name: `Listed places in ${city}`,
    places: listedOnHub,
  });

  return (
    <main id="top" className="mx-auto w-full max-w-6xl px-5 pb-28 pt-28 md:px-8 md:pt-36 lg:pb-16">
      <JsonLd
        data={touristDestinationJsonLd({
          path,
          name: `${city}, ${country}`,
          description: lede,
          locality: city,
          country,
        })}
      />
      {itemList ? <JsonLd data={itemList} /> : null}
      <JsonLd data={faqPageJsonLdFor(path, editorial.faqs)} />
      <p className="text-[11px] uppercase tracking-[0.28em] text-lagoon">{kicker}</p>
      <h1 className="mt-3 max-w-4xl font-display text-5xl leading-none tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{lede}</p>
      <figure className="relative mt-10 max-w-4xl">
        <Image src={image.src} alt={image.alt} width={1600} height={1000} className="h-auto w-full object-cover" priority />
        <LandmarkPhotoInformation src={image.src} label={image.alt} caption={image.caption} />
      </figure>

      <HubEditorial copy={editorial} />

      <VenueGroup title="Stays on file" places={stays} />
      <VenueGroup title="Restaurants on file" places={restaurants} />
      <VenueGroup title="Nightlife on file" places={nightlife} />

      {cityEvents.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">Confirmed events</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            {cityEvents.map((event) => (
              <li key={eventSlug(event)}>
                <Link href={`/events/${eventSlug(event)}`} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
                  {presentEvent(event).name}
                </Link>
                <span className="text-muted"> — {fullEventDateLabel(event.when)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-10 text-sm leading-7">
        <Link href={guideHref} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          {guideLabel}
        </Link>
        {" · "}
        <Link href={`/places?city=${encodeURIComponent(city)}`} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          All {city} places
        </Link>
        {" · "}
        <Link href="/lagos" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Lagos hub
        </Link>
      </p>

      <TravelEssentials
        placement={`${city.toLowerCase()}-hub-essentials`}
        heading={`${city} data and travel money`}
      />
      <StayPartners cities={[{ city, country }]} placement={`${city.toLowerCase()}-hub-stay`} heading={`Search ${city} hotels`} />
      <HubFaqList items={editorial.faqs} />
      <p className="mt-10 max-w-xl text-sm leading-7 text-muted">
        {quietDisclosure}{" "}
        <Link href="/disclosure" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Disclosure
        </Link>
      </p>
    </main>
  );
}

function VenueGroup({
  title,
  places,
}: {
  title: string;
  places: { slug: string; name: string; category: string; area?: string }[];
}) {
  if (places.length === 0) return null;
  return (
    <section className="mt-12">
      <h2 className="font-display text-3xl tracking-tight">{title}</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <li key={place.slug} className="border border-ink/15 bg-chart px-5 py-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">{place.category}</p>
            <Link href={`/place/${place.slug}`} className="mt-2 block font-display text-2xl tracking-tight hover:text-oxide">
              {place.name}
            </Link>
            {place.area ? <p className="mt-2 text-sm text-muted">{place.area}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
