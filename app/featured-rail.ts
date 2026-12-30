import { isFeaturedNightExpired } from "./event-expiry";
import { eventDateSpan } from "./event-dates";
import type { CircuitEvent } from "./events";
import { presentEvent } from "./event-view";
import { selectAutoFeatured } from "./auto-featured";
import {
  homeFeatureKeys,
  posterForEvent,
  posterFrom,
  type HomeFeatureKey,
  type HomePoster,
} from "./home-featured";
import { landmarks } from "./landmarks";
import { eventTripId } from "./trip";
import { upcomingEventsFrom } from "./upcoming-events";
import type { RailCard } from "./featured-rail-count";

export { FEATURED_RAIL_PAGE, initialRailCount, nextRailCount } from "./featured-rail-count";
export type { RailCard } from "./featured-rail-count";

type AddedSpec = {
  id: string;
  sourceId: string;
  when: string;
  artist: string;
  title: string;
  /** Local copy of an organiser image already seen on the sourced page. */
  poster?: HomePoster;
};

/**
 * New shows added beside the existing featured cards. Only events with a
 * picture are listed. AfroFuture, Zaama Disco and Future Fest are omitted
 * here because those listings are already in homeFeatureKeys.
 */
const addedWithImages: readonly AddedSpec[] = [
  {
    id: "supercar-spectacle-ii",
    sourceId: "supercar-spectacle-ii-2027",
    when: "2 January 2027",
    artist: "Supercar Spectacle II",
    title: "Automotive & lifestyle festival, Borteyman Stadium",
    poster: {
      src: "/events/supercar-spectacle-ii-2027.webp",
      alt: "Official Supercar Spectacle poster for 2 January 2027 at Borteyman Stadium, Accra",
      name: "Supercar Spectacle II",
      city: "Accra",
      credit: "Supercar Spectacle, supplied official promotional flyer.",
      creditUrl: "https://supercarspectacle.com/",
    },
  },
  {
    id: "daybreeze-all-white",
    sourceId: "daybreeze-all-white-2027",
    when: "3 January 2027",
    artist: "Pepsi × DayBreeze",
    title: "All-White New Year Party, Haven 11",
    poster: {
      src: "/events/daybreeze-all-white-2027.webp",
      alt: "Official DayBreeze and Naija Nation All-White New Year Party flyer, 3 January 2027, Haven 11",
      name: "DayBreeze: All-White New Year Party",
      city: "Lagos",
      credit: "DayBreeze / Naija Nation, official 3 January promotional artwork.",
      creditUrl: "https://ourdaybreeze.pv.pro/events/daybreeze-27",
    },
  },
  {
    id: "vector-cue-rated",
    sourceId: "vector-cue-rated-2027",
    when: "1 January 2027",
    artist: "Vector",
    title: "Cue-Rated, J. Randle Centre",
    poster: {
      src: "/events/vector-cue-rated-2027.webp",
      alt: "Official Vector Cue-Rated poster, Friday 1 January 2027, J. Randle Centre, Onikan",
      name: "Vector: Cue-Rated",
      city: "Lagos",
      credit: "Vector / J. Randle Centre, supplied joint promotional flyer.",
      creditUrl: "https://www.instagram.com/vectorthaviper/",
    },
  },
  {
    id: "blaqbonez-big-performer",
    sourceId: "blaqbonez-big-performer-2026",
    when: "30 December 2026",
    artist: "Blaqbonez",
    title: "The Big Performer, Queens Park",
    poster: {
      src: "/events/blaqbonez-big-performer-2026.webp",
      alt: "Blaqbonez The Big Performer Lagos-only flyer adaptation, 30 December 2026, Queens Park, VI",
      name: "The Big Performer Live in Lagos",
      city: "Lagos",
      credit: "Blaqbonez / Chocolate City Music, supplied promotional artwork adapted for the Lagos date.",
      creditUrl: "https://www.instagram.com/blaqbonez/",
    },
  },
  {
    id: "uli-music-fest",
    sourceId: "uli-music-fest-2026",
    when: "30 December 2026",
    artist: "Timaya & Phyno",
    title: "Uli Music Festival, 2 Kings Concert",
    poster: {
      src: "/events/uli-music-fest-2026.webp",
      alt: "Official Uli Music Festival 2026 concert flyer, Timaya and Phyno",
      name: "Uli Music Festival 2026",
      city: "Uli, Anambra",
      credit: "Five Star Music / Kcee, supplied official promotional flyer.",
      creditUrl: "https://www.instagram.com/iam_kcee/",
    },
  },
  {
    id: "timaya-day-5",
    sourceId: "timaya-day-5-2027",
    when: "1 January 2027",
    artist: "Timaya, Awilo Longomba & Tiwa Savage",
    title: "Timaya Day 5.0, Samson Siasia Stadium",
    poster: {
      src: "/events/timaya-day-5-2027.webp",
      alt: "Official Timaya Day 5.0 Awilo Longomba poster, 1 January 2027, Yenagoa",
      name: "Timaya Day 5.0",
      city: "Yenagoa",
      credit: "Timaya / DM Records Ltd, supplied official promotional flyer.",
      creditUrl: "https://www.instagram.com/timayatimaya/",
    },
  },
  {
    id: "swaguu-live",
    sourceId: "swaguu-live-mainland",
    when: "29 December",
    artist: "Seyi Vibez",
    title: "SWAGUU Live in Concert, Tafawa Balewa Square",
    poster: {
      src: "/events/seyi-vibez-swaguu-2026.webp",
      alt: "Updated Seyi Vibez SWAGUU Live flyer, 29 December 2026, Tafawa Balewa Square, 9:30 pm to 4 am",
      name: "SWAGUU Live in Concert",
      city: "Lagos",
      credit: "Mainland Block Party / The Plug, supplied updated promotional artwork.",
      creditUrl: "https://www.instagram.com/mainlandblockparty/",
    },
  },
  {
    id: "taste-the-culture-wizkid",
    sourceId: "taste-the-culture-accra-2026",
    when: "27 December",
    artist: "Wizkid",
    title: "Taste the Culture, El-Wak Stadium",
    poster: {
      src: "/events/wizkid-taste-the-culture-2026.webp",
      alt: "Wizkid at Taste the Culture on 27 December 2026, El-Wak Stadium, Accra",
      name: "Taste the Culture 2026",
      city: "Accra",
      credit: "Taste the Culture, official artist announcement via GhanaMotion.",
      creditUrl: "https://www.ghanamotion.com/wizkid-taste-the-culture-festival-el-wak-stadium-accra/",
    },
  },
  {
    id: "burna-boy-vein-end-of-year",
    sourceId: "burna-boy-vein-end-of-year-2026",
    when: "31 December",
    artist: "Burna Boy",
    title: "End of the Year Party, VEIN Lagos",
    poster: {
      src: "/events/burna-boy-vein-2026.webp",
      alt: "End of the Year Party with Burna Boy at VEIN Lagos, 31 December 2026",
      name: "End of the Year Party with Burna Boy",
      city: "Lagos",
      credit: "VEIN Lagos / Sheyman, supplied promotional artwork.",
      creditUrl: "https://www.instagram.com/sheyman/",
    },
  },
  {
    id: "weloveya-festival",
    sourceId: "weloveya-festival-2026",
    when: "26-27 December",
    artist: "Olamide at WeLovEya",
    title: "WeLovEya Festival, Place de l’Amazone",
    poster: {
      src: "/events/weloveya-olamide-2026.webp",
      alt: "Olamide, original WeLovEya 2026 official lineup artwork",
      name: "WeLovEya Festival 2026",
      city: "Cotonou",
      credit: "WeLovEya Festival, official Olamide artist artwork.",
      creditUrl: "https://weloveyafestival.com/#programme",
    },
  },
  {
    id: "fuze-festival",
    sourceId: "fuze-festival-tikkbay",
    when: "19 December",
    artist: "FUZE Festival 5.0",
    title: "Flavour, Tiwa Savage, Adekunle Gold",
    poster: {
      src: "/events/fuze-festival-2026.webp",
      alt: "FUZE Festival 5.0 poster with Flavour, Tiwa Savage, Adekunle Gold, Fola and OG Abbah, Tafawa Balewa Square, 19 December 2026",
      name: "FUZE Festival 5.0",
      city: "Lagos",
      credit: "Stanbic IBTC Pension Managers, via the TikkBay listing.",
      creditUrl: "https://www.tikkbay.com/discover-listings/fuze-festival-50-eFYbNO",
    },
  },
  {
    id: "rapperholic",
    sourceId: "rapperholic-home",
    when: "25 December",
    artist: "Rapperholic",
    title: "Sarkodie, Grand Arena",
    poster: {
      src: "/events/rapperholic-2026.webp",
      alt: "Sarkodie, from the Rapperholic concert site, Grand Arena, Accra, 25 December 2026",
      name: "Rapperholic",
      city: "Accra",
      credit: "Rapperholic / Sarkodie, organiser site.",
      creditUrl: "https://rapperholic.com/",
    },
  },
  {
    id: "flytime-circle",
    sourceId: "flytime-fest-home",
    when: "25 December",
    artist: "Asake",
    title: "Flytime Circle, Eko Convention Centre",
    poster: {
      src: "/events/flytime-circle-2026.webp",
      alt: "Flytime Circle 2026 poster for 25 December at Eko Convention Centre, Lagos",
      name: "Flytime Circle",
      city: "Lagos",
      credit: "Flytime Promotions, organiser poster.",
      creditUrl: "https://www.flytimefest.com/",
    },
  },
  {
    id: "fally-ipupa",
    sourceId: "fally-ipupa-tikerama",
    when: "24-25 December",
    artist: "Fally Ipupa",
    title: "Stade Félix Houphouët-Boigny",
    poster: {
      src: "/events/fally-ipupa-abidjan-2026.webp",
      alt: "Fally Ipupa concert poster for 24 and 25 December 2026 at Stade Félix Houphouët-Boigny, Abidjan",
      name: "Fally Ipupa",
      city: "Abidjan",
      credit: "Tikerama event cover.",
      creditUrl: "https://tikerama.com/fr/evenements/fally-ipupa-en-concert-au-stade-fhb",
    },
  },
  {
    id: "promiseland",
    sourceId: "promiseland-home",
    when: "26 December",
    artist: "Promiseland",
    title: "King Promise, GHUD Park",
    poster: {
      src: "/events/promiseland-2026.webp",
      alt: "Promiseland 2026 with King Promise at GHUD Park, Accra, 26 December",
      name: "Promiseland",
      city: "Accra",
      credit: "Promiseland, organiser site.",
      creditUrl: "https://promiseland.online/",
    },
  },
  {
    id: "nigerianmetro-boat-cruise",
    sourceId: "nigerianmetro-christmas-eve-boat-2026",
    when: "24 December",
    artist: "NigerianMetro Christmas Eve",
    title: "All-White Boat Cruise, Lekki Phase 1",
    poster: {
      src: "/events/nigerianmetro-christmas-eve-boat-cruise-2026.webp",
      alt: "NigerianMetro Christmas Eve All-White Boat Cruise poster for 24 December 2026 in Lagos",
      name: "NigerianMetro Christmas Eve All-White Boat Cruise 2026",
      city: "Lagos",
      credit: "Nigerianmetro, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/nigerianmetro-christmas-eve-all-white-boat-cruise-2026-tickets-2005498842023",
    },
  },
  {
    id: "nyc-to-lagos-detty",
    sourceId: "nyc-to-lagos-detty-december",
    when: "24 December",
    artist: "NYC to Lagos",
    title: "Detty December Off Duty, Haven 11",
    poster: {
      src: "/events/nyc-to-lagos-detty-december-2026.webp",
      alt: "NYC to Lagos Detty December poster for 24 December 2026 at Haven 11, Lekki Phase 1",
      name: "NYC to Lagos Detty December (Detty December Off Duty)",
      city: "Lagos",
      credit: "Sounds Of Afrobeats, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/nyc-to-lagos-detty-december-tickets-2005822939407",
    },
  },
  {
    id: "creme-de-la-creme",
    sourceId: "creme-de-la-creme-lagos",
    when: "26-27 December",
    artist: "Crème de la Crème",
    title: "Car and fashion show, Lekki Phase 1",
    poster: {
      src: "/events/creme-de-la-creme-2026.webp",
      alt: "Crème de la Crème Detty December Edition poster for 26 and 27 December 2026 at Notes Lifestyle, Lekki Phase 1",
      name: "Crème de la Crème – Africa's Premier Car & Fashion Show, Detty December Edition",
      city: "Lagos",
      credit: "LuxAfrica Hub Limited, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/creme-de-la-creme-tickets-2005468197364",
    },
  },
  {
    id: "drunch-in-the-city",
    sourceId: "drunch-in-the-city-lagos",
    when: "28 December",
    artist: "Drunch in the City",
    title: "Lagos Edition, Lekki Leisure Park",
    poster: {
      src: "/events/drunch-in-the-city-lagos-2026.webp",
      alt: "Drunch in the City Lagos Edition poster for 28 December 2026 at Lekki Leisure Park",
      name: "Drunch in the City: Lagos Edition (theme Made in Africa)",
      city: "Lagos",
      credit: "Detty Tours / Detty Experience, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/drunch-in-the-city-lagos-edition-tickets-2004093431402",
    },
  },
  {
    id: "diaspora-fest-3",
    sourceId: "diaspora-fest-3-shoday",
    when: "30 December",
    artist: "Diaspora Fest 3.0",
    title: "Shoday, Voda Beach Club",
    poster: {
      src: "/events/diaspora-fest-3-2026.webp",
      alt: "Diaspora Fest 3.0 poster with Shoday for 30 December 2026 at Voda Beach Club, Lekki",
      name: "Diaspora Fest 3.0 featuring Shoday",
      city: "Lagos",
      credit: "Afro-Clinch Entertainment x Seakay Ent, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/diaspora-fest-30-featuring-shoday-performing-live-tickets-2004029327666",
    },
  },
  {
    id: "uds-yacht",
    sourceId: "uds-yacht-experience",
    when: "30 December",
    artist: "UDS Yacht Experience",
    title: "Ugly Duck Society, Lekki Phase 1",
    poster: {
      src: "/events/uds-yacht-experience-2026.webp",
      alt: "UDS Yacht Experience poster for 30 December 2026 in Lekki Phase 1",
      name: "UDS Yacht Experience",
      city: "Lagos",
      credit: "Ugly Duck Society, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/uds-yacht-party-tickets-2003546446355",
    },
  },
  {
    id: "padel-pilates",
    sourceId: "padel-pilates-softlife",
    when: "30 December",
    artist: "Padel & Pilates",
    title: "Softlife Wellness Morning, Ikoyi",
    poster: {
      src: "/events/padel-pilates-softlife-2026.webp",
      alt: "Padel and Pilates Softlife Wellness Morning poster for 30 December 2026 in Ikoyi, Lagos",
      name: "Padel & Pilates: Softlife Wellness Morning",
      city: "Lagos",
      credit: "Detty Tours / Detty Experience, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/padels-pilates-softlife-wellness-morning-tickets-2004094820557",
    },
  },
  {
    id: "countdown-nye",
    sourceId: "countdown-nye-lituation",
    when: "31 December",
    artist: "The Countdown",
    title: "New Year's Eve, Casa 45",
    poster: {
      src: "/events/the-countdown-nye-2026.webp",
      alt: "The Countdown New Year's Eve poster for 31 December 2026 at Casa 45, Victoria Island",
      name: "The Countdown – New Year's Eve (Lituation Homecoming)",
      city: "Lagos",
      credit: "Lituation Events Ent, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.co.uk/e/the-countdown-new-years-eve-tickets-2004902387010",
    },
  },
  {
    id: "greater-lagos-countdown",
    sourceId: "greater-lagos-countdown-tix",
    when: "31 December",
    artist: "The Greater Lagos Countdown 2027",
    title: "New Year's Eve, Tafawa Balewa Square",
    poster: {
      src: "/events/greater-lagos-countdown-2027.webp",
      alt: "The Greater Lagos Countdown 2027 official poster for 31 December at Tafawa Balewa Square, Lagos",
      name: "The Greater Lagos Countdown 2027",
      city: "Lagos",
      credit: "Lagos State Government and the Lagos State Ministry of Tourism, Arts and Culture, via the Tix Africa listing.",
      creditUrl: "https://tix.africa/discover/lagoscountdown2027",
    },
  },
  {
    id: "amapiano-land",
    sourceId: "amapiano-land-lagos",
    when: "2 January",
    artist: "Amapiano Land Lagos",
    title: "New Year's Celebration, Casa 45",
    poster: {
      src: "/events/amapiano-land-lagos-2027.webp",
      alt: "Amapiano Land Lagos New Year's Celebration poster for 2 January 2027 at Casa 45, Victoria Island",
      name: "Amapiano Land Lagos – New Year's Celebration",
      city: "Lagos",
      credit: "WhatsTheMotiveAFRICA, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.com/e/amapianoland-lagos-lagos-biggest-new-years-celebration-tickets-2006890217665",
    },
  },
  {
    id: "zttw-fest",
    sourceId: "zttw-fest-home",
    when: "2 January",
    artist: "Zlatan",
    title: "ZTTW Fest, White Stone Event Place",
    poster: {
      src: "/events/zttw-fest-2027.webp",
      alt: "ZTTW Fest 2027 official poster for 2 January at White Stone Event Place, Oniru, Lagos",
      name: "ZTTW Fest 2027",
      city: "Lagos",
      credit: "ZTTW Fest, organiser poster.",
      creditUrl: "https://zttwfest.com",
    },
  },
  {
    id: "apala-disco-night-iii",
    sourceId: "apala-disco-night-iii-2027",
    when: "3 January 2027",
    artist: "DJ Tunez & Terry Apala",
    title: "Apala Disco Night III, La Madison Place",
    poster: {
      src: "/events/apala-disco-night-iii-2027.webp",
      alt: "Apala Disco Night III promotional poster for Sunday 3 January 2027 at La Madison Place, Lagos",
      name: "Apala Disco Night III",
      city: "Lagos",
      credit: "DJ Tunez and Terry Apala, promotional flyer.",
      creditUrl: "https://www.intunezwetrust.com/shows/",
    },
  },
  {
    id: "escape-zuma",
    sourceId: "escape-zuma-lituation",
    when: "4 January",
    artist: "The Escape at Zuma",
    title: "Lituation Homecoming, Victoria Island",
    poster: {
      src: "/events/the-escape-zuma-lagos-2027.webp",
      alt: "The Escape at Zuma Lagos poster for 4 January 2027 at Zuma Lagos, Victoria Island",
      name: "The Escape at Zuma Lagos (Lituation Homecoming)",
      city: "Lagos",
      credit: "Lituation Events Ent, via the Eventbrite listing.",
      creditUrl: "https://www.eventbrite.co.uk/e/the-escape-at-zuma-lagos-tickets-2005473572441",
    },
  },
  {
    id: "itan-ati-alo",
    sourceId: "itan-ati-alo-2026",
    when: "30 December 2026",
    artist: "Ìtàn àti Àlọ́",
    title: "Àriyà Village Experience, J. Randle Centre",
    poster: {
      src: "/events/itan-ati-alo-2026.webp",
      alt: "Motherland Reality Television Ìtàn àti Àlọ́ official flyer, 30 December 2026",
      name: "Ìtàn àti Àlọ́: An Àriyà Village Experience",
      city: "Lagos",
      credit: "Motherland Reality Television / J. Randle Centre, supplied promotional flyer.",
      creditUrl: "https://www.instagram.com/motherlandrtv/",
    },
  },
  {
    id: "rewind-lagos",
    sourceId: "rewind-lagos-2026",
    when: "30 December 2026",
    artist: "DJ Jimmy Jatt & Yaw",
    title: "Rewind: A Flashback Concert, Eko Hotels",
    poster: {
      src: "/events/rewind-lagos-2026.webp",
      alt: "Rewind A Flashback Concert official promotional flyer, Eko Hotels, 30 December",
      name: "Rewind: A Flashback Concert",
      city: "Lagos",
      credit: "Yaw Naija TV / DJ Jimmy Jatt, supplied promotional flyer.",
      creditUrl: "https://rewindconcert.com/event/rewind-concert-lagos-2/",
    },
  },
  {
    id: "boj-ajebutter-mencf",
    sourceId: "boj-ajebutter-mencf-2026",
    when: "30 December 2026",
    artist: "BOJ & Ajebutter22",
    title: "Make E No Cause Fight Festival, Victoria Island",
    poster: {
      src: "/events/boj-ajebutter-mencf-2026.webp",
      alt: "BOJ and Ajebutter22 Make E No Cause Fight Festival flyer, Victoria Island, 30 December",
      name: "Make E No Cause Fight Festival",
      city: "Lagos",
      credit: "BOJ / Ajebutter22 / The Plug, supplied promotional flyer.",
      creditUrl: "https://mainlandblockparty.com/event/boj/",
    },
  },
  {
    id: "discover-gidi-nigeria",
    sourceId: "discover-gidi-nigeria-2027",
    when: "27 December 2027 to 1 January 2028",
    artist: "Discover Gidi",
    title: "Nigeria 2027 — Travel Package",
    poster: {
      src: "/events/discover-gidi-nigeria-2027.webp",
      alt: "Discover Gidi Nigeria December 2027 travel package promotional flyer",
      name: "Discover Gidi Nigeria 2027 travel package",
      city: "Lagos",
      credit: "Discover Gidi, supplied promotional flyer.",
      creditUrl: "https://discovergidi.com/dg-nigeria/",
    },
  },
  {
    id: "ijgb-masquerade",
    sourceId: "ijgb-masquerade-2027",
    when: "2 January 2027 to 3 January 2027",
    artist: "IJGB and the Masquerade",
    title: "Interactive Theatre, The Garden, Ikoyi",
    poster: {
      src: "/events/ijgb-masquerade-2027.webp",
      alt: "Official IJGB and the Masquerade updated flyer",
      name: "IJGB and the Masquerade",
      city: "Lagos",
      credit: "QIB Productions / The Garden, supplied updated promotional flyer.",
      creditUrl: "https://linktr.ee/qibproductions",
    },
  },
  // Keep one featured production card, using the next unexpired run block.
  ...["30 December 2026", "1 January 2027 to 3 January 2027", "9 January 2027 to 10 January 2027"].map(when => ({
    id: "itoro-musical",
    sourceId: "itoro-musical-2027",
    when,
    artist: "ITORO! The Musical",
    title: "Terra Kulture Arena, Victoria Island",
    poster: {
      src: "/events/itoro-musical-2027.webp",
      alt: "Official current ITORO! The Musical flyer",
      name: "ITORO! The Musical",
      city: "Lagos",
      credit: "Bolanle Austen-Peters Productions / Terra Kulture, official current poster.",
      creditUrl: "https://tickets.terrakulture.com/tickets/events/itoro-the-musical",
    },
  })),

];

