import Link from "next/link";
import { partnerEarning } from "../affiliate-config";
import {
  clickEventFor,
  commissionLabel,
  expediaStayAvailable,
  goHref,
  partners,
  optionalStayPartnerSlugs,
  stayPartnerSlugs,
  type PartnerSlug,
} from "../affiliate-partners";
import { PartnerLink } from "./tracked-link";

/**
 * Labelled partner modules. A link goes through /go/<partner>. The
 * "We may earn a commission" label shows only when that partner's affiliate
 * IDs are set in this deployment; otherwise the link is a plain outbound
 * search and is labelled as such.
 */

const linkClass =
  "inline-flex text-sm text-ink underline decoration-ink/30 underline-offset-4 hover:text-oxide";
const pillClass =
  "inline-flex border border-ink/20 bg-paper px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:border-oxide hover:text-oxide";

export type CityRef = { city: string; country: string };

export const seasonCities: readonly CityRef[] = [
  { city: "Lagos", country: "Nigeria" },
  { city: "Accra", country: "Ghana" },
  { city: "Calabar", country: "Nigeria" },
];

function anyEarning(slugs: readonly PartnerSlug[]) {
  return slugs.some((slug) => partnerEarning(slug));
}

function liveStayPartnerSlugs(city?: string) {
  return [
    ...stayPartnerSlugs,
    ...optionalStayPartnerSlugs.filter((slug) => {
      if (!partnerEarning(slug)) return false;
      if (slug === "expedia") return expediaStayAvailable(city);
      return true;
    }),
  ];
}

export function PartnerDisclosure({
  earning,
  className = "mt-4",
  earningHint = "if you book through these links",
}: {
  earning: boolean;
  className?: string;
  earningHint?: string;
}) {
  return (
    <p className={`${className} text-[11px] leading-5 uppercase tracking-[0.12em] text-muted`}>
      {earning ? `${commissionLabel} ${earningHint} · ` : "Partner search links · leaves this site · "}
      <Link href="/disclosure" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
        How links are labelled
      </Link>
    </p>
  );
}

function PartnerRow({
  slugs,
  city,
  country,
  name,
  area,
  category,
  placement,
  variant = "pill",
}: {
  slugs: readonly PartnerSlug[];
  city?: string;
  country?: string;
  name?: string;
  area?: string;
  category?: string;
  placement: string;
  variant?: "pill" | "link";
}) {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-3">
      {slugs.map((slug) => {
        const meta = partners[slug];
        return (
          <li key={slug}>
            <PartnerLink
              href={goHref(slug, { city, country, name, area, category, placement })}
              partner={slug}
              placement={placement}
              event={clickEventFor(meta.kind)}
              earning={partnerEarning(slug)}
              className={variant === "pill" ? pillClass : linkClass}
            >
              {meta.label}
            </PartnerLink>
          </li>
        );
      })}
    </ul>
  );
}

/** Hotel search on Trip.com, Agoda, Booking.com, and Expedia for one or more cities. */
export function StayPartners({
  cities = seasonCities,
  placement,
  heading = "Search hotels on partner sites",
  className = "mt-8",
}: {
  cities?: readonly CityRef[];
  placement: string;
  heading?: string;
  className?: string;
}) {
  const earning = cities.some((item) => anyEarning(liveStayPartnerSlugs(item.city)));
  return (
    <aside aria-label="Hotel search on partner sites" className={`${className} border border-ink/15 bg-chart px-5 py-6 md:px-6`}>
      <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">{earning ? "Partner links" : "Outbound search"}</p>
      <h3 className="mt-2 font-display text-2xl leading-none tracking-tight md:text-3xl">{heading}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        Compare live partner searches for the city. Prices, availability, and booking are on
        their site, not here. Expedia uses a verified city or neighbourhood hotel link where
        one is on file.
      </p>
      <div className="mt-2 grid gap-5">
        {cities.map((item) => (
          <div key={`${item.city}-${item.country}`}>
            <p className="mt-3 font-display text-xl leading-none tracking-tight">
              {item.city}, {item.country}
            </p>
            <PartnerRow
              slugs={liveStayPartnerSlugs(item.city)}
              city={item.city}
              country={item.country}
              placement={placement}
            />
          </div>
        ))}
      </div>
      <PartnerDisclosure earning={earning} />
    </aside>
  );
}

/** Partner searches for one listed stay (hotel or short-stay place page). */
export function ListedStayPartners({
  name,
  city,
  country,
  area,
  category,
  placement,
}: {
  name: string;
  city: string;
  country: string;
  area?: string;
  category?: string;
  placement: string;
}) {
  const slugs = liveStayPartnerSlugs(city);
  const earning = anyEarning(slugs);
  return (
    <section aria-label="Compare this stay on partner sites" className="mt-10 border border-ink/15 bg-chart px-5 py-6">
      <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">Booking comparison</p>
      <h2 className="mt-2 font-display text-2xl tracking-tight">Compare dates on partner sites</h2>
      <p className="mt-2 text-sm leading-7 text-muted">
        Searches for “{name}” in {city}. Booking.com uses the verified MEA deep link. Expedia
        uses the verified city or neighbourhood hotel link when one is on file. The stay may
        or may not be listed there; prices and availability are on their site, not here.
      </p>
      <PartnerRow
        slugs={slugs}
        name={name}
        city={city}
        country={country}
        area={area}
        category={category}
        placement={placement}
      />
      <PartnerDisclosure earning={earning} />
    </section>
  );
}

