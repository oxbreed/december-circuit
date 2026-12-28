import Link from "next/link";
import { partnerEarning } from "../affiliate-config";
import { expediaStayAvailable, goHref } from "../affiliate-partners";
import { cityHubPathForName } from "../city-hub-path";
import { pinForName } from "../geo";
import { lagosNeighbourhoods, lagosNeighbourhoodsFor } from "../lagos-neighbourhoods";
import { placeBudgetHint } from "../place-budget";
import { categorySlug, type PlaceRecord } from "../place-catalog";
import { PartnerLink } from "./tracked-link";

const stayCategories = new Set(["Hotels", "Short-stay", "Beach resorts"]);

export function PlaceAtAGlance({ place }: { place: PlaceRecord }) {
  const pin = pinForName(place.city, place.name);
  const budget = placeBudgetHint(place);
  const hoods = lagosNeighbourhoodsFor(place);
  const mapsHref = pin
    ? `https://www.google.com/maps/search/?api=1&query=${pin.latitude},${pin.longitude}`
    : null;
  const stay = stayCategories.has(place.category);

  return (
    <aside className="mt-8 border border-ink/15 bg-chart px-5 py-6 md:px-6" aria-labelledby="at-a-glance">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lagoon">At a glance</p>
      <h2 id="at-a-glance" className="mt-2 font-display text-3xl tracking-tight">
        The listing
      </h2>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">Category</dt>
          <dd className="mt-1 text-sm text-ink">
            <Link href={`/categories/${categorySlug(place.category)}`} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              {place.category}
            </Link>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">Where</dt>
          <dd className="mt-1 text-sm text-ink">
            {place.area ? `${place.area}, ` : null}
            <Link href={cityHubPathForName(place.city)} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              {place.city}
            </Link>
            {`, ${place.country}`}
          </dd>
        </div>
        {hoods.length > 0 ? (
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">Neighbourhood</dt>
            <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {hoods.map((id) => {
                const hood = lagosNeighbourhoods.find((item) => item.id === id);
                return hood ? (
                  <Link key={id} href={hood.path} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
                    {hood.name}
                  </Link>
                ) : null;
              })}
            </dd>
          </div>
        ) : null}
        {budget ? (
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">Planning band</dt>
            <dd className="mt-1 text-sm text-ink">
              {budget.tier}
              <span className="mt-1 block text-muted">{budget.note}</span>
            </dd>
          </div>
        ) : null}
        {place.checked ? (
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">Checked</dt>
            <dd className="mt-1 text-sm text-ink">{place.checked}</dd>
          </div>
        ) : null}
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        {mapsHref ? (
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex border border-ink/25 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide"
          >
            Google Maps
          </a>
        ) : null}
        {stay ? (
          <PartnerLink
            href={goHref("booking", {
              name: place.name,
              city: place.city,
              country: place.country,
              area: place.area,
              category: place.category,
              placement: "place-glance",
            })}
            partner="booking"
            placement="place-glance"
            event="stay_click"
            earning={partnerEarning("booking")}
            className="inline-flex bg-ink px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-chart"
          >
            Search Booking.com
          </PartnerLink>
        ) : null}
        {stay && expediaStayAvailable(place.city) ? (
          <PartnerLink
            href={goHref("expedia", {
              name: place.name,
              city: place.city,
              country: place.country,
              area: place.area,
              category: place.category,
              placement: "place-glance",
            })}
            partner="expedia"
            placement="place-glance"
            event="stay_click"
            earning={partnerEarning("expedia")}
            className="inline-flex border border-ink/25 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide"
          >
            Search Expedia
          </PartnerLink>
        ) : null}
        {stay ? null : (
          <a
            href={place.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-ink px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-chart"
          >
            Organiser page
          </a>
        )}
      </div>
    </aside>
  );
}