function keyPoster(key: HomeFeatureKey): HomePoster | undefined {
  const shot = landmarks.find((item) => item.src === key.poster);
  return shot ? posterFrom(shot) : undefined;
}

function cardFromKey(event: CircuitEvent, key: HomeFeatureKey): RailCard {
  const view = presentEvent(event);
  return {
    id: key.id,
    artist: key.artist,
    title: key.title,
    date: key.date,
    region: view.region,
    href: view.href,
    tripId: eventTripId(event),
    poster: keyPoster(key),
  };
}

function cardFromEvent(event: CircuitEvent, spec?: AddedSpec): RailCard {
  const view = presentEvent(event);
  const poster = spec?.poster ?? posterForEvent(event) ?? undefined;
  return {
    id: spec?.id ?? view.slug,
    artist: spec?.artist ?? view.name,
    title: spec?.title ?? (view.venue || view.region),
    date: event.when,
    region: view.region,
    href: view.href,
    tripId: eventTripId(event),
    poster,
  };
}

function findKeyEvent(listed: readonly CircuitEvent[], key: HomeFeatureKey) {
  return listed.find(
    (row) => row.sourceId === key.sourceId && (key.when === undefined || row.when === key.when),
  );
}

/**
 * The same featured cards as before, plus imaged upcoming extras, ordered by
 * start date. A range such as 16–31 December sorts on 16 December. Same-day
 * cards keep their previous relative order. Expired nights drop out.
 */
