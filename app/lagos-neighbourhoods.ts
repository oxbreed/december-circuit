import { listedLagosFoodSpots, type LagosAreaId } from "./lagos-guides";
import type { Place } from "./places";

export const lagosNeighbourhoodIds = [
  "victoria-island",
  "ikoyi",
  "lekki",
  "mainland",
] as const;

export type LagosNeighbourhoodId = (typeof lagosNeighbourhoodIds)[number];

export type LagosNeighbourhood = {
  id: LagosNeighbourhoodId;
  path: `/lagos/${LagosNeighbourhoodId}`;
  name: string;
  kicker: string;
  overview: string;
  bookingArea: string;
  image: { src: string; alt: string; caption: string };
};

export const lagosNeighbourhoods: LagosNeighbourhood[] = [
  {
    id: "victoria-island",
    path: "/lagos/victoria-island",
    name: "Victoria Island",
    kicker: "Lagos · Island",
    overview:
      "Victoria Island holds many of the hotels, restaurants and clubs already listed on this directory, close to the Eko Convention Centre and the lagoon. Use the venues on file, then confirm hours and tables on each organiser page.",
    bookingArea: "Victoria Island",
    image: {
      src: "/landmarks/victoria-island-night.jpg",
      alt: "Night scene of a monument in Victoria Island, Lagos",
      caption: "Victoria Island at night — a city photograph already on this site, not a venue photo.",
    },
  },
  {
    id: "ikoyi",
    path: "/lagos/ikoyi",
    name: "Ikoyi",
    kicker: "Lagos · Island",
    overview:
      "Ikoyi is the quieter island neighbourhood on this directory, with listed hotels and restaurants along the lagoon. Plan shorter hops here rather than crossing the city for every meal.",
    bookingArea: "Ikoyi",
    image: {
      src: "/hubs/ikoyi-lagos-aerial-card.webp",
      alt: "Aerial view of Ikoyi and the Lagos lagoon",
      caption: "Ikoyi and the lagoon — photo supplied for this site.",
    },
  },
  {
    id: "lekki",
    path: "/lagos/lekki",
    name: "Lekki",
    kicker: "Lagos · Island",
    overview:
      "Lekki covers Phase 1 and the Lekki–Epe axis on this directory: listed restaurants, beaches and weekend resorts. Traffic on the Lekki–Ikoyi bridge can take longer than the visit itself.",
    bookingArea: "Lekki",
    image: {
      src: "/landmarks/lekki-ikoyi-link-bridge.jpg",
      alt: "Lekki-Ikoyi Link Bridge, Lagos",
      caption: "Lekki-Ikoyi Link Bridge — a city photograph already on this site.",
    },
  },
  {
    id: "mainland",
    path: "/lagos/mainland",
    name: "Mainland",
    kicker: "Lagos · Mainland",
    overview:
      "Mainland listings on this directory sit around Ikeja, Yaba, Surulere and nearby districts, including airport-side hotels. Casual food bands on the Lagos restaurant guide usually run lower here than on the Island.",
    bookingArea: "Lagos",
    image: {
      src: "/landmarks/national-theatre-lagos.jpg",
      alt: "National Theatre, Lagos",
      caption: "National Theatre, Lagos — a city photograph already on this site.",
    },
  },
];

const FOOD_AREA_TO_HOOD: Record<LagosAreaId, LagosNeighbourhoodId> = {
  vi: "victoria-island",
  lekki: "lekki",
  ikeja: "mainland",
  yaba: "mainland",
  surulere: "mainland",
};

function haystack(place: Pick<Place, "name" | "area" | "detail">) {
  return `${place.name} ${place.area ?? ""} ${place.detail ?? ""}`.toLowerCase();
}

function textNeighbourhoods(text: string): LagosNeighbourhoodId[] {
  const found = new Set<LagosNeighbourhoodId>();
  if (/\bvictoria island\b|\boniru\b|\beko atlantic\b/.test(text)) found.add("victoria-island");
  if (/\bikoyi\b/.test(text)) found.add("ikoyi");
  if (/\blekki\b|\bajah\b/.test(text)) found.add("lekki");
  if (
    /\bikeja\b|\byaba\b|\bsurulere\b|\bmaryland\b|\bagege\b|\bfestac\b|\bmainland\b|\boshodi\b|\bgbagada\b|\bmagodo\b|\bogba\b|\bmushin\b|\bapapa\b/.test(
      text,
    )
  ) {
    found.add("mainland");
  }
  return [...found];
}

/** Neighbourhoods supported by the listing’s own area line, name, or the Lagos food guide. */
export function lagosNeighbourhoodsFor(
  place: Pick<Place, "city" | "name" | "area" | "detail">,
): LagosNeighbourhoodId[] {
  if (place.city !== "Lagos") return [];
  const found = new Set<LagosNeighbourhoodId>(textNeighbourhoods(haystack(place)));
  const food = listedLagosFoodSpots.find((spot) => spot.name === place.name);
  if (food) {
    for (const area of food.areas) found.add(FOOD_AREA_TO_HOOD[area]);
  }
  return lagosNeighbourhoodIds.filter((id) => found.has(id));
}

export function lagosNeighbourhoodBySlug(slug: string) {
  return lagosNeighbourhoods.find((item) => item.id === slug) ?? null;
}

export function placesInLagosNeighbourhood<T extends Pick<Place, "city" | "name" | "area" | "detail">>(
  places: T[],
  id: LagosNeighbourhoodId,
) {
  return places.filter((place) => lagosNeighbourhoodsFor(place).includes(id));
}

export function neighbourhoodLabel(id: LagosNeighbourhoodId) {
  return lagosNeighbourhoods.find((item) => item.id === id)?.name ?? id;
}
