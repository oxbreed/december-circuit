import { pinForName } from "./geo";
import type { Place } from "./places";

const HUB_CITIES = new Set(["Lagos", "Accra", "Abuja", "Calabar"]);

/**
 * Thin place rule: a listing stays noindex only when it is a genuine stub —
 * missing a name, city, or organiser URL, or a non-hub city row that has no
 * area, detail, checked date, or sourced coordinates. Lagos and other hub-city
 * venues with a sourced organiser page are indexable.
 */
export function placeIsThin(
  place: Pick<Place, "name" | "city" | "area" | "detail" | "url" | "checked">,
) {
  if (!place.name?.trim() || !place.city?.trim() || !place.url?.trim()) return true;
  if (HUB_CITIES.has(place.city)) return false;
  if (place.area && place.area.trim()) return false;
  if (place.detail && place.detail.trim()) return false;
  if (place.checked && place.checked.trim()) return false;
  return !pinForName(place.city, place.name);
}