/** Trip.com and Expedia flight search beside the Google Flights board. */
export function FlightPartners({
  placement,
  className = "mt-8",
  lede = "These links open Trip.com’s flight search and Expedia’s verified flights-to-Lagos search. Fares and seats are on their site, not here.",
}: {
  placement: string;
  className?: string;
  lede?: string;
}) {
  const slugs: PartnerSlug[] = ["tripcom-flights", "expedia-flights"];
  const earning = anyEarning(slugs);
  return (
    <aside aria-label="Flight search on partner sites" className={`${className} border border-ink/15 bg-chart px-5 py-6 md:px-6`}>
      <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">{earning ? "Partner link" : "Outbound search"}</p>
      <h3 className="mt-2 font-display text-2xl leading-none tracking-tight md:text-3xl">Book on a travel site</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{lede}</p>
      <PartnerRow slugs={slugs} placement={placement} />
      <PartnerDisclosure earning={earning} />
    </aside>
  );
}

/** Viator tours and experiences search for one or more cities. */
export function ExperiencePartners({
  cities = seasonCities,
  placement,
  heading = "Tours and experiences",
  className = "mt-8",
}: {
  cities?: readonly CityRef[];
  placement: string;
  heading?: string;
  className?: string;
}) {
  const slugs: PartnerSlug[] = ["viator"];
  const earning = anyEarning(slugs);
  return (
    <aside aria-label="Tours and experiences on partner sites" className={`${className} border border-ink/15 bg-paper px-5 py-6 md:px-6`}>
      <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">{earning ? "Partner links" : "Outbound search"}</p>
      <h3 className="mt-2 font-display text-2xl leading-none tracking-tight md:text-3xl">{heading}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        Opens Viator’s own search for the city. Tours, prices, and availability are on their
        site; this directory has not checked them.
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-3">
        {cities.map((item) => (
          <li key={`${item.city}-${item.country}`}>
            <PartnerLink
              href={goHref("viator", { city: item.city, country: item.country, placement })}
              partner="viator"
              placement={placement}
              event="outbound_go"
              earning={partnerEarning("viator")}
              className={pillClass}
            >
              {item.city} on Viator
            </PartnerLink>
          </li>
        ))}
      </ul>
      <PartnerDisclosure earning={earning} />
    </aside>
  );
}

const essentialCard =
  "flex h-full flex-col border border-ink/15 bg-paper px-5 py-5 shadow-[4px_4px_0_0_rgba(184,67,47,0.12)]";

/** Saily eSIM and Wise travel-money links for trip planning. */
export function TravelEssentials({
  placement,
  heading = "Data and money before you land",
  className = "mt-8",
}: {
  placement: string;
  heading?: string;
  className?: string;
}) {
  const slugs: PartnerSlug[] = ["saily", "wise"];
  const earning = anyEarning(slugs);
  return (
    <aside
      aria-label="Travel eSIM and money on partner sites"
      className={`${className} border border-ink/15 bg-chart px-5 py-6 md:px-6`}
    >
      <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">
        {earning ? "Partner links" : "Outbound search"}
      </p>
      <h3 className="mt-2 font-display text-2xl leading-none tracking-tight md:text-3xl">{heading}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        Set up a travel eSIM and a multi-currency card before the flight. Plans, rates, and
        signup stay on Saily and Wise, not here.
      </p>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        <li className={essentialCard}>
          <span className="self-start border border-lagoon/30 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-lagoon">
            Travel eSIM
          </span>
          <p className="mt-4 font-display text-2xl leading-none tracking-tight">Saily eSIM</p>
          <p className="mt-3 flex-1 text-sm leading-7 text-muted">
            Data for Nigeria, Ghana, and West Africa. Skip the airport SIM queue and land
            with a working connection.
          </p>
          <PartnerLink
            href={goHref("saily", { placement })}
            partner="saily"
            placement={placement}
            event="outbound_go"
            earning={partnerEarning("saily")}
            className={`${pillClass} mt-5 self-start`}
          >
            Get a Saily eSIM
          </PartnerLink>
        </li>
        <li className={essentialCard}>
          <span className="self-start border border-brass/30 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-brass">
            Travel money
          </span>
          <p className="mt-4 font-display text-2xl leading-none tracking-tight">Wise</p>
          <p className="mt-3 flex-1 text-sm leading-7 text-muted">
            Hold and spend USD, GBP, EUR, and NGN with the real exchange rate, plus
            international transfers for the trip.
          </p>
          <PartnerLink
            href={goHref("wise", { placement })}
            partner="wise"
            placement={placement}
            event="outbound_go"
            earning={partnerEarning("wise")}
            className={`${pillClass} mt-5 self-start`}
          >
            Open Wise
          </PartnerLink>
        </li>
      </ul>
      <PartnerDisclosure earning={earning} earningHint="if you use these links" />
    </aside>
  );
}
