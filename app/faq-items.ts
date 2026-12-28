export type FaqItem = {
  question: string;
  /**
   * Plain answer. Optional links use [[href|label]].
   * The support agent strips the markup to plain text with the label.
   */
  answer: string;
};

export function faqAnswerPlain(answer: string) {
  return answer.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2");
}

export const faqItems: FaqItem[] = [
  {
    question: "What is dirtydecember.info?",
    answer:
      "An independent community directory of sourced December 2026 events, organiser pages, places, and flight searches. The home page opens on confirmed dates, stays by city, flight search links, entertainment headlines, and a trip list saved in this browser. Cities outside Lagos stay on the list.",
  },
  {
    question: "Are you affiliated with Detty December Fest or Livespot360?",
    answer:
      "No. This is an independent community directory. It is not affiliated with Livespot360 or Detty December Fest™. A Detty December Fest record can still appear when an organiser page or a named report confirms it, the same way any other sourced listing does.",
  },
  {
    question: "How do events get on the site?",
    answer:
      "A listing appears only when an organiser page or a named report confirms it. Dates come from that organiser page or that report. Every listed event shows when it was checked when that field exists. An organiser page or a news report can change after the record was checked.",
  },
  {
    question: "Why do some nights say they are not listed yet?",
    answer:
      "If a night is not confirmed on an organiser page or in a named news report, it is left out. When an organiser page still marks other nights as coming soon, that is what the listing repeats. A negative claim such as “unannounced” needs the organiser’s own page.",
  },
  {
    question: "Does this site sell tickets or take payment?",
    answer:
      "No. This site takes no payment from visitors and holds no bookings. A ticket link appears only when the record already has one, and that link leaves this site. A stay link and a flight search are not a purchase here either. Some hotel, flight, and tour links are labelled partner links, and the site may earn a commission if you book through one — see [[/disclosure|Disclosure]].",
  },
  {
    question: "How do flight searches work?",
    answer:
      "Each row on Flights opens a Google Flights search. It is a search, not a fare, a seat, or a booking. No booking is held on this site. Some origin cities use a dated December search window noted on that page; those dates are a starting search for the season.",
  },
  {
    question: "How do I get around once I land?",
    answer:
      "[[/flights#get-around|Flights]] and [[/guide#around|Get around]] group third-party ride apps by country for cities already on this directory: Bolt and inDrive in Nigeria; Bolt, inDrive, Uber, and Yango in Ghana; Yango and Heetch in Côte d’Ivoire; Yango and Gozem in Cameroon; Gozem in Benin and Togo. Each link leaves this site. No booking, fares, or ETAs here. Burkina Faso and Niger stay without a ride-app link until an official page confirms one. Car rental and airport organiser pages already on file stay in the same guide section.",
  },
  {
    question: "Where do I check visas and entry?",
    answer:
      "Open [[/visa|Visa and entry]] (also in the [[/guide#entry|tourist guide]]). Lagos and Calabar are in Nigeria. Accra is in Ghana. Those pages repeat the linked Nigeria Immigration Service and Ghana Immigration Service pages, show a check date, and do not take a visa application or a payment. US, UK, and Canada travellers can open [[/visa/us|US]], [[/visa/uk|UK]], or [[/visa/canada|Canada]]. Read those official links for the current rules.",
  },
  {
    question: "What is the best eSIM for Nigeria, Ghana and Africa December travel?",
    answer:
      "Set up a travel eSIM before you fly so you land in Lagos, Accra or Abidjan with data. This site labels [[/go/saily|Saily]] as the eSIM partner; plans and coverage stay on Saily. Read the [[/guides/best-esim-nigeria-ghana-africa-december|eSIM guide]] and the [[/guides/meilleure-esim-nigeria-ghana-afrique|French eSIM guide]]. We may earn a commission — see [[/disclosure|Disclosure]].",
  },
  {
    question: "How do I spend GBP, USD or EUR in Lagos and Accra?",
    answer:
      "Hold USD, GBP and EUR, send money to NGN, and spend abroad where Wise cards are available. This site labels [[/go/wise|Wise]] as the travel-money partner; rates stay on Wise. Read [[/guides/spend-gbp-usd-eur-lagos-accra|the travel-money guide]] and the [[/guides/depenser-gbp-usd-eur-lagos-accra|French guide]]. We may earn a commission — see [[/disclosure|Disclosure]].",
  },
  {
    question: "Where is the Abidjan December guide in French?",
    answer:
      "Open [[/guides/abidjan-decembre-2026|Abidjan décembre 2026]] for the French guide, or [[/guides/abidjan-december-2026|Abidjan December 2026]] in English. Both use concerts and places already on file.",
  },
  {
    question: "Where are the 2026 season guides?",
    answer:
      "Open [[/guides|Season guides 2026]] for the permanent year URLs: [[/events/flytime-fest-2026|Flytime Fest lineup tracker]], [[/guides/carnival-calabar-2026|Carnival Calabar programme]], [[/guides/lagos-december-2026|Lagos December]], and [[/guides/accra-ghana-2026|Accra and Ghana]]. They use only records and official pages already on file.",
  },
  {
    question: "How do hotels and short stays work here?",
    answer:
      "Hotels and short-stay names on the home page and in the guide open that place’s own organiser page. Museums, ports, and other places stay on the places list the same way. Labelled partner searches on Trip.com, Agoda, Booking.com, and Expedia sit beside them; booking happens on those sites, not here. Plan your trip also lists labelled Saily eSIM and Wise links for data and travel money.",
  },
  {
    question: "How does the map work?",
    answer:
      "The map shows only places that already have a sourced coordinate. Pins draw on OpenStreetMap. Directions open an external map from that point.",
  },
  {
    question: "What is My trip?",
    answer:
      "Save an event or a place from this directory. The list under Plan your trip stays in this browser only. It is not an account. Each row shows the name and the link already stored on that record.",
  },
  {
    question: "How do I list an event or a place?",
    answer:
      "Use [[/list|List an event or place]]. An event, a show, a place, or a business stays unpublished until a person checks it. You can optionally match a place on the map; that only attaches coordinates to the unpublished submission. Visitor listing mail goes to [[mailto:hello@dirtydecember.info|hello@dirtydecember.info]]. Labeled placements, product ads, and partnership notes go to [[mailto:partners@dirtydecember.info|partners@dirtydecember.info]]. Those placements are labeled, and this site does not take payment.",
  },
  {
    question: "Who do I contact?",
    answer:
      "Open Ask support on any page and use Leave a message, or write by email. Visitor enquiries: [[mailto:hello@dirtydecember.info|hello@dirtydecember.info]]. Partnership and placement: [[mailto:partners@dirtydecember.info|partners@dirtydecember.info]]. Privacy, terms, and the EULA are linked in the footer.",
  },
  {
    question: "Is there a support chat?",
    answer:
      "Yes. Open Ask support on any page to chat with December guide, or to leave a message for the team. The guide helps with visas, confirmed events, flights, and listing something, using what’s already on this site. It does not invent prices, fares, or bookings. A left message is stored for the team and is answered by email.",
  },
];

