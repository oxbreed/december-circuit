import type { Place } from "./places";

const groups = [
  { label: "Hotels and stays", categories: ["Hotels", "Beach resorts", "Short-stay"] },
  { label: "Clubs and nightlife", categories: ["Clubs", "Bars"] },
  { label: "Places to visit and practical stops", categories: ["Beaches", "Practical stops", "Recreation centres"] },
  { label: "Car rental", categories: ["Car rental"] },
] as const;

export function destinationDirectoryLinks(
  records: readonly Place[],
  scope: { country: string; city?: string },
) {
  const available = new Set(records.filter((place) =>
    place.country === scope.country && (!scope.city || place.city === scope.city) &&
    /^https?:\/\//.test(place.url) && !/^closed\b/i.test(place.detail ?? ""),
  ).map((place) => place.category));
  return groups.flatMap(({ label, categories }) => {
    const current = categories.filter((name) => available.has(name));
    if (current.length === 0) return [];
    const params = new URLSearchParams({ country: scope.country });
    if (scope.city) params.set("city", scope.city);
    current.forEach((category) => params.append("category", category));
    return [{ label, href: `/places?${params.toString()}` }];
  });
}
