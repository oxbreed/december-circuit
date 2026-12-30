import publishedFile from "../data/event-ingest/published.json";
import { mergeSeedWithIngest, type IngestEvent } from "./event-ingest-merge";

export type CircuitEvent = {
  region: string;
  when: string;
  summary: string;
  /** Source-backed display name when punctuation in the title is not a sentence break. */
  name?: string;
  /** Optional short venue line for the event page and calendar links. Overrides the venue parsed from the summary. */
  venue?: string;
  organizerNames?: string[];
  /** Verified profile or site for the sole named organiser; never a guessed ticket URL. */
  organizerUrl?: string;
  /** Exact details independently confirmed for this event edition. */
  confirmedDetails?: {
    venueName: string;
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
    startDate: string;
    endDate: string;
    startingPrice: number;
    currency: string;
  };
  url?: string;
  urlLabel?: string;
  ticketsUrl?: string;
  /** Poster shown on the event page without featuring it on the homepage. */
  poster?: { src: string; alt: string; credit: string; width: number; height: number };
  /** Explicit editorial approval for the automatic homepage rail only. */
  autoFeatured?: {
    artist: string;
    officialUrl: string;
    verifiedOn: string;
    posterRights: "organiser-cleared" | "licensed";
  };
  /** Source-backed exact end instant, including a time-zone offset; does not change the public slug. */
  endsAt?: string;
  /** IANA zone for events outside the original calendar's default market list. */
  timeZone?: string;
  /** Tier-1 feed id from event-feeds.ts when the row was confirmed by ingest. */
  sourceId?: string;
  /** Optional stable slug for CMS overlays. Seed rows omit this and use eventSlug(). */
  slug?: string;
};

/**
 * Curated seed — the directory baseline. Ingest may refresh matching rows when
 * a Tier-1 source still states the fields. Failed fetches never delete a seed row.
 */
