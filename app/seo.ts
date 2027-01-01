/**
 * Search snippet helpers. Every page title is fitted to 50–60 characters and
 * every meta description to 140–160, so Google shows the whole snippet.
 * Fitting only trims or pads with fixed site wording; it never adds facts.
 */

import { eventDateSpan } from "./event-dates";

export const TITLE_MIN = 50;
export const TITLE_MAX = 60;
export const DESC_MIN = 140;
export const DESC_MAX = 160;

/** Evergreen brand tails. A dated event or archive supplies its own year. */
const titleTails = [
  " | Dirty December",
  " · West Africa Guide",
  " | Detty December Guide",
  " · dirtydecember.info",
  " | Dirty December Travel Guide",
  " | West Africa Travel Guide",
];

const descFillers = [
  "Check the official source for current visitor information.",
  "Explore nearby places and travel guides on Dirty December.",
  "Outbound links only.",
];

function clean(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function cutAtWord(value: string, max: number) {
  if (value.length <= max) return value;
  const slice = value.slice(0, max + 1);
  const space = slice.lastIndexOf(" ");
  const cut = space > max * 0.6 ? slice.slice(0, space) : slice.slice(0, max);
  return cut.replace(/[\s,;:·|—–-]+$/, "");
}

export function fitTitle(input: string, tails: string[] = titleTails) {
  const base = clean(input);
  const inRange = (value: string) =>
    value.length >= TITLE_MIN && value.length <= TITLE_MAX;
  if (inRange(base)) return base;
  if (base.length < TITLE_MIN) {
    for (const tail of tails) {
      if (inRange(base + tail)) return base + tail;
    }
    // Never truncate the brand into an incomplete word merely to pad a title.
    // A complete, shorter title is preferable when no complete tail fits.
    const complete = tails.map(tail => base + tail).find(title => title.length <= TITLE_MAX);
    return complete ?? base;
  }
  // Too long: drop to the longest prefix that still ends cleanly.
  return cutAtWord(base, TITLE_MAX);
}

export function fitDescription(input: string, fillers: string[] = descFillers) {
  let text = clean(input);
  if (text.length > DESC_MAX) {
    const window = text.slice(0, DESC_MAX);
    const sentence = Math.max(window.lastIndexOf(". "), window.lastIndexOf("? "));
    if (sentence >= DESC_MIN - 20) {
      text = window.slice(0, sentence + 1);
    } else {
      text = cutAtWord(text, DESC_MAX - 1).replace(/[.,;:]+$/, "") + "…";
    }
  }
  for (const filler of fillers) {
    if (text.length >= DESC_MIN) break;
    if (text.includes(filler)) continue;
    const next = `${text} ${filler}`;
    if (next.length <= DESC_MAX) text = next;
  }
  return text;
}

/**
 * Hand-written snippets for fixed pages, keyed by path. Keyword-led, with the
 * disclaimers kept in the page body and the footer instead of the snippet.
 */
export const staticSeo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Dirty December | Detty December & West Africa Travel Guide",
    description:
      "Explore Lagos, Accra, Abuja, Abidjan and West Africa all year. Discover hotels, restaurants, beaches, events, Detty December guides and trip planning.",
  },
  "/events": {
    title: "West Africa Events | Detty December Concerts & Festivals",
    description:
      "Discover upcoming concerts, festivals, cultural events and parties in Lagos, Accra, Abuja, Abidjan and West Africa. Check dates and official ticket links.",
  },
  "/detty-december": {
    title: "Detty December 2026–27: Lagos, Accra & Abidjan Events",
    description:
      "Detty December 2026–27 dates and confirmed events in Nigeria, Ghana and Côte d’Ivoire, with Lagos, Accra and Abidjan guides, tickets and trip tools.",
  },
  "/west-africa": {
    title: "West Africa Travel Guides: Year-Round, in English & French",
    description:
      "Explore West Africa year-round: city guides in English and French, heritage routes, hotels, restaurants, nightlife and Detty December events.",
  },
  "/cities": {
    title: "Lagos, Accra & Abidjan City Guides | West Africa Travel",
    description:
      "Explore Lagos, Accra, Abuja, Abidjan and Calabar all year: city guides, where to stay, restaurants, beaches, cultural experiences and upcoming events.",
  },
  "/places": {
    title: "Hotels, Restaurants & Clubs in Lagos, Accra & West Africa",
    description:
      "Browse hotels, restaurants, clubs, beaches and landmarks in Lagos, Accra, Abuja, Abidjan and other West African cities, filtered by country and category.",
  },
  "/map": {
    title: "West Africa Travel Map: Lagos, Abuja, Accra & Abidjan",
    description:
      "Explore hotels, landmarks, event venues and places in Lagos, Abuja, Accra and Abidjan on the interactive map. Browse the directory and upcoming events.",
  },
  "/flights": {
    title: "Flights to Lagos, Accra & Abuja | West Africa Travel Guide",
    description:
      "Search flights to Lagos, Accra, Abuja and Calabar, with practical airport notes and ride-app links to help you get around after arriving in West Africa.",
  },
  "/explore": {
    title: "Explore Lagos, Accra & Calabar: Hotels, Food, Clubs & More",
    description:
      "Search hotels, restaurants, short stays, clubs, shopping and landmarks around Lagos, Accra and Calabar on the map, with third-party venue data.",
  },
  "/guides": {
    title: "West Africa Travel Guides | Lagos, Accra & Detty December",
    description:
      "Explore year-round city and travel guides for Lagos, Accra and Abidjan, plus Detty December events, visas, eSIMs, travel money and practical trip tips.",
  },
  "/guide": {
    title: "West Africa Tourist Guide: Visa, Arrival & Getting Around",
    description:
      "Plan your visit to Lagos, Accra and Calabar with practical visa, airport, transport and accommodation information, plus local guides and upcoming events.",
  },
  "/news": {
    title: "West Africa Travel & Events News | Dirty December Updates",
    description:
      "Read the latest travel, tourism, entertainment and event updates from Lagos, Accra and across West Africa, with links to the original public news sources.",
  },
  "/faq": {
    title: "Dirty December Travel FAQ: Visas, eSIMs, Money & Tickets",
    description:
      "Answers to common travel questions about Lagos, Accra and Abidjan, including visas, flights, eSIM data, travel money, events, ticket links and bookings.",
  },
  "/about": {
    title: "About Dirty December: An Independent Detty December Guide",
    description:
      "Dirty December is an independent Detty December and West Africa guide by Oxbreed Management. See what we list, how we source it and how bookings work.",
  },
  "/visa": {
    title: "Nigeria & Ghana Visa Guide for Detty December Travellers",
    description:
      "Visa and entry notes for Detty December trips to Lagos, Calabar and Accra, linking the Nigeria and Ghana immigration pages, with US, UK and Canada pages.",
  },
  "/search": {
    title: "Search Detty December Events, Places & Season Guides",
    description:
      "Search confirmed Detty December 2026 events, hotels, restaurants, clubs and season guides across Lagos, Accra, Abuja, Abidjan and Calabar in one place.",
  },
  "/list": {
    title: "List Your Event or Venue on Dirty December | Detty December",
    description:
      "Submit your Detty December event, venue or business to Dirty December for a free check, or ask about a clearly labelled paid placement for the season.",
  },
  "/get-featured": {
    title: "Get Your Event or Venue Featured on Dirty December",
    description:
      "Learn about clearly labelled featured placements for events, venues and businesses on Dirty December, tracked ticket links and how to enquire about a quote.",
  },
  "/privacy": {
    title: "Privacy Policy: How Dirty December Handles Your Data",
    description:
      "How Dirty December handles your data: what we collect, how cookies and analytics consent work, and how to contact us about your information.",
  },
  "/terms": {
    title: "Terms of Use for Dirty December, the Detty December Guide",
    description:
      "The terms of use for Dirty December, an independent Detty December guide: what the site does, outbound bookings, submissions, ratings and its limits.",
  },
  "/eula": {
    title: "End User Licence Agreement | Dirty December Detty Guide",
    description:
      "Read the end user licence agreement for Dirty December, the independent Detty December guide, including the terms that apply when you use the site.",
  },
  "/cookies": {
    title: "Cookie Policy: Cookies on Dirty December | Detty December",
    description:
      "How Dirty December uses cookies and similar storage, which are optional, how analytics consent works and how to change your choice at any time.",
  },
  "/disclosure": {
    title: "Affiliate Disclosure: How Dirty December Earns | Detty Guide",
    description:
      "How Dirty December earns from some outbound links and how partner links are labelled, so you can see what is a partner link before you click.",
  },
  "/detty-december/calendar": {
    title: "Detty December 2026 Calendar: Every Event by Date & City",
    description:
      "Browse Detty December 2026 events by date and city, including Christmas and New Year, with venues, organiser sources and ticket links where available.",
  },
  "/guides/things-to-do-in-lagos-in-december-2026": {
    title: "Things to Do in Lagos in December 2026: Events, Food & Stays",
    description:
      "Things to do in Lagos in December 2026: concerts and festivals by date, restaurants, clubs, beaches, landmarks and hotels, each linked to its organiser page.",
  },
  "/guides/detty-december-ticket-safety-2026": {
    title: "Detty December 2026 Ticket Safety: Find the Real Ticket Page",
    description:
      "How to find the real ticket page for Detty December 2026 events: five checks before you pay, plus the organiser or ticket link on file for each event.",
  },
  "/guides/accra-ghana-2026": {
    title: "Accra December 2026: Events, Concerts & Things to Do Guide",
    description:
      "Accra and Ghana in December 2026: events by date including the AfroFuture residency at Future Club, flights in, where to stay and the official season dates.",
  },
  "/cities/abidjan": {
    title: "Abidjan Travel Guide: Places, Hotels, Food & Events",
    description:
      "Explore Abidjan, Côte d’Ivoire all year: hotels, listed venues, Banco National Park, Grand-Bassam, upcoming events and bilingual city and heritage guides.",
  },
  "/countries/cote-d-ivoire": {
    title: "Côte d’Ivoire Travel Guide: Abidjan, Places & Events",
    description:
      "Plan a trip to Côte d’Ivoire with Abidjan city guides, hotels, places to visit, heritage experiences and events on file, in English and French where available.",
  },
  "/guides/abidjan-banco-grand-bassam": {
    title: "Abidjan Guide: Banco National Park and Grand-Bassam",
    description:
      "Plan two outings from Abidjan: a forest visit at Banco National Park and a heritage visit in historic Grand-Bassam, with official visitor sources.",
  },
  "/guides/abidjan-banco-grand-bassam-fr": {
    title: "Abidjan : guide du parc du Banco et de Grand-Bassam",
    description:
      "Deux sorties au départ d’Abidjan : une visite en forêt au parc national du Banco et une découverte du patrimoine de Grand-Bassam, sources officielles.",
  },
  "/guides/abidjan-december-2026": {
    title: "Abidjan December 2026: Concerts, Tickets & City Guide",
    description:
      "Abidjan December 2026–27 guide: confirmed concerts on file, listed hotels and places, airport notes, plus eSIM and travel-money links for visitors.",
  },
  "/guides/abidjan-decembre-2026": {
    title: "Abidjan décembre 2026 : concerts, billets et guide",
    description:
      "Guide Abidjan décembre 2026 : concerts confirmés, lieux déjà répertoriés, aéroport, eSIM et argent de voyage. Liens officiels, sans réservation ici.",
  },
  "/guides/africa-december-travel-2026": {
    title: "Africa December Travel 2026: Lagos, Accra, Abidjan",
    description:
      "Pan-African December travel for 2026–27: Lagos, Accra and Abidjan listings on file, plus planning notes for Nairobi, Cape Town and Kigali trips.",
  },
  "/guides/voyage-afrique-decembre-2026": {
    title: "Voyage Afrique décembre 2026 : Lagos, Accra, Abidjan",
    description:
      "Voyage en Afrique en décembre 2026–27 : Lagos, Accra et Abidjan déjà répertoriés, plus des notes pour Nairobi, Le Cap et Kigali, sans fiches inventées.",
  },
  "/guides/best-esim-nigeria-ghana-africa-december": {
    title: "Best eSIM for Nigeria, Ghana & Africa December Travel",
    description:
      "Best eSIM for Nigeria, Ghana and Africa December travel: set up data before you land in Lagos, Accra or Abidjan, then open the labelled Saily link.",
  },
  "/guides/meilleure-esim-nigeria-ghana-afrique": {
    title: "Meilleure eSIM Nigeria, Ghana et Afrique | Guide voyage",
    description:
      "Meilleure eSIM pour le Nigeria, le Ghana et l’Afrique : préparez vos données avant Lagos, Accra ou Abidjan, et vérifiez les forfaits sur le site de Saily.",
  },
  "/guides/spend-gbp-usd-eur-lagos-accra": {
    title: "Spend GBP, USD or EUR in Lagos & Accra: Travel Money",
    description:
      "How to spend GBP, USD and EUR in Lagos and Accra: hold USD, GBP and EUR, send money to NGN, and spend abroad where Wise cards are available.",
  },
  "/guides/depenser-gbp-usd-eur-lagos-accra": {
    title: "Dépenser GBP, USD ou EUR à Lagos et Accra | guides",
    description:
      "Comment dépenser GBP, USD et EUR à Lagos et Accra : détenez USD, GBP et EUR, envoyez de l’argent vers le NGN, carte Wise selon disponibilité.",
  },
  "/events/flytime-fest-2026": {
    title: "Flytime Fest 2026 Lagos Lineup: Latto, Sexyy Red & More",
    description:
      "Flytime Fest 2026 in Lagos at the Eko Convention Centre, 22 to 24 December: the lineup named so far, House of R&B and Circle, with a dated changelog.",
  },
  "/guides/best-december-parties-lagos-2026": {
    title: "Best December Parties in Lagos 2026: Dates & Vibes",
    description:
      "A date-by-date roundup of the best December parties in Lagos 2026, from festival nights to Christmas parties, using only events already listed on this site.",
  },
  "/guides/lagos-club-nightlife-guide-2026": {
    title: "Lagos Club and Nightlife Guide 2026: VI, Lekki, Ikoyi",
    description:
      "A Lagos club and nightlife guide for December 2026, covering Victoria Island, Lekki and Ikoyi with venues already on file and tips for planning a night out.",
  },
  "/guides/detty-december-2026-concerts-lagos-accra": {
    title: "Detty December 2026 Concerts: Lagos and Accra Shows",
    description:
      "Every major Detty December 2026 concert on file in Lagos and Accra, from Wizkid, Davido and ICONIQ Fest to Black Sherif, Stonebwoy and the AfroFuture residency.",
  },
  "/guides/detty-december-first-timer-guide-2026": {
    title: "Detty December 2026 First-Timer's Guide: Lagos Tips",
    description:
      "A first-timer's Detty December 2026 guide for Lagos: transport, budgeting, what to wear, tickets and safety, with links to official pages and listings on file.",
  },
  "/lagos": {
    title: "Things to Do in Lagos: Food, Beaches, Activities & More",
    description:
      "Explore Lagos year-round: beaches, family outings, padel, water activities, restaurants, date ideas and a practical trip budget calculator for visitors.",
  },
  "/lagos/affordable-restaurants-jollof": {
    title: "Best Affordable Restaurants and Jollof Spots in Lagos",
    description:
      "Affordable restaurants and jollof spots in Lagos by neighbourhood: VI, Lekki, Ikeja, Yaba and Surulere, with naira price bands and listed venues.",
  },
  "/lagos/beach-resorts-weekend-getaways": {
    title: "Lagos Beach Resorts and Weekend Getaways: Day Passes",
    description:
      "Lagos beach resorts and weekend getaways with day-pass price bands, listed Ilashe and Lekki stays, and labelled hotel searches on partner sites.",
  },
  "/lagos/birthday-date-night-hangouts": {
    title: "Lagos Birthday, Date Night and Group Hangout Guide",
    description:
      "Plan a Lagos birthday, date night or group hangout with listed restaurants, clubs, cinemas and beaches, plus naira planning bands for two or a group.",
  },
  "/lagos/weekend-budget-calculator": {
    title: "Lagos Weekend and Detty December Budget Calculator",
    description:
      "Estimate a Lagos weekend or Detty December trip in naira, pounds and dollars. Pick days, Mainland or Island, vibe and activities, then share the total.",
  },
  "/lagos/victoria-island": {
    title: "Victoria Island Lagos: Stays, Food and Nightlife Guide",
    description:
      "Victoria Island, Lagos: hotels, restaurants and nightlife by the lagoon, plus listed venues, stay searches and year-round guides for visitors.",
  },
  "/lagos/ikoyi": {
    title: "Ikoyi Lagos: Hotels, Restaurants and Neighbourhood Guide",
    description:
      "Ikoyi, Lagos: quieter island stays, lagoon restaurants and short hops to Victoria Island, with listed hotels, guides and a neighbourhood hotel search.",
  },
  "/lagos/lekki": {
    title: "Lekki Lagos Guide: Beaches, Food and Weekend Stays",
    description:
      "Lekki, Lagos: Phase 1 restaurants, beaches and weekend stays along the Lekki–Epe axis, with listed venues, guides and a neighbourhood hotel search.",
  },
  "/lagos/mainland": {
    title: "Lagos Mainland Guide: Ikeja, Yaba and Surulere Stays",
    description:
      "Lagos Mainland: Ikeja, Yaba and Surulere for airport-side stays, casual food and listed venues, with year-round guides and a Lagos hotel search.",
  },
  "/accra": {
    title: "Accra Travel Guide: Hotels, Restaurants, Nightlife & Events",
    description:
      "Explore Accra, Ghana year-round: hotels, restaurants, nightlife, listed places and upcoming events, plus practical city guides and labelled stay searches.",
  },
  "/abuja": {
    title: "Abuja Travel Guide: Stays, Food, Nightlife and Events",
    description:
      "Explore Abuja, Nigeria year-round: hotels, restaurants, nightlife and upcoming events around the capital, with source links, stay searches and city notes.",
  },
  "/feedback": {
    title: "Send Feedback or Report a Correction | Dirty December",
    description:
      "Tell Dirty December about an incorrect event date, venue, business listing or broken link, or share feedback about the directory and travel guides.",
  },
  "/sign-in": {
    title: "Sign In to Save Trips and Ratings | Dirty December Guide",
    description:
      "Sign in to Dirty December to save your Detty December trip, keep a list of events and places, and add ratings. Sign-in is optional for browsing.",
  },
};

