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

/** Fixed brand tails, tried in order until the title lands in range. */
const titleTails = [
  " | Dirty December",
  " · Detty December 2026",
  " | Detty December Guide",
  " · dirtydecember.info",
  " | Dirty December Guide 2026",
  " | Detty December 2026 Guide",
];

const descFillers = [
  "Dates, venues and official links on Dirty December.",
  "Sourced listings for Detty December 2026.",
  "Part of the Detty December 2026 guide.",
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
    // Two tails as a last resort for very short names.
    return cutAtWord(base + tails[0] + " · dirtydecember.info", TITLE_MAX);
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
    title: "Dirty December 2026 | Detty December Lagos, Accra, Abidjan",
    description:
      "Detty December and Dirty December 2026–27 in Lagos, Accra, Abidjan and Ghana: confirmed events, tickets, city guides, plus eSIM and travel-money notes.",
  },
  "/events": {
    title: "Detty December Events 2026–27: Lagos, Accra, Abidjan",
    description:
      "Find Detty December 2026–27 events in Lagos, Accra, Abidjan and Ghana by date. Check venues and follow official ticket or organiser links first.",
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
    title: "Lagos, Accra, Abidjan City Guides for December 2026",
    description:
      "City guides for Lagos, Accra, Abuja, Abidjan and Calabar: Detty December 2026 events, where to stay, restaurants, beaches and places worth knowing.",
  },
  "/places": {
    title: "Hotels, Restaurants & Clubs in Lagos, Accra & West Africa",
    description:
      "Browse hotels, restaurants, clubs, beaches and landmarks in Lagos, Accra, Abuja, Abidjan and other West African cities, filtered by country and category.",
  },
  "/map": {
    title: "Detty December Map: Lagos, Abuja, Accra & Abidjan Venues",
    description:
      "Interactive Detty December 2026 map of hotels, venues and party spots in Lagos, Abuja, Accra and Abidjan, with event dates colour-coded by day.",
  },
  "/flights": {
    title: "Flights to Lagos, Accra & Abuja for Detty December 2026",
    description:
      "Search flights to Lagos, Accra, Abuja and Calabar for Detty December 2026, with airport notes and ride-app links for getting around once you land.",
  },
  "/explore": {
    title: "Explore Lagos, Accra & Calabar: Hotels, Food, Clubs & More",
    description:
      "Search hotels, restaurants, short stays, clubs, shopping and landmarks around Lagos, Accra and Calabar on the map, with third-party venue data.",
  },
  "/guides": {
    title: "Detty December 2026 Guides: Lagos, Accra, Abidjan, Visas",
    description:
      "Season guides for Detty December 2026–27: Lagos, Accra, Abidjan, Africa December travel, eSIM and travel-money notes, plus visa pages for US, UK and Canada.",
  },
  "/guide": {
    title: "Detty December Tourist Guide: Visa, Arrival & Getting Around",
    description:
      "A Detty December tourist guide for Lagos, Accra and Calabar: visa and entry notes, arriving, where to stay, getting around and what is on in December.",
  },
  "/news": {
    title: "Detty December News: Lagos, Accra & West Africa Updates",
    description:
      "Detty December and West Africa headlines from public news feeds, with the latest on concerts, festivals, travel and entertainment for the 2026 season.",
  },
  "/faq": {
    title: "Detty December FAQ: Visas, eSIM, Money, Tickets 2026",
    description:
      "Plain answers for Detty December and Dirty December: Lagos, Accra, Abidjan events, visas, flights, eSIM data, travel money, tickets and bookings.",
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
    title: "Get Your Event Featured for Detty December 2026 | Advertise",
    description:
      "Feature your event, venue or business for Detty December 2026 with labelled featured slots, sponsored stories and tracked ticket links. Ask for a quote.",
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
    title: "Abidjan 2026: Concerts, Dirty December & City Guide",
    description:
      "Abidjan, Côte d’Ivoire for December 2026–27: confirmed concerts, hotels, Banco park and Grand-Bassam notes, plus French and English city guides.",
  },
  "/countries/cote-d-ivoire": {
    title: "Côte d’Ivoire 2026: Abidjan Concerts & December Guide",
    description:
      "Côte d’Ivoire travel guide for Detty December 2026–27: Abidjan concerts, hotels and places on file, with French and English city guides for visitors.",
  },
  "/guides/abidjan-banco-grand-bassam": {
    title: "Abidjan Guide: Banco National Park and Grand-Bassam",
    description:
      "Plan two outings from Abidjan: a forest visit at Banco National Park and a heritage visit in historic Grand-Bassam, with official visitor sources.",
  },
  "/guides/abidjan-banco-grand-bassam-fr": {
    title: "Abidjan : parc du Banco et Grand-Bassam | guide 2026",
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
    title: "Meilleure eSIM Nigeria, Ghana et Afrique décembre 2026",
    description:
      "Meilleure eSIM pour le Nigeria, le Ghana et l’Afrique en décembre : préparez vos données avant Lagos, Accra ou Abidjan, puis ouvrez le lien Saily.",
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
    title: "Ikoyi Lagos Guide: Hotels, Restaurants and Stays 2026",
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
    title: "Accra 2026 | Detty December Stays, Food and Events",
    description:
      "Accra, Ghana for Detty December 2026–27: hotels, restaurants, nightlife and confirmed events, plus the December city guide and labelled stay searches.",
  },
  "/abuja": {
    title: "Abuja City Hub: Stays, Food, Nightlife and Events 2026",
    description:
      "Abuja, Nigeria: hotels, restaurants, nightlife and confirmed events around the capital, with listed venues, stay searches and practical city notes.",
  },
  "/feedback": {
    title: "Send Feedback or Report a Correction | Dirty December",
    description:
      "Tell Dirty December about a wrong date, venue or link, or send feedback on the Detty December 2026 guide. We check every report against its source.",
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