export const seedEvents: CircuitEvent[] = [
  {
    region: "Lagos",
    when: "3 January 2027",
    name: "DayBreeze: All-White New Year Party",
    summary: "DayBreeze: All-White New Year Party. DayBreeze and Naija Nation bring an all-white rooftop celebration to Haven 11 in Lekki Phase 1 on Sunday 3 January, with Crowd Kontroller announced as headline DJ. The official event flyer confirms a 2 pm WAT start and midnight finish. The organiser's booking page lists free daytime and all-day entry tickets, plus optional paid tables from ₦150,000; register through the official link and check availability.",
    venue: "Haven 11 Rooftop, 41 Admiralty Road, Lekki Phase 1, Lagos",
    organizerNames: ["DayBreeze"],
    organizerUrl: "https://linktr.ee/ourdaybreeze",
    url: "https://ourdaybreeze.pv.pro/events/daybreeze-27",
    urlLabel: "Official event and RSVP",
    ticketsUrl: "https://ourdaybreeze.pv.pro/events/daybreeze-27",
    timeZone: "Africa/Lagos",
    endsAt: "2027-01-04T00:00:00+01:00",
    sourceId: "daybreeze-all-white-2027",
    slug: "lagos-3-january-2027-daybreeze-all-white-new-year-party",
    confirmedDetails: {
      venueName: "Haven 11 Rooftop",
      streetAddress: "41 Admiralty Road, Lekki Phase 1",
      addressLocality: "Lagos",
      addressRegion: "Lagos",
      addressCountry: "NG",
      startDate: "2027-01-03T14:00:00+01:00",
      endDate: "2027-01-04T00:00:00+01:00",
      startingPrice: 0,
      currency: "NGN",
    },
    poster: {
      src: "/events/daybreeze-all-white-2027.webp",
      alt: "Official DayBreeze All-White New Year Party flyer, 3 January 2027, 2 pm to midnight, Crowd Kontroller, Haven 11",
      credit: "DayBreeze / Naija Nation, official 3 January promotional artwork from organiser's booking page.",
      width: 750,
      height: 1000,
    },
  },
  {
    region: "Lagos",
    when: "1 January 2027",
    name: "Vector: Cue-Rated",
    summary: "Vector: Cue-Rated. Vector brings a fan-curated live set and interactive performances to the J. Randle Centre in Onikan on Friday 1 January. The artist and venue's joint promotional flyer advertises 6 pm WAT, while Ariiya Tickets shows a different start time (08:00); confirm arrival time with the organiser before travelling. Tickets are advertised at ₦20,000 through Ariiya Tickets.",
    venue: "J. Randle Centre for Yoruba Culture and History, J.K. Randle Road, Onikan, Lagos",
    url: "https://www.instagram.com/vectorthaviper/",
    urlLabel: "Artist's event announcement",
    ticketsUrl: "https://www.ariiyatickets.com/event/cue-rated/",
    timeZone: "Africa/Lagos",
    sourceId: "vector-cue-rated-2027",
    slug: "lagos-1-january-2027-vector-cue-rated",
    poster: {
      src: "/events/vector-cue-rated-2027.webp",
      alt: "Vector Cue-Rated official artist and venue flyer, Friday 1 January 2027, 6 pm, J. Randle Centre, Onikan, Lagos",
      credit: "Vector / J. Randle Centre, supplied joint promotional flyer.",
      width: 709,
      height: 944,
    },
  },
  {
    region: "Lagos",
    when: "30 December 2026",
    name: "Blaqbonez: The Big Performer Live in Lagos",
    summary: "Blaqbonez: The Big Performer Live in Lagos. Blaqbonez headlines the final Lagos stop of The Big Performer tour at Queens Park in Victoria Island on Wednesday 30 December. Chocolate City Music confirms the 6 pm WAT start; official ticketing partner Nairabox lists a 3 am WAT finish on Thursday 31 December and advertised tickets from ₦20,000. Check Nairabox for current ticket availability and prices before travelling.",
    venue: "Queens Park Events Centre, Oniru, Victoria Island, Lagos",
    organizerNames: ["Chocolate City Music"],
    organizerUrl: "https://bigperformer.live/",
    url: "https://bigperformer.live/",
    urlLabel: "Official event information",
    ticketsUrl: "https://www.nairabox.com/events/the-big-performer-tickets",
    timeZone: "Africa/Lagos",
    endsAt: "2026-12-31T03:00:00+01:00",
    sourceId: "blaqbonez-big-performer-2026",
    slug: "lagos-30-december-2026-blaqbonez-big-performer-live",
    confirmedDetails: {
      venueName: "Queens Park Events Centre",
      streetAddress: "Oniru, Victoria Island",
      addressLocality: "Lagos",
      addressRegion: "Lagos",
      addressCountry: "NG",
      startDate: "2026-12-30T18:00:00+01:00",
      endDate: "2026-12-31T03:00:00+01:00",
      startingPrice: 20000,
      currency: "NGN",
    },
    poster: {
      src: "/events/blaqbonez-big-performer-2026.webp",
      alt: "Lagos-only adaptation of Blaqbonez The Big Performer flyer, 30 December 2026 at Queens Park, Victoria Island",
      credit: "Blaqbonez / Chocolate City Music, supplied promotional artwork adapted for the Lagos date.",
      width: 1122,
      height: 1402,
    },
  },
  {
    region: "Uli, Nigeria",
    when: "30 December 2026",
    name: "Uli Music Festival 2026: 2 Kings Concert",
    summary: "Uli Music Festival 2026: 2 Kings Concert. Five Star Music presents Kcee and E-Money's homecoming celebration in Uli, Anambra State, with Timaya and Phyno announced on Kcee's official promotional flyer. Entry is free. It starts at 7 pm WAT on Wednesday 30 December and the organiser's announcement lists 7 am WAT on Thursday 31 December as the end.",
    venue: "Uli Central Primary School, Uli, Anambra State",
    organizerNames: ["Five Star Music"],
    organizerUrl: "https://www.instagram.com/iam_kcee/",
    url: "https://www.instagram.com/p/Dg0HXaaohKy/",
    urlLabel: "Organiser's event announcement",
    timeZone: "Africa/Lagos",
    endsAt: "2026-12-31T07:00:00+01:00",
    sourceId: "uli-music-fest-2026",
    slug: "uli-30-december-2026-uli-music-festival-2-kings-concert",
    confirmedDetails: {
      venueName: "Uli Central Primary School",
      streetAddress: "Uli Central Primary School",
      addressLocality: "Uli",
      addressRegion: "Anambra",
      addressCountry: "NG",
      startDate: "2026-12-30T19:00:00+01:00",
      endDate: "2026-12-31T07:00:00+01:00",
      startingPrice: 0,
      currency: "NGN",
    },
    poster: {
      src: "/events/uli-music-fest-2026.webp",
      alt: "Five Star Music Uli Music Festival 2026 2 Kings concert flyer, Timaya and Phyno, 30 December, Uli Central Primary School, free entry",
      credit: "Five Star Music / Kcee, supplied official promotional flyer.",
      width: 709,
      height: 946,
    },
  },
  {
    region: "Yenagoa, Nigeria",
    when: "1 January 2027",
    name: "Timaya Day 5.0",
    summary: "Timaya Day 5.0. The International Edition celebrates Timaya's Bayelsa homecoming with a New Year's Day concert featuring Timaya, Tiwa Savage, Awilo Longomba, Fola and Peter Okoye (Mr P), hosted by RealWarri Pikin. The concert starts at 6 pm and ends at 11:30 pm WAT; the Awilo promotional flyer says gates close at 5 pm, so register free and arrive before 5 pm. Registration is required through the organiser's website.",
    venue: "Samson Siasia Stadium, Ovom, Yenagoa, Bayelsa State",
    organizerNames: ["DM Records Ltd"],
    organizerUrl: "https://timayaday.com/",
    url: "https://timayaday.com/",
    urlLabel: "Official event and free registration",
    ticketsUrl: "https://timayaday.com/#registration",
    timeZone: "Africa/Lagos",
    endsAt: "2027-01-01T23:30:00+01:00",
    sourceId: "timaya-day-5-2027",
    slug: "yenagoa-1-january-2027-timaya-day-5-0",
    confirmedDetails: {
      venueName: "Samson Siasia Stadium",
      streetAddress: "Samson Siasia Sports Complex, Ovom",
      addressLocality: "Yenagoa",
      addressRegion: "Bayelsa",
      addressCountry: "NG",
      startDate: "2027-01-01T18:00:00+01:00",
      endDate: "2027-01-01T23:30:00+01:00",
      startingPrice: 0,
      currency: "NGN",
    },
    poster: {
      src: "/events/timaya-day-5-2027.webp",
      alt: "Timaya Day 5.0 official Awilo Longomba announcement: 1 January 2027, Samson Siasia Stadium, Yenagoa, Bayelsa; gates close 5 pm",
      credit: "Timaya / DM Records Ltd, supplied official promotional flyer.",
      width: 709,
      height: 944,
    },
  },
  {
    region: "Accra",
    when: "27 December",
    name: "Taste the Culture 2026",
    summary: "Taste the Culture 2026. Wizkid headlines an Accra festival celebrating music, food and art at El-Wak Stadium, alongside Stonebwoy, King Promise, R2Bees, Wendy Shay, Kofi Mole and Saint Chicago. Check the festival website for the latest programme, entry times, ticket prices and availability.",
    venue: "El-Wak Stadium, Accra, Ghana",
    organizerNames: ["E-volution International"],
    url: "https://tastetheculturegh.com/",
    urlLabel: "Official festival and ticket information",
    timeZone: "Africa/Accra",
    sourceId: "taste-the-culture-accra-2026",
    poster: {
      src: "/events/wizkid-taste-the-culture-2026.webp",
      alt: "Wizkid official Taste the Culture first-wave poster, 27 December 2026, El-Wak Stadium, Accra",
      credit: "Taste the Culture, official artist announcement via GhanaMotion.",
      width: 640,
      height: 800,
    },
  },
  {
    region: "Lagos",
    when: "31 December",
    name: "End of the Year Party with Burna Boy",
    summary: "End of the Year Party with Burna Boy. VEIN Lagos advertises Burna Boy for its end-of-year party as part of its December marathon. The promotional flyer says 31 December at 1 am; confirm the exact late-night arrival time and table availability directly with the venue before travelling. Ages 18 and over.",
    venue: "VEIN Lagos, 1 Idowu Martins Street, Victoria Island",
    organizerNames: ["VEIN Lagos"],
    organizerUrl: "https://veinlagos.com/",
    url: "https://veinlagos.com/table-reservation/",
    urlLabel: "Official venue reservation and enquiries",
    timeZone: "Africa/Lagos",
    sourceId: "burna-boy-vein-end-of-year-2026",
    poster: {
      src: "/events/burna-boy-vein-2026.webp",
      alt: "VEIN Lagos End of the Year Party with Burna Boy promotional flyer, 31 December 2026, 1 am, 18+",
      credit: "VEIN Lagos / Sheyman, supplied promotional artwork.",
      width: 709,
      height: 1141,
    },
  },
  {
    region: "Cotonou",
    when: "26-27 December",
    name: "WeLovEya Festival 2026",
    summary:
      "WeLovEya Festival 2026. The fifth edition of Cotonou's Afro-urban festival takes place across 26 and 27 December at Place de l’Amazone. The festival-wide lineup includes Olamide, Angélique Kidjo, Aya Nakamura, Offset, Rick Ross, Tiakola, Niska, Tayc, Singuila, Fola and Seyi Vibez. Check the organiser's latest updates for the remaining programme, stage times and wristband availability; online sales may close during the festival.",
    venue: "Place de l’Amazone, Cotonou, Benin",
    organizerNames: ["Fondation Eya"],
    organizerUrl: "https://weloveyafestival.com/",
    url: "https://weloveyafestival.com/",
    urlLabel: "Official festival programme and pass information",
    timeZone: "Africa/Porto-Novo",
    sourceId: "weloveya-festival-2026",
    poster: {
      src: "/events/weloveya-festival-2026.webp",
      alt: "WeLovEya official festival sharing artwork: 26 and 27 December 2026, Place de l’Amazone, Cotonou",
      credit: "WeLovEya Festival, official website sharing artwork.",
      width: 1200,
      height: 630,
    },
  },
  {
    region: "Lagos",
    when: "30 December 2026",
    summary: "Atlantis The Party. Day party at Watercress Event Centre, Allen, Ikeja, Lagos, from 1 pm to 11 pm WAT. Regular tickets were listed at ₦12,000 when checked on 22 December; check the ticket page for current price and availability.",
    venue: "Watercress Event Centre, Allen, Ikeja",
    url: "https://popouttickets.com/events/atpdettydecember",
    urlLabel: "Popout Tickets",
    ticketsUrl: "https://popouttickets.com/events/atpdettydecember",
    sourceId: "cms:event-lagos-atlantis-the-party",
    slug: "event-lagos-atlantis-the-party",
  },
  {
    region: "Conakry, Guinea",
    when: "11-13 December",
    summary: "Festival du Garba Guinée. A three-day food and live music festival with Habib Fatako as guest of honour, AB Sylla on the lineup and live Zouglou. The organiser sells tickets at the entrance only, from GNF 35,000; there is no online booking.",
    venue: "Esplanade du Palais du Peuple, Conakry",
    url: "https://festivalgarbaguinee.com/programmation",
    urlLabel: "Official programme",
    ticketsUrl: "https://festivalgarbaguinee.com/billetterie",
    timeZone: "Africa/Conakry",
    // https://festivalgarbaguinee.com/organisation
    organizerNames: ["Borimaïnce Events", "Rise Up – Conakry"],
    sourceId: "festival-du-garba-guinee-organiser",
    slug: "festival-du-garba-guinee-conakry-2026",
    poster: {
      src: "/landmarks/festival-du-garba-guinee-2026.webp",
      alt: "Festival du Garba Guinée poster for 11–13 December at the Esplanade du Palais du Peuple in Conakry",
      credit: "Festival du Garba Guinée / Borimaïnce Events, official editorial press kit.",
      width: 1284,
      height: 1662,
    },
    autoFeatured: {
      artist: "Habib Fatako",
      officialUrl: "https://festivalgarbaguinee.com/accreditation#kit-presse",
      verifiedOn: "2026-12-09",
      posterRights: "organiser-cleared",
    },
  },
  {
    region: "Lagos",
    when: "11 December",
    summary: "Lojay: The Odyssey. Lojay brings The Odyssey, his live concert, to Victoria Island. Check the official concert site for ticket availability.",
    venue: "Terra Kulture, Victoria Island, Lagos",
    url: "https://lojaylive.com/",
    urlLabel: "Official concert site",
    ticketsUrl: "https://lojaylive.com/",
    sourceId: "lojay-odyssey-lagos-2026",
    slug: "lojay-the-odyssey-lagos-2026",
    poster: {
      src: "/landmarks/lojay-the-odyssey-2026.webp",
      alt: "Lojay: The Odyssey live in concert poster for Friday 11 December in Lagos",
      credit: "Concert poster: Lojay Music, via Highlywelcome.",
      width: 753,
      height: 1000,
    },
  },
  {
    region: "Lagos, Nigeria",
    when: "22 December",
    summary: "Whip & Charm – A Creative Detty December Experience. A hands-on craft workshop from noon to 6 pm Lagos time, with last entry at 5 pm. Tickets start at ₦20,000.",
    venue: "The Engine Room (Room G), Block 52A, Plot 28 Omorinre Johnson Street, Lekki, Lagos",
    confirmedDetails: {
      venueName: "The Engine Room",
      streetAddress: "Block 52A, Plot 28 Omorinre Johnson Street",
      addressLocality: "Lekki",
      addressRegion: "Lagos",
      addressCountry: "NG",
      startDate: "2026-12-22T12:00:00+01:00",
      endDate: "2026-12-22T18:00:00+01:00",
      startingPrice: 20000,
      currency: "NGN",
    },
    url: "https://whipcharm.co.uk/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://whipcharm.co.uk/tickets",
    sourceId: "cms:event-lagos-nigeria-whip-charm-a-creative-detty-december-experience",
    slug: "event-lagos-nigeria-whip-charm-a-creative-detty-december-experience",
  },
  {
    region: "Lagos",
    when: "11 December",
    name: "Lagos feat. Paris",
    summary: "Lagos feat. Paris. Adekunle Gold and Tayc headline a night of Nigerian and French music in Onikan. Starts at 7pm WAT.",
    venue: "J. Randle Centre for Yoruba Culture and History, Onikan",
    url: "https://lagosfeatparis.com/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://lagosfeatparis.com/tickets",
    sourceId: "lagos-feat-paris-organiser",
    slug: "lagos-feat-paris-2026",
  },
  {
    region: "Lagos",
    when: "11-20 December",
    summary:
      "Future Fest '26. YBNL: The Reunion with Olamide on 18 December, Asake's M$NEY in Lagos on 20 December, Oasis Ground, Victoria Island.",
    url: "https://www.pulse.ng/story/asake-lagos-concert-future-fest-2026-2026111212324356431",
    urlLabel: "News report",
    sourceId: "future-fest-pulse",
  },
  {
    region: "Lagos",
    when: "17-19 December",
    summary: "Davido, Oriade residency, three nights at the National Theatre.",
    url: "https://www.dmwhq.com/residency",
    urlLabel: "Organiser's page",
    sourceId: "oriade-residency",
  },
  {
    region: "Lagos",
    when: "18-30 December",
    summary:
      "Detty December Fest. Wizkid on 18 December, Lauryn Hill on 21 December, DJ Tunez and Friends on 24 December, Tungba Christmas on 25 December, Summer Walker on 27 December, Young Thug on 28 December.",
    url: "https://dettydecfest.com/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://tix.dot360.co/org/livespot/detty-december",
    sourceId: "detty-december-fest",
  },
  {
    region: "Lagos",
    when: "19-23 December",
    summary:
      "ICONIQ FEST Lagos. BNXN on 19 December, Fola on 20 December, Oxlade on 21 December, Ruger on 22 December, Mr P on 23 December, The Lekki Coliseum.",
    url: "https://www.iconiqfest.com/",
    urlLabel: "Organiser's page",
    sourceId: "iconiq-fest",
  },
  {
    region: "Lagos",
    when: "20 December",
    summary: "Flytime House of R&B, Brandy, Eko Convention Centre.",
    url: "https://www.essence.com/entertainment/brandy-flytimes-house-of-r-and-b/",
    urlLabel: "News report",
    sourceId: "flytime-house-rb-essence",
  },
  {
    region: "Lagos",
    when: "21 December",
    summary:
      "Coca-Cola Rhythm Unplugged, Lil Baby and Kehlani, Eko Convention Centre.",
    url: "https://www.stylerave.com/rhythm-unplugged-2026-headliners/",
    urlLabel: "News report",
    // https://happeningsofafrica.com/calendar/lagos/rhythm-unplugged
    organizerNames: ["Flytime Promotions"],
    sourceId: "rhythm-unplugged-stylerave",
  },
  {
    region: "Lagos",
    when: "22-24 December",
    summary:
      "Flytime Fest, Eko Convention Centre. Davido, A Boogie wit da Hoodie, Zlatan, Latto, Sexyy Red, Shoday, TXC, NO11, Peruzzi, Sssoundgawd and Toyé on 22 December, Aṣa and Babyface on 23 December, Wizkid and Ayra Starr on 24 December.",
    // Organiser lineup page (opened 17 Dec 2026) names every act above on those
    // nights. The Guardian Nigeria guide remains the earlier source for Latto and
    // Sexyy Red only. The homepage probe still does not publish this row.
    url: "https://www.flytimefest.com/lineup",
    urlLabel: "Organiser's page",
    sourceId: "flytime-fest-home",
  },
  {
    region: "Lagos",
    when: "23 December",
    summary:
      "AfroJazz Fest, To the Roots. Lagbaja and The Cavemen, Amore Gardens, Lekki.",
    url: "https://afrojazzfest.org/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://afrojazzfest.org/",
    sourceId: "afrojazz-fest",
  },
  {
    region: "Lagos",
    when: "25 December",
    summary: "Tungba Christmas. Livespot's Christmas Day owambe at Detty December Fest. Starts at 6pm WAT.",
    venue: "Detty December Village, Lagos",
    url: "https://livespot360.com/blog/tungba-christmas-is-bringing-the-owambe-to-detty-december-fest/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://tix.dot360.co/event/detty-december-festival-christmas-eve-special-copy",
    sourceId: "tungba-christmas-livespot",
    slug: "tungba-christmas-2026",
  },
  {
    region: "Lagos",
    when: "25 December",
    summary:
      "Flytime Circle, Eko Convention Centre. Asake is the confirmed performer.",
    // Punch (opened 22 Nov 2026) names Flytime Circle on 25 December.
    // The owner confirmed Asake as the performer on 24 December 2026.
    // flytimefest.com still does not name the 2026 Circle night. The Essence
    // House of R&B article is not this row's source.
    url: "https://punchng.com/full-list-lauryn-hill-brandy-lil-baby-others-set-for-lagos-detty-december/",
    urlLabel: "News report",
    sourceId: "flytime-fest-home",
    poster: {
      src: "/events/flytime-circle-2026.webp",
      alt: "Flytime Circle 2026 poster for 25 December at Eko Convention Centre, Lagos",
      credit: "Flytime Promotions, organiser poster.",
      width: 1290,
      height: 1558,
    },
  },
  {
    region: "Lagos",
    when: "26 December",
    summary:
      "Adekunle Gold, The Greatest Showman, with the MUSON Orchestra at the National Theatre.",
    url: "https://www.jetronticket.com/ag-2026",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://www.jetronticket.com/ag-2026",
    sourceId: "adekunle-gold-showman-jetron",
  },
  {
    region: "Calabar",
    when: "26-30 December",
    summary:
      "Carnival Calabar. Theme: Rethinking Our Collective Destiny. Cultural Carnival and Night of Kings & Queens on the 26th, Junior Carnival on the 27th, Parade of the Bands on the 28th, Bikers Carnival on the 29th, Nyoro Ekpe on the 30th.",
    url: "https://www.carnival.crossriverstate.gov.ng/",
    urlLabel: "Official page",
    sourceId: "carnival-calabar",
  },
  {
    region: "Ghana",
    when: "1 December 2026 to 3 January 2027",
    summary:
      "December in Ghana, under the Ghana Tourism Authority and the Black Star Experience. These season dates are official.",
    url: "https://www.myjoyonline.com/gta-unveils-december-in-gh-2026-calendar-with-150-events/",
    urlLabel: "News report",
    sourceId: "december-in-ghana-myjoy",
  },
  {
    region: "Abuja",
    when: "16 December",
    summary: "ICONIQ FEST Abuja. Fola, Cloud 9, Bali Recreational Park.",
    url: "https://www.iconiqfest.com/",
    urlLabel: "Organiser's page",
    sourceId: "iconiq-fest",
  },
  {
    region: "Accra",
    when: "16-31 December",
    summary:
      "AfroFuture Residency, Future Club, 1 Shiashie. Opening night on 16 December, Jazzwrld & Thukuthela on 20 December, Rcee Live on 22 December, Afropolitan Live on 27 December, Victony on 28 December, Young Jonn on 29 December, then a New Year's Eve party.",
    url: "https://www.afrofuture.com/",
    urlLabel: "Organiser's page",
    sourceId: "afrofuture-residency",
  },
  {
    region: "Accra",
    when: "20 December",
    summary:
      "Black Sherif's Zaama Disco. University of Ghana Sports Stadium. General admission GH₵300, VIP GH₵600.",
    // zaamadisco.com (opened 17 Dec 2026) says Sunday 20 December 2026, doors 5pm.
    // Daily Post's roundup had said Monday 21 December. The official FAQ is the date used here.
    url: "https://www.zaamadisco.com/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://www.zaamadisco.com/",
    sourceId: "zaama-disco-dailypost",
  },
  {
    region: "Accra",
    when: "24 December",
    summary:
      "Stonebwoy's BHIM Festival. University of Ghana Sports Stadium. Supporting acts are still unannounced.",
    // Date and venue on the organiser's page. Stonebwoy's festival and the pending
    // supporting acts are also reported by GNA:
    // https://gna.org.gh/2026/10/stonebwoys-bhim-festival-2026-moves-to-university-of-ghana-sports-stadium/
    url: "https://bhimfestival.com/",
    urlLabel: "Organiser's page",
    sourceId: "bhim-festival",
  },
  // Seed rows added 20 Nov 2026. Appended after the existing list so a rebase
  // onto PR #7 (content/more-events-batch-1) stays a trivial append.
  {
    region: "Abuja",
    when: "4 December",
    summary:
      "Victony, The Bonfire Experience. The venue has not been announced yet. Starts at 8pm.",
    url: "https://mainlandblockparty.com/event/capital-blockparty-the-bonfire-experience",
    urlLabel: "Organiser's page",
    sourceId: "victony-bonfire-abuja",
  },
  {
    region: "Abuja",
    when: "5 December",
    summary:
      "Cibusa x The Believers Music Concert, with Soundboi BME. The venue is still to be confirmed.",
    url: "https://www.instagram.com/abujaevents/reel/DfUulaPsbqS/",
    urlLabel: "Event roundup",
    sourceId: "abujakulture-december-roundup",
  },
  {
    region: "Abuja",
    when: "5 December",
    summary:
      "Moelogo Live in Abuja, The Yoruba Healer Live Experience at the UpeRoom by Jireh Multimedia.",
    url: "https://tix.africa/discover/moelogo-live-in-abuja",
    urlLabel: "Organiser's page",
    sourceId: "moelogo-abuja-tix",
  },
  {
    region: "Abuja",
    when: "6 December",
    summary: "Johnny's Room Live 8, Johnny Drille at the Exhibition Pavilion.",
    url: "https://johnnydrille.tix.to/jrl8",
    urlLabel: "Organiser's page",
    sourceId: "johnny-room-live-8",
  },
  {
    region: "Abuja",
    when: "11 December",
    summary:
      "EJANLA FEST at the Harrow Park, Wuse. Carnival from 11am, concert at 7pm.",
    url: "https://tix.africa/discover/ejanlafest",
    urlLabel: "Organiser's page",
    sourceId: "ejanla-fest-tix",
  },
  {
    region: "Abuja",
    when: "12-13 December",
    summary: "DJ Tunez Blackout at the Cage Club, Drip Mall, Wuse 2.",
    url: "https://www.visitabuja.org/event/dj-tunez-blackout-abuja/",
    urlLabel: "Event listing",
    sourceId: "dj-tunez-blackout-visitabuja",
  },
  {
    region: "Abuja",
    when: "13 December",
    summary:
      "Live Out Loud Music Festival, Wizkid at the Eagle Square. Gates at 4pm, Wizkid on stage at 10pm.",
    url: "https://www.lolmusicfest.com/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://wizkid.tix.africa/",
    sourceId: "lol-music-fest",
  },
  {
    region: "Lagos",
    when: "13 December",
    summary:
      "ÀLÓ: Once Upon a Song at the Shell Hall, MUSON Centre, Onikan. African folk music and storytelling, from 7pm.",
    url: "https://tix.dot360.co/event/a-lo-once-upon-a-song",
    urlLabel: "Organiser's page",
    sourceId: "alo-once-upon-a-song",
  },
  {
    region: "Abuja",
    when: "19 December",
    summary: "Rise of the Machine. The venue is still to be confirmed.",
    url: "https://www.instagram.com/abujaevents/reel/DfUulaPsbqS/",
    urlLabel: "Event roundup",
    sourceId: "abujakulture-december-roundup",
  },
  {
    region: "Abuja",
    when: "19 December",
    summary:
      "Apitainment Music Festival, Seyi Vibez at the Abuja Velodrome. Starts at 7pm.",
    url: "https://www.apitix.com/product/seyi-vibez-live-in-abuja/",
    urlLabel: "Organiser's page",
    sourceId: "apitainment-seyi-apitix",
  },
  {
    region: "Abuja",
    when: "22 December",
    summary: "The Cavemen, Cavy Fest at the Bali City Park, Wuse 2. Starts at 7pm.",
    url: "https://www.woya.me/programme/abuja/event/67a10dba-b46f-478c-bc2f-75b79471c2ea",
    urlLabel: "Event listing",
    sourceId: "cavy-fest-woya",
  },
  {
    region: "Abuja",
    when: "24 December",
    summary: "Season Fest. The venue is still to be confirmed.",
    url: "https://www.instagram.com/abujaevents/reel/DfUulaPsbqS/",
    urlLabel: "Event roundup",
    sourceId: "abujakulture-december-roundup",
  },
  {
    region: "Abuja",
    when: "24 December",
    summary: "Mr P Live. The venue is still to be confirmed.",
    url: "https://www.instagram.com/abujaevents/reel/DfUulaPsbqS/",
    urlLabel: "Event roundup",
    sourceId: "abujakulture-december-roundup",
  },
  {
    region: "Lagos",
    when: "26 December",
    summary:
      "Victony, The Bonfire Experience. The venue has not been announced yet. Starts at 8pm.",
    url: "https://mainlandblockparty.com/event/island-blockparty-the-bonfire-experience",
    urlLabel: "Organiser's page",
    sourceId: "victony-bonfire-lagos",
  },
  {
    region: "Abidjan",
    when: "27-28 December",
    summary:
      "Mother Africa Festival 2026. 5th edition, with Quavo headlining, at Marcory Zone 4 in Abidjan, Côte d’Ivoire. Check current pass prices with Tikerama. Confirm the current schedule with the organiser.",
    // Official festival site motherafricafestival.com resolved but the vhost
    // was suspended (HTTP 503, x-suspended-vhost) when this row was added, so
    // it is omitted. Official tickets: Tikerama.
    url: "https://tikerama.com/fr/evenements/mother-africa-festival-2026",
    urlLabel: "Official page",
    ticketsUrl: "https://tikerama.com/fr/evenements/mother-africa-festival-2026",
    organizerNames: ["KT7 Production"],
    organizerUrl: "https://tikerama.com/fr/organisateurs/24f4a063-fcc7-4b46-91b4-974e4247007e",
    sourceId: "mother-africa-festival-tikerama",
  },
  // Seed rows added 17 Dec 2026. The public calendar sorts by date, so these
  // sit with the other upcoming listings rather than in a separate section.
  {
    region: "Accra",
    when: "18 December",
    summary: "Kweku Smoke Revival concert. The start time has not been announced yet.",
    venue: "GHUD Park, Accra Mall",
    url: "https://therevivalconcert.com/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://tickets.therevivalconcert.com/",
    sourceId: "kweku-smoke-revival",
  },
  {
    region: "Lagos",
    when: "19 December",
    summary:
      "FUZE Festival 5.0. Flavour, Tiwa Savage, Adekunle Gold, Fola and OG Abbah. Free with registration. Starts at 2pm.",
    venue: "Tafawa Balewa Square, Onikan",
    organizerNames: ["Stanbic IBTC Pension Managers"],
    url: "https://www.tikkbay.com/discover-listings/fuze-festival-50-eFYbNO",
    urlLabel: "Event listing",
    sourceId: "fuze-festival-tikkbay",
  },
  {
    region: "Abidjan",
    when: "19 December",
    summary:
      "Meiway with Le Zo Gang. Le Bal Impérial concert. Tickets from 10,000 F CFA (XOF).",
    venue: "Palais de la Culture",
    url: "https://tikerama.com/fr/evenements/le-double-concert-de-meiway-et-le-zo-gang",
    urlLabel: "Official page",
    ticketsUrl: "https://tikerama.com/fr/evenements/le-double-concert-de-meiway-et-le-zo-gang",
    sourceId: "meiway-zo-gang-tikerama",
  },
  {
    region: "Abidjan",
    when: "20 December",
    summary: "Tiakola concert. WpointM Africa Tour. Tickets from 10,000 F CFA (XOF), up to 50,000.",
    venue: "Parc des Expositions, Port-Bouët",
    organizerNames: ["Fullboss Agency"],
    url: "https://tiakola.tickie.io/abidjan",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://tiakola.tickie.io/abidjan",
    sourceId: "tiakola-abidjan-tickie",
  },
  {
    region: "Accra",
    when: "20 December",
    summary: "Bisa Kdei's The Convention. Show at 7pm. Doors open 5pm.",
    venue: "Underbridge Annex, East Legon",
    url: "https://bisaconvention.live/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://bisaconvention.live/",
    sourceId: "bisa-kdei-convention",
  },
  {
    region: "Lagos",
    when: "20 December",
    summary: "Èkó Groove, SPINALL, with Dj Six7even. Starts at 8pm.",
    venue: "J. Randle Centre for Yorùbá Culture and History",
    url: "https://www.jetronticket.com/ekogroovedec",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://www.jetronticket.com/ekogroovedec",
    sourceId: "eko-groove-jetron",
  },
  {
    region: "Lagos",
    when: "21 December",
    summary: "Elite Fest 2026. Doors open 4pm.",
    venue: "Balmoral Convention Centre, Federal Palace Hotel, 6-8 Ahmadu Bello Way, Victoria Island",
    organizerNames: ["The Elite Collective"],
    url: "https://elitefestival.org/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://elitefest.theexhibit.co",
    sourceId: "elite-fest-home",
  },
  {
    region: "Accra",
    when: "23 December",
    summary: "Nimo Live, Arathejay.",
    venue: "GHUD Park",
    url: "https://www.arathejayworld.com/tour",
    urlLabel: "Organiser's page",
    sourceId: "nimo-live-arathejay",
  },
  {
    region: "Abidjan",
    when: "24-25 December",
    summary: "Fally Ipupa concert. Two nights. Tickets from 5,000 F CFA (XOF).",
    venue: "Stade Félix Houphouët-Boigny",
    organizerNames: ["Impact Culture Développement", "Mad Mad Production CI"],
    url: "https://tikerama.com/fr/evenements/fally-ipupa-en-concert-au-stade-fhb",
    urlLabel: "Official page",
    ticketsUrl: "https://tikerama.com/fr/evenements/fally-ipupa-en-concert-au-stade-fhb",
    sourceId: "fally-ipupa-tikerama",
  },
  {
    region: "Accra",
    when: "24 December",
    summary: "Get Kojo Antwified IV, Kojo Antwi. A live concert. Gates at 6pm. Club Class tickets are GH₵400.",
    venue: "UPSA Auditorium, Madina",
    url: "https://kojoantwimusic.com/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://kojoantwimusic.com/",
    sourceId: "kojo-antwi-get-antwified",
  },
  {
    region: "Accra",
    when: "25 December",
    summary: "Rapperholic, Sarkodie. His annual concert.",
    venue: "Grand Arena",
    url: "https://rapperholic.com/",
    urlLabel: "Organiser's page",
    sourceId: "rapperholic-home",
  },
  {
    region: "Abidjan",
    when: "26 December",
    summary: "Himra concert. Starts at 2pm. Tickets from 3,000 F CFA (XOF), up to 100,000.",
    venue: "Stade Olympique Alassane Ouattara d'Ebimpé",
    organizerNames: ["L'ARC"],
    url: "https://tikerama.com/fr/evenements/himra-en-concert-au-stade-ebimpe",
    urlLabel: "Official page",
    ticketsUrl: "https://tikerama.com/fr/evenements/himra-en-concert-au-stade-ebimpe",
    sourceId: "himra-ebimpe-tikerama",
  },
  {
    region: "Accra",
    when: "26 December",
    summary: "Promiseland, King Promise. A one-night festival.",
    venue: "GHUD Park",
    url: "https://promiseland.online/",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://promiseland.online/",
    sourceId: "promiseland-home",
  },
  {
    region: "Lagos",
    when: "27 December",
    summary:
      "The Cavemen, Cavy Fest. Starts at 7pm. Regular tickets ₦30,000, VIP seating ₦90,000.",
    venue: "Muri Okunola Park",
    url: "https://cavyfest.com/events/lagos",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://cavyfest.com/events/lagos",
    sourceId: "cavy-fest-lagos",
  },
  {
    region: "Kumasi",
    when: "27 December",
    summary:
      "Legacy Nite. Kojo Antwi, Kwabena Kwabena, Akosua Agyapong, Fameye and Lasmid. Starts at 6pm. Standard GH₵300, VVIP GH₵500.",
    venue: "Miklin Hotel",
    organizerNames: ["DK Events"],
    url: "https://oseikromfm.com/kumasi-set-to-come-alive-as-legacy-nite-counts-down-13-days-to-go/",
    urlLabel: "News report",
    sourceId: "legacy-nite-kumasi",
  },
  {
    region: "Lagos",
    when: "29 December",
    summary: "Seyi Vibez, Swaguu Live concert. Mainland Block Party's updated promotional flyer announces 9:30 pm WAT on Tuesday 29 December to 4 am WAT on Wednesday 30 December at Tafawa Balewa Square, Onikan. The ticket websites still display earlier timings, so confirm the latest entry time and current ticket prices with the organiser before travelling.",
    venue: "Tafawa Balewa Square, Onikan, Lagos Island",
    organizerNames: ["Mainland Block Party"],
    organizerUrl: "https://mainlandblockparty.com/",
    url: "https://seyiswaguulive.com/",
    urlLabel: "Official concert information",
    ticketsUrl: "https://mainlandblockparty.com/event/swaguu-live/",
    sourceId: "swaguu-live-mainland",
    slug: "lagos-29-december-2026-seyi-vibez-swaguu-live-concert",
    timeZone: "Africa/Lagos",
    endsAt: "2026-12-30T04:00:00+01:00",
    poster: {
      src: "/events/seyi-vibez-swaguu-2026.webp",
      alt: "Seyi Vibez SWAGUU Live in Concert updated Mainland Block Party flyer: 29 December, Tafawa Balewa Square, 9:30 pm to 4 am",
      credit: "Mainland Block Party / The Plug, supplied updated promotional artwork.",
      width: 709,
      height: 886,
    },
  },
  {
    region: "Abuja",
    when: "29 December",
    summary:
      "Llona: On The Road. Blue carpet at 5pm, main event at 6pm. Regular tickets ₦20,000.",
    venue: "Bali City Park, Wuse 2",
    url: "https://www.apitix.com/product/llona-on-the-road-abuja",
    urlLabel: "Organiser's page",
    ticketsUrl: "https://www.apitix.com/product/llona-on-the-road-abuja",
    sourceId: "llona-on-the-road-apitix",
  },
  {
    region: "Kumasi",
    when: "30 December",
    summary: "King Paluta Live in Concert. Free entry.",
    venue: "Unity Oil Park, Atonsu School Junction",
    url: "https://gna.org.gh/2026/12/king-paluta-gears-up-for-another-homecoming-concert-in-kumasiby-simon-asare-gna/",
    urlLabel: "News report",
    sourceId: "king-paluta-kumasi",
  },
  // Seed rows added 21 Dec 2026. Lagos listings from 24 December 2026 to 4 January 2027.
  {
    region: "Lagos",
    when: "24 December",
    name: "NigerianMetro Christmas Eve All-White Boat Cruise 2026",
    summary:
      "NigerianMetro Christmas Eve All-White Boat Cruise 2026. An all-white boat party from 2pm to 6pm WAT.",
    venue: "Wole Olateju Crescent, Lekki Phase 1, Lagos",
    organizerNames: ["Nigerianmetro"],
    url: "https://www.eventbrite.com/e/nigerianmetro-christmas-eve-all-white-boat-cruise-2026-tickets-2005498842023",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/nigerianmetro-christmas-eve-all-white-boat-cruise-2026-tickets-2005498842023",
    sourceId: "nigerianmetro-christmas-eve-boat-2026",
    poster: {
      src: "/events/nigerianmetro-christmas-eve-boat-cruise-2026.webp",
      alt: "NigerianMetro Christmas Eve All-White Boat Cruise poster for 24 December 2026 in Lagos",
      credit: "Nigerianmetro, via the Eventbrite listing.",
      width: 940,
      height: 1175,
    },
  },
  {
    region: "Lagos",
    when: "24 December",
    name: "NYC to Lagos Detty December (Detty December Off Duty)",
    summary:
      "NYC to Lagos Detty December (Detty December Off Duty). An Afrobeats party from 9pm till late, until 4am.",
    venue: "Haven 11 Rooftop Lounge & Restaurant, 3rd Floor, Admiralty Mall, 41 Admiralty Road, Lekki Phase 1",
    organizerNames: ["Sounds Of Afrobeats"],
    url: "https://www.eventbrite.com/e/nyc-to-lagos-detty-december-tickets-2005822939407",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/nyc-to-lagos-detty-december-tickets-2005822939407",
    sourceId: "nyc-to-lagos-detty-december",
    poster: {
      src: "/events/nyc-to-lagos-detty-december-2026.webp",
      alt: "NYC to Lagos Detty December poster for 24 December 2026 at Haven 11, Lekki Phase 1",
      credit: "Sounds Of Afrobeats, via the Eventbrite listing.",
      width: 940,
      height: 1175,
    },
  },
  {
    region: "Lagos",
    when: "26-27 December",
    name: "Crème de la Crème – Africa's Premier Car & Fashion Show, Detty December Edition",
    summary:
      "Crème de la Crème – Africa's Premier Car & Fashion Show, Detty December Edition. Two days of cars and fashion, 3pm to 3am daily.",
    venue: "Notes Lifestyle / Humble Autos showroom, 4a Wole Olateju Crescent, Lekki Phase 1",
    organizerNames: ["LuxAfrica Hub Limited"],
    url: "https://www.eventbrite.com/e/creme-de-la-creme-tickets-2005468197364",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/creme-de-la-creme-tickets-2005468197364",
    sourceId: "creme-de-la-creme-lagos",
    poster: {
      src: "/events/creme-de-la-creme-2026.webp",
      alt: "Crème de la Crème Detty December Edition poster for 26 and 27 December 2026 at Notes Lifestyle, Lekki Phase 1",
      credit: "LuxAfrica Hub Limited, via the Eventbrite listing.",
      width: 940,
      height: 1254,
    },
  },
  {
    region: "Lagos",
    when: "28 December",
    name: "Drunch in the City: Lagos Edition (theme Made in Africa)",
    summary:
      "Drunch in the City: Lagos Edition (theme Made in Africa). Dining, fashion and networking. The Eventbrite listing gives 2pm to 10pm; the poster says 3pm to 10pm.",
    venue: "Lekki Leisure Park Event Center, off Admiralty Way, Lekki",
    organizerNames: ["Detty Tours / Detty Experience"],
    url: "https://www.eventbrite.com/e/drunch-in-the-city-lagos-edition-tickets-2004093431402",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/drunch-in-the-city-lagos-edition-tickets-2004093431402",
    sourceId: "drunch-in-the-city-lagos",
    poster: {
      src: "/events/drunch-in-the-city-lagos-2026.webp",
      alt: "Drunch in the City Lagos Edition poster for 28 December 2026 at Lekki Leisure Park",
      credit: "Detty Tours / Detty Experience, via the Eventbrite listing.",
      width: 940,
      height: 529,
    },
  },
  {
    region: "Lagos",
    when: "30 December",
    name: "Diaspora Fest 3.0 featuring Shoday",
    summary:
      "Diaspora Fest 3.0 featuring Shoday. Pool party from noon; night party 9pm to 4am, with Shoday performing live.",
    venue: "Voda Beach Club, 54 Eti-Osa (Elegushi), Lekki",
    organizerNames: ["Afro-Clinch Entertainment x Seakay Ent"],
    url: "https://www.eventbrite.com/e/diaspora-fest-30-featuring-shoday-performing-live-tickets-2004029327666",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/diaspora-fest-30-featuring-shoday-performing-live-tickets-2004029327666",
    sourceId: "diaspora-fest-3-shoday",
    poster: {
      src: "/events/diaspora-fest-3-2026.webp",
      alt: "Diaspora Fest 3.0 poster with Shoday for 30 December 2026 at Voda Beach Club, Lekki",
      credit: "Afro-Clinch Entertainment x Seakay Ent, via the Eventbrite listing.",
      width: 940,
      height: 1176,
    },
  },
  {
    region: "Lagos",
    when: "30 December",
    name: "UDS Yacht Experience",
    summary:
      "UDS Yacht Experience. A yacht party from 5pm to 8pm WAT. The exact Lekki Phase 1 spot is sent to attendees.",
    venue: "Lekki Phase 1 (exact spot sent to attendees)",
    organizerNames: ["Ugly Duck Society"],
    url: "https://www.eventbrite.com/e/uds-yacht-party-tickets-2003546446355",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/uds-yacht-party-tickets-2003546446355",
    sourceId: "uds-yacht-experience",
    poster: {
      src: "/events/uds-yacht-experience-2026.webp",
      alt: "UDS Yacht Experience poster for 30 December 2026 in Lekki Phase 1",
      credit: "Ugly Duck Society, via the Eventbrite listing.",
      width: 940,
      height: 1259,
    },
  },
  {
    region: "Lagos",
    when: "30 December",
    name: "Padel & Pilates: Softlife Wellness Morning",
    summary:
      "Padel & Pilates: Softlife Wellness Morning. A wellness morning from 9am to 1pm WAT.",
    venue: "23AA Cooper Road, Ikoyi, Lagos",
    organizerNames: ["Detty Tours / Detty Experience"],
    url: "https://www.eventbrite.com/e/padels-pilates-softlife-wellness-morning-tickets-2004094820557",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/padels-pilates-softlife-wellness-morning-tickets-2004094820557",
    organizerUrl: "https://www.eventbrite.com/o/detty-experience-120248219331",
    sourceId: "padel-pilates-softlife",
    poster: {
      src: "/events/padel-pilates-softlife-2026.webp",
      alt: "Padel and Pilates Softlife Wellness Morning poster for 30 December 2026 in Ikoyi, Lagos",
      credit: "Detty Tours / Detty Experience, via the Eventbrite listing.",
      width: 940,
      height: 353,
    },
  },
  {
    region: "Lagos",
    when: "31 December",
    name: "The Countdown – New Year's Eve (Lituation Homecoming)",
    summary:
      "The Countdown – New Year's Eve (Lituation Homecoming). A New Year's Eve party from 10pm to 5am WAT.",
    venue: "Casa 45 Night Club, 35 Adeola Odeku Street, Victoria Island",
    organizerNames: ["Lituation Events Ent"],
    url: "https://www.eventbrite.co.uk/e/the-countdown-new-years-eve-tickets-2004902387010",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.co.uk/e/the-countdown-new-years-eve-tickets-2004902387010",
    sourceId: "countdown-nye-lituation",
    endsAt: "2027-01-01T05:00:00+01:00",
    poster: {
      src: "/events/the-countdown-nye-2026.webp",
      alt: "The Countdown New Year's Eve poster for 31 December 2026 at Casa 45, Victoria Island",
      credit: "Lituation Events Ent, via the Eventbrite listing.",
      width: 940,
      height: 470,
    },
  },
  {
    region: "Lagos",
    when: "31 December",
    name: "The Greater Lagos Countdown 2027",
    summary:
      "The Greater Lagos Countdown 2027. The 10th anniversary countdown concert, theme A Decade of Excellence. The ticket page displays 7pm–5am UTC (8pm–6am WAT), while the event description gives 7pm–5am without a zone; confirm local timing with the organiser. Free tickets; a ticket is mandatory for access. Lineup and more venues to be announced soon.",
    venue: "Tafawa Balewa Square, Lagos",
    organizerNames: ["Lagos State Government", "Lagos State Ministry of Tourism, Arts and Culture"],
    url: "https://tix.africa/discover/lagoscountdown2027",
    urlLabel: "Official page",
    ticketsUrl: "https://tix.africa/discover/lagoscountdown2027",
    sourceId: "greater-lagos-countdown-tix",
    // Tix displays 05:00 UTC on 1 January; retain the date-only slug and avoid early expiry.
    endsAt: "2027-01-01T05:00:00Z",
    poster: {
      src: "/events/greater-lagos-countdown-2027.webp",
      alt: "The Greater Lagos Countdown 2027 official poster for 31 December at Tafawa Balewa Square, Lagos",
      credit: "Lagos State Government and the Lagos State Ministry of Tourism, Arts and Culture, via the Tix Africa listing.",
      width: 1152,
      height: 1440,
    },
  },
  {
    region: "Lagos",
    when: "2 January",
    name: "Amapiano Land Lagos – New Year's Celebration",
    summary:
      "Amapiano Land Lagos – New Year's Celebration. An Amapiano party from 10pm to 6am WAT.",
    venue: "Casa 45, 35 Adeola Odeku Street, Victoria Island",
    organizerNames: ["WhatsTheMotiveAFRICA"],
    url: "https://www.eventbrite.com/e/amapianoland-lagos-lagos-biggest-new-years-celebration-tickets-2006890217665",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.com/e/amapianoland-lagos-lagos-biggest-new-years-celebration-tickets-2006890217665",
    organizerUrl: "https://www.eventbrite.com/o/121884796738",
    sourceId: "amapiano-land-lagos",
    endsAt: "2027-01-03T06:00:00+01:00",
    poster: {
      src: "/events/amapiano-land-lagos-2027.webp",
      alt: "Amapiano Land Lagos New Year's Celebration poster for 2 January 2027 at Casa 45, Victoria Island",
      credit: "WhatsTheMotiveAFRICA, via the Eventbrite listing.",
      width: 940,
      height: 470,
    },
  },
  {
    region: "Lagos",
    when: "2 January",
    name: "ZTTW Fest 2027",
    summary:
      "ZTTW Fest 2027. Zero to the World. Zlatan, Ayo Maff, Bella Shmurda, Jeriq, Fola, Hot Keed, Kidd Carder, Laime, Mayorkun, Peruzzi, PsychoYP, Shoday, Small Doctor, Straffitti and Wavestar, with more acts still to be announced.",
    venue: "White Stone Event Place, Oniru, Lagos",
    url: "https://zttwfest.com",
    urlLabel: "Official page",
    ticketsUrl: "https://tixpassport.com/e/zttw-fest",
    sourceId: "zttw-fest-home",
    poster: {
      src: "/events/zttw-fest-2027.webp",
      alt: "ZTTW Fest 2027 official poster for 2 January at White Stone Event Place, Oniru, Lagos",
      credit: "ZTTW Fest, organiser poster.",
      width: 1706,
      height: 2048,
    },
  },
  {
    region: "Lagos",
    when: "3 January 2027",
    name: "Apala Disco Night III",
    summary:
      "Apala Disco Night III. A live celebration of Nigerian Apala music and contemporary nightlife with Musiliu Haruna Ishola, DJ Tunez, Terry Apala and Broda Shaggi at La Madison Place. DJ Tunez confirms the date on his official show schedule; check his official updates for current ticket availability, prices and timings.",
    venue: "La Madison Place, Lagos",
    organizerNames: ["DJ Tunez"],
    organizerUrl: "https://www.intunezwetrust.com/",
    url: "https://www.intunezwetrust.com/shows/",
    urlLabel: "Official show dates",
    sourceId: "apala-disco-night-iii-2027",
    poster: {
      src: "/events/apala-disco-night-iii-2027.webp",
      alt: "Apala Disco Night III promotional poster for Sunday 3 January 2027 at La Madison Place, Lagos, with Musiliu Haruna Ishola, DJ Tunez, Terry Apala and Broda Shaggi",
      credit: "DJ Tunez and Terry Apala, promotional flyer.",
      width: 709,
      height: 945,
    },
  },
  {
    region: "Lagos",
    when: "4 January",
    name: "The Escape at Zuma Lagos (Lituation Homecoming)",
    summary:
      "The Escape at Zuma Lagos (Lituation Homecoming). A poolside party from 6pm to 4am WAT.",
    venue: "Zuma Lagos, 687 Adeola Hopewell Street, Victoria Island",
    organizerNames: ["Lituation Events Ent"],
    url: "https://www.eventbrite.co.uk/e/the-escape-at-zuma-lagos-tickets-2005473572441",
    urlLabel: "Event listing",
    ticketsUrl: "https://www.eventbrite.co.uk/e/the-escape-at-zuma-lagos-tickets-2005473572441",
    organizerUrl: "https://www.eventbrite.co.uk/o/lituation-events-ent-109426594531",
    sourceId: "escape-zuma-lituation",
    endsAt: "2027-01-05T04:00:00+01:00",
    poster: {
      src: "/events/the-escape-zuma-lagos-2027.webp",
      alt: "The Escape at Zuma Lagos poster for 4 January 2027 at Zuma Lagos, Victoria Island",
      credit: "Lituation Events Ent, via the Eventbrite listing.",
      width: 940,
      height: 470,
    },
  },
];

function publishedFromSnapshot(): IngestEvent[] {
  const events = (publishedFile as { events?: IngestEvent[] }).events;
  return Array.isArray(events) ? events : [];
}

/**
 * Public directory list used by home, /events, city pages, Explore links, and
 * GET /api/events. Re-run `npm run ingest:events` on the 3-day cadence to refresh.
 */
export const events: CircuitEvent[] = mergeSeedWithIngest(
  seedEvents,
  publishedFromSnapshot(),
);
