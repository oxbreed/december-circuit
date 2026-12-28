import type { PlaceRecord } from "../place-catalog";
import { neighbourhoodLabel, lagosNeighbourhoodsFor } from "../lagos-neighbourhoods";

export function VenueEditorialHeader({ place }: { place: PlaceRecord }) {
  const hoods = lagosNeighbourhoodsFor(place);
  const area =
    place.area ||
    (hoods.length > 0 ? hoods.map(neighbourhoodLabel).join(" · ") : `${place.city}, ${place.country}`);

  return (
    <div className="mt-8 border border-ink/15 bg-chart px-6 py-10 md:px-10 md:py-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lagoon">{place.category}</p>
      <p className="mt-4 font-display text-3xl italic leading-tight text-oxide sm:text-4xl">{area}</p>
      <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
        Sourced listing for {place.city}, {place.country}. Open the organiser page for current
        hours, menus and booking.
      </p>
    </div>
  );
}
