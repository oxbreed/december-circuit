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
  vibe: string;
  bestFor: string;
  gettingAround: string;
  stayNightlife: string;
  faqs: { question: string; answer: string }[];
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
      "Victoria Island holds many of the hotels, restaurants and clubs listed on this directory, close to the Eko Convention Centre and the lagoon. Open each organiser page for current hours and tables.",
    vibe:
      "Victoria Island is Lagos Island’s commercial strip: offices by day, hotel restaurants and clubs after dark, with the lagoon on one side and short hops toward Ikoyi.",
    bestFor:
      "First visits, business trips and nights when you want a hotel, a table and a club in the same district rather than crossing the city for every plan.",
    gettingAround:
      "Most visitors use ride apps such as Bolt or inDrive. Allow extra time for Island traffic, especially between Victoria Island, Ikoyi and Lekki in the evening.",
    stayNightlife:
      "Listed stays include hotels and short-lets on the Island. Nightlife on this directory includes rooms such as Loud Lagos and Vaniti Lagos. Confirm the venue is trading before you go.",
    faqs: [
      {
        question: "Is Victoria Island a good base in Lagos?",
        answer:
          "Yes, if you want hotels, restaurants and nightlife close together. It is busier and usually dearer than the Mainland. Ikoyi is the quieter neighbour if you still want to stay on the Island.",
      },
      {
        question: "How do I get around Victoria Island?",
        answer:
          "Ride apps are the usual option. Walking works for short hops on some streets, but evening traffic between Victoria Island, Ikoyi and Lekki can take longer than the map suggests.",
      },
      {
        question: "Where can I search for a Victoria Island hotel?",
        answer:
          "Use the Booking.com or Expedia stay search on this page. Those links leave dirtydecember.info. Listed hotels and short-stays below open their own organiser pages.",
      },
      {
        question: "Does this page book tables or club entry?",
        answer:
          "No. dirtydecember.info does not take bookings or payments. Open the venue page for current details, and confirm dress code, door policy and any table minimum on the night.",
      },
    ],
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
    vibe:
      "Ikoyi is residential and leafy compared with Victoria Island, with lagoon views, hotel dining and a slower evening pace.",
    bestFor:
      "Travellers who want an Island stay without sleeping in the middle of the Victoria Island club strip, plus dinners that do not need a long cross-town drive.",
    gettingAround:
      "Ikoyi sits beside Victoria Island and connects toward Lekki by the Lekki-Ikoyi Link Bridge. Ride apps are the practical way to move; bridge traffic can still slow the trip.",
    stayNightlife:
      "Listed stays include Mövenpick Hotel Ikoyi Lagos, Sun Heaven Hotel Ikoyi and The Five Ikoyi. Eat nearby, then treat Victoria Island as the closer nightlife hop.",
    faqs: [
      {
        question: "How is Ikoyi different from Victoria Island?",
        answer:
          "Ikoyi is the quieter Island neighbourhood. Victoria Island holds more of the listed clubs and late rooms. Many visitors stay in Ikoyi and ride across for dinner or a night out.",
      },
      {
        question: "Is Ikoyi convenient for Lagos Island plans?",
        answer:
          "Yes for Island itineraries. Victoria Island is next door, and Lekki is across the link bridge. Mainland plans still mean a longer drive.",
      },
      {
        question: "Which Ikoyi stays are listed here?",
        answer:
          "This directory lists hotels and short-stays such as Mövenpick Hotel Ikoyi Lagos, Sun Heaven Hotel Ikoyi and The Five Ikoyi. Open each organiser page for current details.",
      },
      {
        question: "Can I search Ikoyi hotels from this page?",
        answer:
          "Yes. The Booking.com and Expedia links search stays in Ikoyi and leave this site. dirtydecember.info does not show live rates or take the booking.",
      },
    ],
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
    vibe:
      "Lekki is the longer Island axis east of Ikoyi: Phase 1 restaurants and cinemas, then beaches, estates and weekend resorts further along the peninsula.",
    bestFor:
      "Beach days, weekend stays and visitors who want Lekki Phase 1 dining without basing every night on Victoria Island.",
    gettingAround:
      "Plan around Lekki traffic. The Lekki-Ikoyi Link Bridge is the usual Island crossing; a short hop on the map can take much longer at peak times. Ride apps are the usual choice.",
    stayNightlife:
      "Listed options include Terraform Hotel in Lekki Phase 1 and beach stays such as Lekki Leisure Lake. Confirm resort access and day-pass rules on the organiser page.",
    faqs: [
      {
        question: "What does the Lekki hub cover?",
        answer:
          "Lekki Phase 1 and the wider Lekki–Epe axis, including listed restaurants, cinemas, beaches and weekend resorts. It is not the same district as Victoria Island or Ikoyi.",
      },
      {
        question: "Why does traffic matter if I stay in Lekki?",
        answer:
          "Lekki sits further along the Island. Crossing to Ikoyi or Victoria Island can take longer than the visit itself, especially in the evening. Group plans in one area when you can.",
      },
      {
        question: "Are there beaches and weekend stays in Lekki?",
        answer:
          "Yes. This directory lists Lekki Leisure Lake among beach resorts, plus other Lagos beach pages on the year-round resorts guide. Confirm current access with the venue.",
      },
      {
        question: "How do I search hotels in Lekki?",
        answer:
          "Use the Booking.com or Expedia stay search on this page. Both links leave dirtydecember.info. Listed stays below open the organiser’s own page.",
      },
    ],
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
    vibe:
      "The Mainland is everyday Lagos: Ikeja’s airport and GRA side, Yaba’s campus and tech corridor, Surulere’s casual food streets, and a different pace from the Island.",
    bestFor:
      "Airport-side stays, lower casual food bands, and visitors whose plans sit in Ikeja, Yaba or Surulere rather than Victoria Island.",
    gettingAround:
      "Murtala Muhammed International Airport is on the Mainland. Ride apps such as Bolt and inDrive are the usual way into Ikeja or across to the Island. Island evenings still need a traffic buffer.",
    stayNightlife:
      "Use Mainland hotels when you land late or your meetings are in Ikeja. For Island clubs, plan the ride rather than assuming a short hop. Confirm each listed venue on its organiser page.",
    faqs: [
      {
        question: "Which areas does the Mainland hub cover?",
        answer:
          "Listings around Ikeja, Yaba, Surulere and nearby Mainland districts, including airport-side hotels. Island neighbourhoods have their own hubs.",
      },
      {
        question: "Is Mainland food cheaper than the Island?",
        answer:
          "The Lagos restaurant guide’s planning bands usually put a casual Mainland jollof plate lower than Victoria Island or Lekki. Those bands are not a live menu.",
      },
      {
        question: "Is the Mainland useful if I fly into Lagos?",
        answer:
          "Yes. The international airport is on the Mainland, so an Ikeja-side stay can be simpler after a late arrival. Island plans still need a road transfer.",
      },
      {
        question: "How do I search Mainland hotels?",
        answer:
          "The stay search on this page uses the Lagos city hotel links, because there is no separate verified Mainland deep link. Filter the results for Ikeja or another Mainland district on the partner site.",
      },
    ],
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
