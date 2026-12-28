import { absoluteUrl } from "./site";

export type AfricaGuideLang = "en" | "fr";

export type AfricaGuideFaq = {
  question: string;
  answer: string;
};

export type AfricaGuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type AfricaSeoGuide = {
  slug: string;
  path: string;
  lang: AfricaGuideLang;
  locale: string;
  title: string;
  heading: string;
  description: string;
  kicker: string;
  lede: string;
  image: { src: string; alt: string; caption: string; width: number; height: number };
  published: string;
  sections: AfricaGuideSection[];
  faqs: AfricaGuideFaq[];
  pairPath?: string;
  liveEvents?: "abidjan";
};

const lagosNight = {
  src: "/landmarks/victoria-island-night.jpg",
  alt: "Night scene of a monument in Victoria Island, Lagos",
  caption: "Victoria Island at night. December trips often start in Lagos, then continue to Accra or Abidjan.",
  width: 960,
  height: 540,
} as const;

const accraGate = {
  src: "/landmarks/black-star-gate-accra.jpg",
  alt: "Black Star Gate, Accra",
  caption: "Black Star Gate, Accra. Ghana’s December season sits beside Lagos and Abidjan on this directory.",
  width: 960,
  height: 540,
} as const;

const abidjanFest = {
  src: "/landmarks/mother-africa-festival-2026.jpg",
  alt: "Mother Africa Festival 2026 poster, Abidjan",
  caption: "Mother Africa Festival 2026 in Abidjan. Concert dates stay on the organiser or ticket page.",
  width: 960,
  height: 540,
} as const;

