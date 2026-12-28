type HeritageItinerary = {
  citySlug: string;
  title: string;
  summary: string;
  checked: string;
  stops: readonly { name: string; advice: string; source: string; sourceLabel: string }[];
  beforeYouGo: string;
};

export const heritageItineraries = [
  {
    citySlug: "lagos",
    title: "A heritage day on Lagos Island",
    summary: "If you are visiting family in Lagos or returning after a long time away, set aside part of a day for Onikan and nearby Freedom Park. Start with Yorùbá history and finish at a former colonial prison that now hosts art and cultural events.",
    checked: "2026-12-12",
    stops: [
      {
        name: "Start at the J. Randle Centre",
        advice: "Begin at the centre on Onikan Roundabout. Its exhibitions give you a way into Yorùbá history and culture before you explore further. Use the centre’s own ticket page to confirm access and booking for your date.",
        source: "https://www.jrandlecentre.com/tickets/",
        sourceLabel: "J. Randle Centre tickets",
      },
      {
        name: "Continue to Freedom Park",
        advice: "Head to 1 Hospital Road for a different part of Lagos Island’s history. The former prison is now a cultural venue. If you are going for a performance rather than a general visit, check the park’s programme before setting out.",
        source: "https://www.freedomparklagos.com/visit.php",
        sourceLabel: "Freedom Park visitor information",
      },
    ],
    beforeYouGo: "Keep both stops on Lagos Island instead of adding a cross-city stop to the same morning. Check the two venues separately before travelling, especially on public holidays or when a special event is on.",
  },
  {
    citySlug: "accra",
    title: "A half-day of Ghanaian history in Accra",
    summary: "Make time for two stops in central Accra between family visits or before meeting friends. The memorial park tells the story of Ghana’s first president; the National Museum takes you beyond the independence era into the country’s wider material and cultural history.",
    checked: "2026-12-12",
    stops: [
      {
        name: "Start at Kwame Nkrumah Memorial Park",
        advice: "Begin at the park on High Street for the mausoleum and museum. If you are travelling with relatives, use the park’s official visitor information to check the right admission category for each person.",
        source: "https://knmp.gov.gh/visiting-hours-rates/",
        sourceLabel: "Kwame Nkrumah Memorial Park visitor information",
      },
      {
        name: "Continue to the National Museum",
        advice: "Go to 2 Barnes Road in Adabraka for the Ghana Museums and Monuments Board’s National Museum. Set aside time for the collections rather than treating it as a photo stop. Check the Board’s site before travelling for visit arrangements.",
        source: "https://gmmb.gov.gh/national-museum-of-ghana/",
        sourceLabel: "Ghana Museums and Monuments Board visitor information",
      },
    ],
    beforeYouGo: "Plan how you will get between the two stops before setting out. Review both official sources on the day; hours, entry charges and group arrangements can change.",
  },
] as const satisfies readonly HeritageItinerary[];

export function heritageItineraryFor(slug: string) {
  return heritageItineraries.find((itinerary) => itinerary.citySlug === slug);
}

export function heritageItineraryHref(itinerary: HeritageItinerary) {
  if (itinerary.citySlug === "lagos") return "/lagos#heritage-itinerary";
  if (itinerary.citySlug === "accra") return "/accra#heritage-itinerary";
  return `/cities/${itinerary.citySlug}#heritage-itinerary`;
}

export const dakarHeritageGuide = {
  path: "/guides/dakar-parcours-memoire",
  cityPath: "/cities/dakar",
  title: "Dakar : un parcours sur les traces de la mémoire africaine",
  description: "Deux étapes à Dakar pour découvrir l’histoire des sociétés africaines et de leurs diasporas, du Musée des Civilisations noires à la Place du Souvenir Africain.",
  checked: "2026-12-12",
  stops: [
    {
      name: "Commencer au Musée des Civilisations noires",
      advice: "Commencez au musée pour replacer l’histoire des sociétés africaines dans une perspective plus large avant d’aborder les mémoires de la diaspora. Si vous venez avec vos enfants ou des proches qui découvrent Dakar, choisissez une exposition à approfondir plutôt que de chercher à tout voir. Vérifiez auprès du musée les conditions de visite et les possibilités de réservation.",
      source: "https://www.vie-publique.sn/etat-senegal/musee-des-civilisations-noires",
      sourceLabel: "Présentation du musée sur Vie-Publique Sénégal",
    },
    {
      name: "Poursuivre à la Place du Souvenir Africain",
      advice: "Prenez ensuite le temps de découvrir cet espace de commémoration des grandes figures de l’Afrique et de la diaspora. Le programme ne se limite pas aux monuments : l’institution organise aussi des expositions et des rencontres autour du panafricanisme. Vérifiez sur place les horaires et la programmation avant de vous déplacer.",
      source: "https://aps.sn/mame-coumba-diop-annonce-la-rehabilitation-de-trois-sites-symboliques-et-historiques-avant-les-joj-dakar-2026-dont-le-monument-de-la-renaissance-africaine/",
      sourceLabel: "Agence de presse sénégalaise : contexte sur la Place du Souvenir",
    },
  ],
} as const;
