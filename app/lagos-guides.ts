/**
 * Year-round Lagos discovery guides. Venue names come from places already on
 * file, or from a named public page cited on the guide. Price bands are
 * planning ranges checked in December 2026 — not live quotes.
 */

export const lagosHubPath = "/lagos";
export const lagosRestaurantsPath = "/lagos/affordable-restaurants-jollof";
export const lagosResortsPath = "/lagos/beach-resorts-weekend-getaways";
export const lagosHangoutsPath = "/lagos/birthday-date-night-hangouts";
export const lagosCalculatorPath = "/lagos/weekend-budget-calculator";

export const PRICE_BANDS_CHECKED = "27 December 2026";

export const lagosHubPages = [
  {
    path: lagosHubPath,
    kicker: "Hub",
    title: "Lagos year-round hub",
  },
  {
    path: lagosRestaurantsPath,
    kicker: "Food",
    title: "Affordable restaurants and jollof spots",
  },
  {
    path: lagosResortsPath,
    kicker: "Beaches",
    title: "Beach resorts and weekend getaways",
  },
  {
    path: lagosHangoutsPath,
    kicker: "Nights out",
    title: "Birthday, date night and group hangouts",
  },
  {
    path: lagosCalculatorPath,
    kicker: "Budget",
    title: "Weekend and Detty December budget calculator",
  },
] as const;

export const lagosGuideIndex = [
  {
    path: lagosRestaurantsPath,
    kicker: "Food",
    title: "Affordable restaurants and jollof spots",
    blurb:
      "Neighbourhood price bands for VI, Lekki, Ikeja, Yaba and Surulere, plus Nigerian restaurants already listed on this directory.",
  },
  {
    path: lagosResortsPath,
    kicker: "Beaches",
    title: "Beach resorts and weekend getaways",
    blurb:
      "Day-pass bands for public beaches and listed resorts, with hotel searches on partner booking sites.",
  },
  {
    path: lagosHangoutsPath,
    kicker: "Nights out",
    title: "Birthday, date night and group hangouts",
    blurb:
      "How to plan a Lagos birthday, a quieter date, or a group day from listed restaurants, clubs, cinemas and beaches.",
  },
  {
    path: lagosCalculatorPath,
    kicker: "Budget",
    title: "Weekend and Detty December budget calculator",
    blurb:
      "Pick trip length, area, vibe and activities. Get an itemised naira, pound and dollar planning estimate you can share.",
  },
] as const;

export type LagosAreaId = "vi" | "lekki" | "ikeja" | "yaba" | "surulere";

export const lagosFoodAreas: {
  id: LagosAreaId;
  name: string;
  side: "Island" | "Mainland";
  jollofBand: string;
  sitDownBand: string;
  note: string;
}[] = [
  {
    id: "vi",
    name: "Victoria Island",
    side: "Island",
    jollofBand: "₦3,500–₦8,000",
    sitDownBand: "₦12,000–₦35,000",
    note: "Office lunch and sit-down Nigerian rooms sit close together. A casual jollof plate is usually dearer than on the Mainland.",
  },
  {
    id: "lekki",
    name: "Lekki",
    side: "Island",
    jollofBand: "₦3,000–₦7,500",
    sitDownBand: "₦10,000–₦30,000",
    note: "Phase 1 and the Lekki–Epe axis mix fast-casual rice spots with hotel dining. Plan the drive: Lekki traffic can cost more time than the meal.",
  },
  {
    id: "ikeja",
    name: "Ikeja",
    side: "Mainland",
    jollofBand: "₦2,000–₦5,500",
    sitDownBand: "₦8,000–₦22,000",
    note: "GRA and the malls cover airport-side stays. A Mainland plate is often the cheaper jollof, with hotel restaurants at the top of the band.",
  },
  {
    id: "yaba",
    name: "Yaba",
    side: "Mainland",
    jollofBand: "₦1,500–₦4,500",
    sitDownBand: "₦6,000–₦15,000",
    note: "Campus and tech-corridor canteens keep a filling plate in the lower bands. Confirm the day’s menu; popular spots sell out by mid-afternoon.",
  },
  {
    id: "surulere",
    name: "Surulere",
    side: "Mainland",
    jollofBand: "₦1,500–₦4,500",
    sitDownBand: "₦6,000–₦16,000",
    note: "Buka and casual rice rooms are the everyday option. Ask for the plate price with protein before you sit down.",
  },
];

export type ListedFoodSpot = {
  name: string;
  areas: LagosAreaId[];
  kind: "jollof" | "nigerian" | "casual";
  note: string;
};

