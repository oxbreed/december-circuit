import { lagosFoodAreas, listedLagosFoodSpots } from "./lagos-guides";
import { lagosNeighbourhoodsFor } from "./lagos-neighbourhoods";
import type { Place } from "./places";

export type BudgetTier = "₦" | "₦₦" | "₦₦₦";

/**
 * Planning tier only when the Lagos restaurant guide already places the venue
 * in a neighbourhood with a checked casual-jollof band. Never invents a venue price.
 */
export function placeBudgetHint(
  place: Pick<Place, "city" | "name" | "category" | "area" | "detail">,
): { tier: BudgetTier; note: string } | null {
  if (place.city !== "Lagos" || place.category !== "Restaurants") return null;
  const listed = listedLagosFoodSpots.find((spot) => spot.name === place.name);
  if (!listed) return null;

  const mainland = listed.areas.some((area) => area === "ikeja" || area === "yaba" || area === "surulere");
  const lekki = listed.areas.includes("lekki");
  const vi = listed.areas.includes("vi");
  const hoods = lagosNeighbourhoodsFor(place);

  let tier: BudgetTier = "₦₦";
  if (mainland && !vi && !lekki) tier = "₦";
  else if (vi && !mainland) tier = "₦₦₦";
  else if (lekki && !vi) tier = "₦₦";
  else if (hoods.includes("mainland") && !hoods.includes("victoria-island")) tier = "₦";

  const bands = listed.areas
    .map((id) => lagosFoodAreas.find((area) => area.id === id))
    .filter((area): area is (typeof lagosFoodAreas)[number] => Boolean(area))
    .map((area) => `${area.name} casual jollof ${area.jollofBand}`)
    .join("; ");

  return {
    tier,
    note: bands
      ? `Planning band from the Lagos restaurant guide: ${bands}. Confirm the day’s menu with the venue.`
      : "Planning band from the Lagos restaurant guide. Confirm the day’s menu with the venue.",
  };
}