export function featuredRailFrom(listed: readonly CircuitEvent[], now = new Date()) {
  const upcoming = upcomingEventsFrom(now, listed);
  const top: RailCard[] = [];
  const seenIds = new Set<string>();

  for (const key of homeFeatureKeys) {
    const event = findKeyEvent(upcoming, key);
    if (!event || isFeaturedNightExpired(event, key.date, now)) continue;
    const card = cardFromKey(event, key);
    if (seenIds.has(card.id)) continue;
    seenIds.add(card.id);
    top.push(card);
  }

  const lojay = upcoming.find((event) => event.slug === "lojay-the-odyssey-lagos-2026" && event.poster);
  if (lojay && !seenIds.has("lojay-the-odyssey-lagos-2026")) {
    const view = presentEvent(lojay);
    top.push({
      id: "lojay-the-odyssey-lagos-2026",
      artist: "Lojay",
      title: "The Odyssey, Terra Kulture",
      date: lojay.when,
      region: view.region,
      href: view.href,
      tripId: eventTripId(lojay),
      poster: { ...lojay.poster!, name: "Lojay: The Odyssey", city: view.region },
    });
    seenIds.add("lojay-the-odyssey-lagos-2026");
  }

  // Editor-selected Flytime headline nights within the existing festival row.
  // Source-attributed Flytime promotional artwork, matched to each headline date.
  const flytime = upcoming.find((event) =>
    event.sourceId === "flytime-fest-home" && event.when === "22-24 December");
  if (flytime) {
    const nights = [
      { id: "flytime-asa-babyface-2026", date: "23 December", artist: "Aṣa & Babyface", poster: "/events/flytime-asa-babyface-official-2026.svg", credit: "Flytime Promotions, via Nollywood Reporter.", creditUrl: "https://thenollywoodreporter.com/news/asa-returns-to-lagos-flytime-fest-2026/" },
      { id: "flytime-wizkid-ayra-starr-2026", date: "24 December", artist: "Wizkid & Ayra Starr", poster: "/events/flytime-wizkid-ayra-starr-official-2026.svg", credit: "Flytime Promotions, via HypeTribe.", creditUrl: "https://hypetribeng.com/wizkid-ayra-starr-flytime-fest-2026/" },
    ] as const;
    for (const night of nights) {
      if (isFeaturedNightExpired(flytime, night.date, now) || seenIds.has(night.id)) continue;
      top.push({
        ...cardFromEvent(flytime),
        id: night.id,
        artist: night.artist,
        title: "Flytime Fest, Eko Convention Centre",
        date: night.date,
        poster: {
          src: night.poster,
          alt: `${night.artist} at Flytime Fest, ${night.date} 2026, Eko Convention Centre, Lagos. Flytime Fest promotional poster.`,
          name: night.artist,
          city: "Lagos",
          credit: night.credit,
          creditUrl: night.creditUrl,
        },
      });
      seenIds.add(night.id);
    }
  }

  const usedHrefs = new Set(top.map((card) => card.href));
  for (const spec of addedWithImages) {
    const event = upcoming.find((row) => row.sourceId === spec.sourceId && row.when === spec.when);
    if (!event || !spec.poster) continue;
    const card = cardFromEvent(event, spec);
    if (usedHrefs.has(card.href)) continue;
    // Multiple run blocks share one card ID: reserve their links without repeating the card.
    if (seenIds.has(card.id)) { usedHrefs.add(card.href); continue; }
    usedHrefs.add(card.href);
    seenIds.add(card.id);
    top.push(card);
  }

  const reserved = selectAutoFeatured(upcoming, [...usedHrefs], now).map((card) => card.href);
  for (const href of reserved) usedHrefs.add(href);

  const more = upcoming.flatMap((event) => {
    const view = presentEvent(event);
    if (usedHrefs.has(view.href)) return [];
    const poster = posterForEvent(event);
    if (!poster) return [];
    usedHrefs.add(view.href);
    return [cardFromEvent(event)];
  });

  const ordered = [...top, ...more]
    .map((card, index) => ({ card, index, start: eventDateSpan(card.date)?.start ?? "9999" }))
    .sort((a, b) => a.start.localeCompare(b.start) || a.index - b.index)
    .map((row) => row.card);

  return { top: ordered, more: [] };
}

export function railIsDateOrdered(cards: readonly RailCard[]) {
  const starts = cards.map((card) => eventDateSpan(card.date)?.start ?? "9999");
  return starts.every((day, index) => index === 0 || starts[index - 1] <= day);
}