/** Directory restaurants we can place from a pin, an area line, or the venue’s own page. */
export const listedLagosFoodSpots: ListedFoodSpot[] = [
  {
    name: "Yellow Chilli",
    areas: ["vi", "ikeja"],
    kind: "jollof",
    note: "Nigerian restaurant. The venue site lists Victoria Island (Oju-Olobun Close) and Ikeja GRA (Joel Ogunnaike Street).",
  },
  {
    name: "Terra Kulture",
    areas: ["vi"],
    kind: "nigerian",
    note: "Nigerian restaurant on Victoria Island, already pinned on this directory.",
  },
  {
    name: "NOK by Alara",
    areas: ["vi"],
    kind: "nigerian",
    note: "Contemporary African dining on Victoria Island, already pinned on this directory.",
  },
  {
    name: "Spice Route",
    areas: ["vi"],
    kind: "casual",
    note: "Listed restaurant on Victoria Island. Useful when the group wants a sit-down meal after a jollof lunch.",
  },
  {
    name: "Kiki Lagos",
    areas: ["vi"],
    kind: "casual",
    note: "Listed Lagos restaurant. Confirm the current room and menu on the venue page.",
  },
  {
    name: "RSVP Lagos",
    areas: ["vi"],
    kind: "casual",
    note: "Listed Lagos restaurant. Treat it as a sit-down option, not a buka plate.",
  },
];

export const restaurantFaqs = [
  {
    question: "Where can I eat affordable jollof in Lagos?",
    answer:
      "Start with the neighbourhood. Mainland areas such as Yaba, Surulere and Ikeja usually keep a casual jollof plate in a lower naira band than Victoria Island or Lekki. Yellow Chilli is a listed Nigerian restaurant with rooms in Victoria Island and Ikeja GRA. Confirm the day’s menu and price on the venue page before you go.",
  },
  {
    question: "How much should I budget for a casual Lagos meal in 2026?",
    answer:
      "Planning bands checked on 27 December 2026 put a Mainland casual jollof plate around ₦1,500–₦5,500 and an Island casual plate around ₦3,000–₦8,000. A sit-down meal is higher. These are planning ranges, not a live menu.",
  },
  {
    question: "Are the restaurants on this page paid rankings?",
    answer:
      "No. Named restaurants are places already listed on dirtydecember.info, placed by neighbourhood only when a pin, an area line, or the venue’s own page supports it. A labelled featured slot, if one is sold, is marked as a paid placement.",
  },
  {
    question: "Can a restaurant ask to be featured?",
    answer:
      "Yes. Use Get featured or write to partners@dirtydecember.info. Monthly featured slots for restaurants are labelled, quoted by email, and never change a sourced listing’s facts.",
  },
];

export const resortFaqs = [
  {
    question: "How much is a Lagos beach day pass?",
    answer:
      "Public city beaches such as Elegushi and Tarkwa Bay have been reported around ₦1,000–₦3,000 at the gate. La Campagne Tropicana’s own daycation page lists ₦15,000 per adult. Private Ilashe houses are usually priced per group, plus a boat. Confirm the current rate with the beach or resort.",
  },
  {
    question: "Which Lagos beach resorts are listed on this site?",
    answer:
      "La Cream Beach Resort, La Manga Luxury Beach Villas, Sencillo Beach House and Lekki Leisure Lake are listed as beach resorts. La Campagne Tropicana Beach Resort is listed under hotels. Each name opens the organiser page already on file.",
  },
  {
    question: "Is Landmark Beach still open?",
    answer:
      "No. Landmark Africa’s FAQ, already cited on this directory, states the beach is no longer operational after the 2024 coastal-highway works. Landmark Hotel and the Event Centre remain listed separately.",
  },
  {
    question: "Do hotel links on this page earn a commission?",
    answer:
      "Some hotel searches go through labelled partner links on Trip.com, Agoda, Booking.com and Expedia. If a booking follows, this site may earn a commission. Prices and availability stay on the partner site. See the disclosure page.",
  },
];