/** First base title that already fits; otherwise the first base fitted with a tail. */
export function fitTitleFrom(bases: string[]) {
  const ok = (value: string) =>
    value.length >= TITLE_MIN && value.length <= TITLE_MAX;
  for (const base of bases) {
    const text = clean(base);
    if (ok(text)) return text;
  }
  for (const base of bases) {
    const text = clean(base);
    if (text.length < TITLE_MIN) {
      for (const tail of titleTails) {
        if (ok(text + tail)) return text + tail;
      }
    }
  }
  return fitTitle(bases[0]);
}

const monthShort = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function dayMonth(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return { day: d, month: monthShort[m - 1] };
}

/** "21 Dec 2026", "17–19 Dec 2026" or "1 Dec 2026–3 Jan 2027" from a sourced `when`. */
export function eventDateShort(when: string) {
  const span = eventDateSpan(when);
  if (!span) return when;
  const a = dayMonth(span.start);
  const b = dayMonth(span.end);
  const ya = span.start.slice(0, 4);
  const yb = span.end.slice(0, 4);
  if (span.start === span.end) return `${a.day} ${a.month} ${ya}`;
  if (ya !== yb) return `${a.day} ${a.month} ${ya}–${b.day} ${b.month} ${yb}`;
  if (a.month === b.month) return `${a.day}–${b.day} ${a.month} ${ya}`;
  return `${a.day} ${a.month}–${b.day} ${b.month} ${ya}`;
}

const singular: Record<string, string> = {
  Hotels: "Hotel",
  Restaurants: "Restaurant",
  Clubs: "Club",
  Bars: "Bar",
  Beaches: "Beach",
  Cinemas: "Cinema",
  Landmarks: "Landmark",
  "Beach resorts": "Beach resort",
  "Short-stay": "Short stay",
  "Practical stops": "Place to know",
  "Event centres": "Event centre",
};

export function categorySingular(category: string) {
  return singular[category] ?? category;
}