export const africaSeoGuides: AfricaSeoGuide[] = [
  {
    slug: "abidjan-december-2026",
    path: "/guides/abidjan-december-2026",
    lang: "en",
    locale: "en_GB",
    title: "Abidjan December 2026: Concerts, Tickets & City Guide",
    heading: "Abidjan December 2026",
    description:
      "Abidjan December 2026–27 guide: confirmed concerts on file, listed hotels and places, airport notes, plus eSIM and travel-money links for visitors.",
    kicker: "Abidjan · Côte d’Ivoire · December 2026",
    lede: "Abidjan is the Côte d’Ivoire stop on the December circuit. This guide uses only concerts, hotels and places already listed on dirtydecember.info, with French pages for local search.",
    image: abidjanFest,
    published: "2026-12-28",
    pairPath: "/guides/abidjan-decembre-2026",
    liveEvents: "abidjan",
    sections: [
      {
        heading: "How to use this Abidjan guide",
        paragraphs: [
          "Open each concert card for the date, venue and official ticket link on file. A listing appears only when an organiser page or a named report confirms it. This site does not sell tickets.",
          "For year-round stops, use the [Abidjan city page](/cities/abidjan), the [Banco and Grand-Bassam guide](/guides/abidjan-banco-grand-bassam), and the [French December guide](/guides/abidjan-decembre-2026).",
        ],
      },
      {
        heading: "Arrive, data and money",
        paragraphs: [
          "Flight searches into Abidjan sit on [Flights](/flights). After you land, Yango and Heetch are the ride apps already grouped for Côte d’Ivoire on the [tourist guide](/guide#around).",
          "Set up travel data before the airport queue. Read the [best eSIM for Nigeria, Ghana and Africa December travel](/guides/best-esim-nigeria-ghana-africa-december) and open the labelled [Saily eSIM](/go/saily?from=abidjan-december) link. Plans stay on Saily.",
          "For travel money, [hold USD, GBP and EUR, send money to NGN, and spend abroad where Wise cards are available](/guides/spend-gbp-usd-eur-lagos-accra). Open the labelled [Wise](/go/wise?from=abidjan-december) link. We may earn a commission. See [Disclosure](/disclosure).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Abidjan part of Detty December?",
        answer:
          "December in Abidjan is a concert and homecoming season of its own, often searched beside Detty December and Dirty December. This directory lists Abidjan concerts only when an organiser or ticket page confirms them.",
      },
      {
        question: "Where is the French Abidjan December guide?",
        answer:
          "Open the French page at /guides/abidjan-decembre-2026. The English and French guides cover the same city, with hreflang between them.",
      },
      {
        question: "Does this site sell Abidjan concert tickets?",
        answer:
          "No. Ticket links leave this site and open the organiser or ticket platform already stored on the event record.",
      },
    ],
  },
  {
    slug: "abidjan-decembre-2026",
    path: "/guides/abidjan-decembre-2026",
    lang: "fr",
    locale: "fr_CI",
    title: "Abidjan décembre 2026 : concerts, billets et guide",
    heading: "Abidjan décembre 2026",
    description:
      "Guide Abidjan décembre 2026 : concerts confirmés, lieux déjà répertoriés, aéroport, eSIM et argent de voyage. Liens officiels, sans réservation ici.",
    kicker: "Abidjan · Côte d’Ivoire · décembre 2026",
    lede: "Abidjan est l’étape ivoirienne du circuit de décembre. Ce guide reprend uniquement les concerts, hôtels et lieux déjà inscrits sur dirtydecember.info.",
    image: abidjanFest,
    published: "2026-12-28",
    pairPath: "/guides/abidjan-december-2026",
    liveEvents: "abidjan",
    sections: [
      {
        heading: "Comment utiliser ce guide",
        paragraphs: [
          "Ouvrez chaque fiche concert pour la date, le lieu et le lien billetterie déjà enregistré. Une date n’apparaît que si une page organisateur ou un article nommé la confirme. Ce site ne vend pas de billets.",
          "Pour le reste de l’année, ouvrez la [page ville Abidjan](/cities/abidjan), le [guide Banco et Grand-Bassam](/guides/abidjan-banco-grand-bassam-fr) et la [version anglaise](/guides/abidjan-december-2026).",
        ],
      },
      {
        heading: "Arrivée, data et argent",
        paragraphs: [
          "Les recherches de vols vers Abidjan sont sur [Vols](/flights). Sur place, Yango et Heetch sont les applications déjà groupées pour la Côte d’Ivoire dans le [guide voyageur](/guide#around).",
          "Préparez une eSIM avant la file de l’aéroport. Lisez [meilleure eSIM Nigeria, Ghana et Afrique](/guides/meilleure-esim-nigeria-ghana-afrique) puis ouvrez le lien libellé [Saily eSIM](/go/saily?from=abidjan-decembre). Les forfaits restent sur Saily.",
          "Pour l’argent de voyage : détenez USD, GBP et EUR, envoyez de l’argent vers le NGN, et dépensez à l’étranger là où les cartes Wise sont disponibles. Voir le [guide argent](/guides/depenser-gbp-usd-eur-lagos-accra) et le lien libellé [Wise](/go/wise?from=abidjan-decembre). Nous pouvons percevoir une commission. Voir [Divulgation](/disclosure).",
        ],
      },
    ],
    faqs: [
      {
        question: "Abidjan fait-il partie du Detty December ?",
        answer:
          "Décembre à Abidjan est une saison de concerts et de retours au pays, souvent cherchée à côté de Detty December et Dirty December. Ce répertoire n’inscrit un concert que si une page organisateur ou billetterie le confirme.",
      },
      {
        question: "Où trouver le guide en anglais ?",
        answer:
          "La version anglaise est sur /guides/abidjan-december-2026. Les deux pages se déclarent comme traductions l’une de l’autre.",
      },
      {
        question: "Ce site vend-il des billets de concert à Abidjan ?",
        answer:
          "Non. Les liens billets quittent ce site et ouvrent l’organisateur ou la billetterie déjà enregistrée sur la fiche.",
      },
    ],
  },
  {
    slug: "africa-december-travel-2026",
    path: "/guides/africa-december-travel-2026",
    lang: "en",
    locale: "en_GB",
    title: "Africa December Travel 2026: Lagos, Accra, Abidjan",
    heading: "Africa December travel 2026",
    description:
      "Pan-African December travel for 2026–27: Lagos, Accra and Abidjan listings on file, plus planning notes for Nairobi, Cape Town and Kigali trips.",
    kicker: "Africa · December 2026–27 · Lagos, Accra, Abidjan",
    lede: "December travel across Africa often starts with Lagos, Accra or Abidjan, then looks toward Nairobi, Cape Town or Kigali. This page keeps sourced listings separate from cities this directory does not yet catalogue.",
    image: lagosNight,
    published: "2026-12-28",
    pairPath: "/guides/voyage-afrique-decembre-2026",
    sections: [
      {
        heading: "Cities with listings on this directory",
        paragraphs: [
          "Use the city hubs for places already on file: [Lagos](/lagos), [Accra](/accra), [Abuja](/abuja) and [Abidjan](/cities/abidjan). Season dates sit on the [Detty December 2026 hub](/detty-december) and the [events calendar](/detty-december/calendar).",
          "Abidjan has English and French December guides: [Abidjan December 2026](/guides/abidjan-december-2026) and [Abidjan décembre 2026](/guides/abidjan-decembre-2026).",
        ],
        bullets: [
          "Lagos and Accra: confirmed concerts, stays and December guides.",
          "Abidjan: confirmed concerts and organiser pages, plus French city guides.",
          "Calabar and Abuja: Carnival and capital listings already on file.",
        ],
      },
      {
        heading: "Nairobi, Cape Town and Kigali",
        paragraphs: [
          "Searchers also plan December trips to Nairobi, Cape Town and Kigali. This directory does not yet publish sourced event or hotel rows for those cities, so none are invented here.",
          "If Kenya, South Africa or Rwanda is on the same trip as Lagos, Accra or Abidjan, keep the West Africa listings on this site and confirm East and Southern Africa dates with official organisers. eSIM and travel-money setup still helps a multi-country December itinerary.",
        ],
      },
      {
        heading: "Data and money before a multi-city trip",
        paragraphs: [
          "Read [Best eSIM for Nigeria, Ghana and Africa December travel](/guides/best-esim-nigeria-ghana-africa-december) and [how to spend GBP, USD and EUR in Lagos and Accra](/guides/spend-gbp-usd-eur-lagos-accra). Partner links go through [/go/saily](/go/saily?from=africa-december) and [/go/wise](/go/wise?from=africa-december). We may earn a commission.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which African cities does Dirty December cover for December 2026?",
        answer:
          "Sourced listings currently centre on West Africa, including Lagos, Accra, Abuja, Calabar and Abidjan. Nairobi, Cape Town and Kigali are named here as December travel intent only.",
      },
      {
        question: "Is Dirty December the same as Detty December?",
        answer:
          "Dirty December is the name of this independent guide. Detty December is the festive homecoming season, especially in Lagos and Accra. Both names are used on this site.",
      },
    ],
  },
  {
    slug: "voyage-afrique-decembre-2026",
    path: "/guides/voyage-afrique-decembre-2026",
    lang: "fr",
    locale: "fr_FR",
    title: "Voyage Afrique décembre 2026 : Lagos, Accra, Abidjan",
    heading: "Voyage en Afrique en décembre 2026",
    description:
      "Voyage en Afrique en décembre 2026–27 : Lagos, Accra et Abidjan déjà répertoriés, plus des notes pour Nairobi, Le Cap et Kigali, sans fiches inventées.",
    kicker: "Afrique · décembre 2026–27 · Lagos, Accra, Abidjan",
    lede: "Un voyage de décembre commence souvent par Lagos, Accra ou Abidjan, puis Nairobi, Le Cap ou Kigali. Cette page sépare les fiches sourcées des villes encore absentes du répertoire.",
    image: accraGate,
    published: "2026-12-28",
    pairPath: "/guides/africa-december-travel-2026",
    sections: [
      {
        heading: "Villes déjà répertoriées",
        paragraphs: [
          "Ouvrez les hubs [Lagos](/lagos), [Accra](/accra), [Abuja](/abuja) et [Abidjan](/cities/abidjan). Les dates de saison sont sur [Detty December 2026](/detty-december) et le [calendrier](/detty-december/calendar).",
          "Abidjan a un guide en français : [Abidjan décembre 2026](/guides/abidjan-decembre-2026).",
        ],
      },
      {
        heading: "Nairobi, Le Cap et Kigali",
        paragraphs: [
          "Ces villes font partie des recherches de décembre. Ce répertoire n’y publie pas encore d’événements ou d’hôtels sourcés, donc aucune fiche n’est inventée ici.",
        ],
      },
      {
        heading: "Data et argent avant le départ",
        paragraphs: [
          "Lisez [meilleure eSIM Nigeria, Ghana et Afrique](/guides/meilleure-esim-nigeria-ghana-afrique) et [dépenser GBP, USD ou EUR à Lagos et Accra](/guides/depenser-gbp-usd-eur-lagos-accra). Les liens partenaires passent par [/go/saily](/go/saily?from=voyage-afrique) et [/go/wise](/go/wise?from=voyage-afrique). Nous pouvons percevoir une commission.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quelles villes africaines Dirty December couvre-t-il en décembre 2026 ?",
        answer:
          "Les fiches sourcées portent surtout sur l’Afrique de l’Ouest, dont Lagos, Accra, Abuja, Calabar et Abidjan. Nairobi, Le Cap et Kigali sont cités comme intention de voyage, sans listings inventés.",
      },
    ],
  },
  {
    slug: "best-esim-nigeria-ghana-africa-december",
    path: "/guides/best-esim-nigeria-ghana-africa-december",
    lang: "en",
    locale: "en_GB",
    title: "Best eSIM for Nigeria, Ghana & Africa December Travel",
    heading: "Best eSIM for Nigeria, Ghana and Africa December travel",
    description:
      "Best eSIM for Nigeria, Ghana and Africa December travel: set up data before you land in Lagos, Accra or Abidjan, then open the labelled Saily link.",
    kicker: "Travel eSIM · Nigeria · Ghana · Africa · December",
    lede: "A travel eSIM lets you land in Lagos, Accra or Abidjan with data already on the phone. This guide explains the setup, then points to the labelled Saily partner link. Plans and coverage stay on Saily.",
    image: lagosNight,
    published: "2026-12-28",
    pairPath: "/guides/meilleure-esim-nigeria-ghana-afrique",
    sections: [
      {
        heading: "Why set up an eSIM before December travel",
        paragraphs: [
          "Airport SIM queues in Lagos, Accra and Abidjan are slower in December. An eSIM can be installed before the flight if the phone supports eSIM and is carrier-unlocked.",
          "This directory does not sell data plans. Check current country coverage, price and device support on Saily before you buy.",
        ],
        bullets: [
          "Confirm the phone supports eSIM and is unlocked.",
          "Install on Wi-Fi before departure, then turn the line on after landing.",
          "Keep a local SIM as a backup if you need a local number.",
        ],
      },
      {
        heading: "Nigeria, Ghana and wider Africa trips",
        paragraphs: [
          "Most December itineraries on this site start in Nigeria or Ghana, with Abidjan as the francophone West Africa stop. If the same trip continues to Nairobi, Cape Town or Kigali, check Saily’s country list for each stop rather than assuming one plan covers every border.",
          "Open the labelled partner link: [Saily eSIM for Africa December travel](/go/saily?from=esim-guide). We may earn a commission if you sign up. See [Disclosure](/disclosure).",
        ],
      },
      {
        heading: "Pair data with travel money",
        paragraphs: [
          "After data, set up travel money. The companion guide is [how to spend GBP, USD and EUR in Lagos and Accra](/guides/spend-gbp-usd-eur-lagos-accra), with the labelled [Wise](/go/wise?from=esim-guide) link.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best eSIM for Nigeria and Ghana in December?",
        answer:
          "The practical choice is a travel eSIM you can install before the flight. This site labels Saily as the eSIM partner. Confirm Nigeria and Ghana coverage, price and device support on Saily before you buy.",
      },
      {
        question: "Does Dirty December sell eSIM plans?",
        answer:
          "No. The Saily link leaves this site. Plans, coverage and support stay with Saily.",
      },
      {
        question: "Can I use the same eSIM in Abidjan?",
        answer:
          "Only if the plan you buy lists Côte d’Ivoire. Check Saily’s current country coverage before you travel to Abidjan.",
      },
    ],
  },
  {
    slug: "meilleure-esim-nigeria-ghana-afrique",
    path: "/guides/meilleure-esim-nigeria-ghana-afrique",
    lang: "fr",
    locale: "fr_FR",
    title: "Meilleure eSIM Nigeria, Ghana et Afrique décembre 2026",
    heading: "Meilleure eSIM pour le Nigeria, le Ghana et l’Afrique",
    description:
      "Meilleure eSIM pour le Nigeria, le Ghana et l’Afrique en décembre : préparez vos données avant Lagos, Accra ou Abidjan, puis ouvrez le lien Saily.",
    kicker: "eSIM voyage · Nigeria · Ghana · Afrique · décembre",
    lede: "Une eSIM de voyage permet d’atterrir à Lagos, Accra ou Abidjan avec des données déjà sur le téléphone. Les forfaits restent sur Saily.",
    image: abidjanFest,
    published: "2026-12-28",
    pairPath: "/guides/best-esim-nigeria-ghana-africa-december",
    sections: [
      {
        heading: "Pourquoi préparer une eSIM avant décembre",
        paragraphs: [
          "Les files SIM à l’aéroport sont plus lentes en décembre. Installez l’eSIM en Wi-Fi avant le vol si le téléphone est compatible et désimlocké.",
          "Ce répertoire ne vend pas de forfaits. Vérifiez la couverture, le prix et l’appareil sur Saily avant d’acheter.",
        ],
      },
      {
        heading: "Lien partenaire",
        paragraphs: [
          "Ouvrez le lien libellé [eSIM Saily](/go/saily?from=esim-guide-fr). Nous pouvons percevoir une commission. Voir [Divulgation](/disclosure).",
          "Pour l’argent de voyage, lisez [dépenser GBP, USD ou EUR à Lagos et Accra](/guides/depenser-gbp-usd-eur-lagos-accra) et ouvrez [Wise](/go/wise?from=esim-guide-fr).",
        ],
      },
    ],
    faqs: [
      {
        question: "Quelle est la meilleure eSIM pour le Nigeria et le Ghana en décembre ?",
        answer:
          "Le plus simple est une eSIM de voyage installée avant le vol. Ce site libelle Saily comme partenaire eSIM. Vérifiez la couverture Nigeria et Ghana sur Saily avant d’acheter.",
      },
      {
        question: "Dirty December vend-il des forfaits eSIM ?",
        answer:
          "Non. Le lien Saily quitte ce site. Forfaits, couverture et assistance restent chez Saily.",
      },
    ],
  },
  {
    slug: "spend-gbp-usd-eur-lagos-accra",
    path: "/guides/spend-gbp-usd-eur-lagos-accra",
    lang: "en",
    locale: "en_GB",
    title: "Spend GBP, USD or EUR in Lagos & Accra: Travel Money",
    heading: "How to spend GBP, USD and EUR in Lagos and Accra",
    description:
      "How to spend GBP, USD and EUR in Lagos and Accra: hold USD, GBP and EUR, send money to NGN, and spend abroad where Wise cards are available.",
    kicker: "Travel money · GBP · USD · EUR · Lagos · Accra",
    lede: "Diaspora visitors often arrive with pounds, dollars or euros. Hold USD, GBP and EUR, send money to NGN, and spend abroad where Wise cards are available. Rates stay on Wise.",
    image: accraGate,
    published: "2026-12-28",
    pairPath: "/guides/depenser-gbp-usd-eur-lagos-accra",
    sections: [
      {
        heading: "What Wise does on a Lagos or Accra trip",
        paragraphs: [
          "Wise is a travel-money account. You can hold USD, GBP and EUR, send money to NGN, and spend abroad where Wise cards are available. Wise does not hold naira as a balance on this description: naira is a send-to currency here.",
          "Cards, ATM rules and country availability change. Confirm the current card and cash options on Wise before you fly. This site does not quote live rates.",
        ],
      },
      {
        heading: "A simple December money plan",
        paragraphs: [
          "Keep trip spending money in the currencies you already hold. Convert or send only what you need for local costs. In Lagos, many visitor costs are priced in naira; sending to NGN is the usual path when you need local currency.",
        ],
        bullets: [
          "Hold USD, GBP and EUR in Wise before departure.",
          "Send money to NGN when you need naira for Lagos costs.",
          "Spend abroad with a Wise card where cards are available.",
          "Keep a backup card from your home bank.",
        ],
      },
      {
        heading: "Open the labelled Wise link",
        paragraphs: [
          "Use [Wise travel money](/go/wise?from=money-guide). We may earn a commission if you sign up. See [Disclosure](/disclosure). Pair this with the [eSIM guide](/guides/best-esim-nigeria-ghana-africa-december) and [Saily](/go/saily?from=money-guide).",
          "The [Lagos weekend budget calculator](/lagos/weekend-budget-calculator) estimates a trip in naira, pounds and dollars. It is a planning tool, not a live quote.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I spend GBP, USD or EUR in Lagos and Accra?",
        answer:
          "Hold USD, GBP and EUR, send money to NGN when you need naira, and spend abroad where Wise cards are available. Confirm card and cash options on Wise before you travel.",
      },
      {
        question: "Does Wise hold naira on this guide?",
        answer:
          "No. This guide says you can hold USD, GBP and EUR, send money to NGN, and spend abroad where Wise cards are available.",
      },
      {
        question: "Does Dirty December sell currency or cards?",
        answer:
          "No. The Wise link leaves this site. Rates, fees and card availability stay on Wise.",
      },
    ],
  },
  {
    slug: "depenser-gbp-usd-eur-lagos-accra",
    path: "/guides/depenser-gbp-usd-eur-lagos-accra",
    lang: "fr",
    locale: "fr_FR",
    title: "Dépenser GBP, USD ou EUR à Lagos et Accra 2026",
    heading: "Dépenser des GBP, USD ou EUR à Lagos et Accra",
    description:
      "Comment dépenser GBP, USD et EUR à Lagos et Accra : détenez USD, GBP et EUR, envoyez de l’argent vers le NGN, carte Wise selon disponibilité.",
    kicker: "Argent de voyage · GBP · USD · EUR · Lagos · Accra",
    lede: "Détenez USD, GBP et EUR, envoyez de l’argent vers le NGN, et dépensez à l’étranger là où les cartes Wise sont disponibles. Les taux restent sur Wise.",
    image: accraGate,
    published: "2026-12-28",
    pairPath: "/guides/spend-gbp-usd-eur-lagos-accra",
    sections: [
      {
        heading: "Ce que Wise permet pour Lagos et Accra",
        paragraphs: [
          "Vous pouvez détenir USD, GBP et EUR, envoyer de l’argent vers le NGN, et dépenser à l’étranger là où les cartes Wise sont disponibles. Ce guide ne dit pas que Wise détient un solde en naira.",
          "Vérifiez la carte, les retraits et les pays sur Wise avant le départ. Ce site n’affiche pas de taux en direct.",
        ],
      },
      {
        heading: "Lien partenaire",
        paragraphs: [
          "Ouvrez le lien libellé [Wise](/go/wise?from=money-guide-fr). Nous pouvons percevoir une commission. Voir [Divulgation](/disclosure). Pour la data, lisez le [guide eSIM](/guides/meilleure-esim-nigeria-ghana-afrique) et ouvrez [Saily](/go/saily?from=money-guide-fr).",
        ],
      },
    ],
    faqs: [
      {
        question: "Comment dépenser des GBP, USD ou EUR à Lagos et Accra ?",
        answer:
          "Détenez USD, GBP et EUR, envoyez de l’argent vers le NGN si vous avez besoin de naira, et dépensez à l’étranger là où les cartes Wise sont disponibles.",
      },
      {
        question: "Wise détient-il du naira selon ce guide ?",
        answer:
          "Non. Ce guide indique de détenir USD, GBP et EUR, d’envoyer vers le NGN, et de dépenser à l’étranger selon la disponibilité de la carte Wise.",
      },
    ],
  },
];

export const africaSeoGuidePaths = africaSeoGuides.map((guide) => guide.path);

export function africaSeoGuideBySlug(slug: string) {
  return africaSeoGuides.find((guide) => guide.slug === slug) ?? null;
}

export function africaGuideLanguages(guide: AfricaSeoGuide) {
  if (!guide.pairPath) return undefined;
  const pair = africaSeoGuides.find((item) => item.path === guide.pairPath);
  if (!pair) return undefined;
  const en = guide.lang === "en" ? guide : pair;
  const fr = guide.lang === "fr" ? guide : pair;
  return {
    en: absoluteUrl(en.path),
    fr: absoluteUrl(fr.path),
  };
}