export const hangoutFaqs = [
  {
    question: "Where can I plan a birthday in Lagos?",
    answer:
      "Pick the area first, then the room. Listed restaurants such as Terra Kulture, NOK by Alara and Yellow Chilli work for a sit-down birthday. For a beach day, use a listed resort or a public beach already on file. Ask the venue about cake corkage, a minimum spend and a private corner before you invite people.",
  },
  {
    question: "What is a realistic Lagos date-night budget?",
    answer:
      "A planning band for two, checked 27 December 2026, is about ₦25,000–₦60,000 for a mid-range dinner on the Island, plus a ride home. A quieter Mainland dinner can sit lower. Nightlife cover and table minimums vary by club; confirm on the night.",
  },
  {
    question: "Can this site book a table or a birthday setup?",
    answer:
      "No. dirtydecember.info does not take bookings or payments. Use the concierge enquiry to ask a partner about a table, a resort day pass or a birthday setup. The venue confirms availability and price.",
  },
  {
    question: "Which clubs are listed for a group night?",
    answer:
      "Clubs already listed for Lagos include Quilox, Vaniti Lagos, Loud Lagos, SILK Lagos, Ciel Lagos and Bature Brewery. Read the December nightlife guide for area notes, and confirm the venue is trading on the night you go.",
  },
];

export const calculatorFaqs = [
  {
    question: "Is the Lagos budget calculator a quote?",
    answer:
      "No. It multiplies planning bands for stay, food, beach, nightlife and transport. Fares, menus and day passes change. Use the total as a starting budget, then check live prices on the venue or booking site.",
  },
  {
    question: "Which exchange rates does the calculator use?",
    answer:
      "Planning rates checked on 27 December 2026: ₦1,397 to 1 US dollar and ₦1,786 to 1 British pound, from published CBN official sell rates that day. Bank and card rates will differ.",
  },
  {
    question: "Does the estimate include flights into Lagos?",
    answer:
      "No. International or domestic airfares are left out. The transport line covers a planning band for airport transfers and daily rides inside Lagos when you tick that activity.",
  },
  {
    question: "Can I share the estimate?",
    answer:
      "Yes. Copy the summary, or open WhatsApp or X with the same text. The share card includes the trip length, area, vibe, total in naira, pounds and dollars, and a link back to this calculator.",
  },
];

export const hubFaqs = [
  {
    question: "What is the year-round Lagos hub?",
    answer:
      "It is the Lagos section of dirtydecember.info for any month: affordable restaurants and jollof spots, beach resorts and weekend getaways, birthday and hangout planning, and a budget calculator. December event pages stay on the season guides.",
  },
  {
    question: "Does this replace the Detty December Lagos guides?",
    answer:
      "No. December 2026 event guides, the calendar and Featured this season stay as they are. The year-round pages sit beside them for food, beaches, hangouts and trip budgets.",
  },
  {
    question: "How does a venue get a featured slot?",
    answer:
      "Restaurants, resorts and event venues can ask for a labelled monthly featured slot through Get featured or partners@dirtydecember.info. Quotes are written by email. There is no public rate card.",
  },
];

export function partnersEnquiryHref(subject: string, lines: string[]) {
  return `mailto:partners@dirtydecember.info?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export const featureVenueHref = partnersEnquiryHref("Feature a Lagos venue on dirtydecember.info", [
  "Hello dirtydecember.info,",
  "",
  "We'd like a labelled featured slot.",
  "",
  "Business name:",
  "Type (restaurant / resort / nightlife / other):",
  "Area in Lagos:",
  "Website:",
  "Preferred month:",
  "What we want (monthly featured slot / sponsored mention):",
  "",
  "Thanks,",
]);

export const conciergeTableHref = partnersEnquiryHref("Book a table in Lagos", [
  "Hello dirtydecember.info,",
  "",
  "Please pass on a table request.",
  "",
  "Restaurant or area:",
  "Date and time:",
  "Party size:",
  "Budget per person:",
  "Phone or WhatsApp:",
  "",
  "Thanks,",
]);

export const conciergeDayPassHref = partnersEnquiryHref("Resort day pass in Lagos", [
  "Hello dirtydecember.info,",
  "",
  "Please pass on a beach or resort day-pass request.",
  "",
  "Resort or beach:",
  "Date:",
  "Adults / children:",
  "Need a boat? (yes/no):",
  "Phone or WhatsApp:",
  "",
  "Thanks,",
]);

export const conciergeBirthdayHref = partnersEnquiryHref("Birthday setup in Lagos", [
  "Hello dirtydecember.info,",
  "",
  "Please pass on a birthday or group-setup request.",
  "",
  "Venue or area:",
  "Date:",
  "Guest count:",
  "What we need (table / cake / décor / day pass):",
  "Phone or WhatsApp:",
  "",
  "Thanks,",
]);

export const sponsorCalculatorHref = partnersEnquiryHref("Sponsor the Lagos budget calculator", [
  "Hello dirtydecember.info,",
  "",
  "We'd like to sponsor the Lagos Weekend and Detty December Budget Calculator.",
  "",
  "Organisation:",
  "Website:",
  "Preferred month:",
  "",
  "Thanks,",
]);
