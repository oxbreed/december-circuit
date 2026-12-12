import { dakarHeritageGuide } from "./city-itineraries";
import { absoluteUrl } from "./site";

export type GuideLang = "en" | "fr";
type Copy = {
  title: string; description: string; plan: string;
  stops: readonly { title: string; text: string }[];
};
type Pair = {
  city: string; citySlug: string; country: string; locale: string;
  nearby?: boolean;
  advisory?: { url: string; en: string; fr: string; withholdTripLinks?: boolean };
  en: string; fr: string; sources: readonly { label: string; url: string }[];
  copy: Record<GuideLang, Copy>;
};

export const bilingualGuides: readonly Pair[] = [
  {
    city: "Dakar", citySlug: "dakar", country: "Senegal", locale: "fr_SN", en: "dakar-heritage-guide", fr: "dakar-parcours-memoire",
    sources: dakarHeritageGuide.stops.map(({ name, source }) => ({ label: name.replace(/^(Commencer au |Poursuivre à la )/, ""), url: source })),
    copy: {
      en: { title: "Dakar: A route through African memory", description: "Two visits in Dakar that connect African history and the diaspora: the Museum of Black Civilisations and the Place du Souvenir Africain.", plan: "If you are returning to Senegal to see family, pick one exhibition to share with them before visiting the memorial. Leave time to get between the two stops, and confirm access with the venues before setting out.", stops: [{ title: "Museum of Black Civilisations", text: "Start here for broader context on the history of African societies. If you are with children or first-time visitors, choose one exhibition rather than trying to see everything." }, { title: "Place du Souvenir Africain", text: "Continue to this place of commemoration for notable figures from Africa and its diasporas. Check the programme before travelling if you want to attend an exhibition or talk." }] },
      fr: { title: dakarHeritageGuide.title, description: dakarHeritageGuide.description, plan: "Si vous revenez voir vos proches, choisissez une exposition à découvrir ensemble. Prévoyez du temps pour le déplacement et vérifiez les conditions d’accès avant de partir.", stops: dakarHeritageGuide.stops.map(({ name, advice }) => ({ title: name, text: advice })) },
    },
  },
  {
    city: "Abidjan", citySlug: "abidjan", country: "Côte d’Ivoire", locale: "fr_CI", en: "abidjan-banco-grand-bassam", fr: "abidjan-banco-grand-bassam-fr",
    sources: [{ label: "Office ivoirien des parcs et réserves", url: "https://oipr-ci.org/parc-national-du-banco/" }, { label: "UNESCO · Grand-Bassam", url: "https://whc.unesco.org/fr/list/1322" }],
    copy: {
      en: { title: "From Abidjan: Banco National Park and Grand-Bassam", description: "Plan two different outings from Abidjan: a forest visit at Banco National Park and a heritage visit in historic Grand-Bassam.", plan: "If you only have one free morning, choose the park or the historic town instead of rushing both. Keep Grand-Bassam as a separate trip, and check transport for your return to Abidjan before you leave.", stops: [{ title: "A forest outing at Banco National Park", text: "Use the park authority’s visitor information to choose an entrance and confirm what is open. Ask about guided visits if this is your first time in the park." }, { title: "A heritage outing in Grand-Bassam", text: "Start with UNESCO’s description of the historic town so you know what to look for. Leave time for the architecture rather than treating the town only as a beach stop." }] },
      fr: { title: "Depuis Abidjan : parc du Banco et Grand-Bassam", description: "Deux sorties au départ d’Abidjan : une visite en forêt au parc national du Banco et une découverte du patrimoine de Grand-Bassam.", plan: "Si vous n’avez qu’une matinée, choisissez l’un des deux sites. Gardez Grand-Bassam pour une sortie à part et prévoyez votre retour à Abidjan avant de partir.", stops: [{ title: "Une sortie en forêt au parc national du Banco", text: "Consultez les informations de l’office du parc pour choisir votre entrée et confirmer les accès. Renseignez-vous sur les visites guidées si vous découvrez le parc." }, { title: "Une visite patrimoniale à Grand-Bassam", text: "Lisez la présentation de la ville historique par l’UNESCO avant votre visite. Prenez le temps d’observer son architecture au lieu de limiter la sortie à la plage." }] },
    },
  },
  {
    city: "Cotonou", citySlug: "cotonou", country: "Benin", locale: "fr_BJ", en: "cotonou-ouidah-first-visit", fr: "cotonou-ouidah-premiere-visite",
    sources: [
      { label: "Gouvernement du Bénin · Cotonou", url: "https://www.gouv.bj/article/1066/destination-benin---cotonou--poumon-economique--pole-cosmopolite-vitrine-benin/" },
      { label: "Gouvernement du Bénin · Ouidah", url: "https://www.gouv.bj/article/1055/destination-benin---ouidah-terre-hxueda--ville-vocation-historique--culturelle--cultuelle-touristique/" },
    ],
    copy: {
      en: { title: "First visit to Benin: Cotonou and Ouidah", description: "Use Cotonou as your base and make time for a separate heritage visit to Ouidah, with official Beninese sources for both stops.", plan: "If you’re visiting family or arriving after a long flight, keep your first day flexible. Make Ouidah a separate outing and confirm transport both ways before you leave.", stops: [{ title: "Start in Cotonou", text: "Use Dirty December’s city listings to choose a place to stay and nearby stops. The official overview helps you get your bearings without trying to explore the whole city at once." }, { title: "Set aside time for Ouidah", text: "Read Benin’s introduction to Ouidah and the history of the slave trade before visiting its memorial sites. Allow time to take in the history, and confirm current access locally." }] },
      fr: { title: "Premier séjour au Bénin : Cotonou et Ouidah", description: "Prenez Cotonou comme point de départ et prévoyez une sortie patrimoniale à Ouidah, avec les sources officielles béninoises pour préparer les deux étapes.", plan: "Si vous rendez visite à vos proches ou arrivez d’un long vol, gardez une première journée souple. Prévoyez une sortie à part pour Ouidah et confirmez le transport aller-retour.", stops: [{ title: "Commencez à Cotonou", text: "Utilisez les adresses de Dirty December pour trouver un hébergement et des lieux proches. La présentation officielle vous aide à prendre vos repères sans chercher à tout voir d’un coup." }, { title: "Prenez le temps de découvrir Ouidah", text: "Lisez la présentation du Bénin sur Ouidah et l’histoire de la traite avant de visiter les lieux de mémoire. Prévoyez du temps sur place et vérifiez les conditions d’accès." }] },
    },
  },
  {
    city: "Lomé", citySlug: "lome", country: "Togo", locale: "fr_TG", en: "lome-arts-and-history", fr: "lome-art-et-histoire",
    sources: [{ label: "Togo Tourisme · Palais de Lomé", url: "https://togotourisme.tg/site/palais-de-lome/" }, { label: "Togo Tourisme · Musée national", url: "https://togotourisme.tg/site/le-musee-national/" }],
    copy: {
      en: { title: "Lomé: An arts and history day", description: "Build a year-round visit to Lomé around the Palais de Lomé and the National Museum, with official visitor sources.", plan: "If you only have part of a day, choose the Palais for art or the museum for historical collections. Check the programme and access separately before planning the other stop.", stops: [{ title: "Start with the Palais de Lomé", text: "Check the current programme at the former governors’ palace, now a cultural centre. Pick an exhibition rather than assuming the same show is on every week." }, { title: "Visit the National Museum", text: "Use the tourism board’s museum entry to plan a second stop focused on Togolese cultural history. Confirm opening and admission before travelling." }] },
      fr: { title: "Lomé : une journée entre art et histoire", description: "Préparez une visite de Lomé toute l’année autour du Palais de Lomé et du Musée national, avec les sources touristiques officielles.", plan: "Si vous n’avez qu’une partie de la journée, privilégiez le Palais pour l’art ou le musée pour les collections historiques. Vérifiez le programme et les conditions d’accès de chaque lieu.", stops: [{ title: "Commencez par le Palais de Lomé", text: "Consultez le programme de l’ancien palais des gouverneurs, aujourd’hui centre culturel. Choisissez une exposition plutôt que de supposer que le programme reste le même chaque semaine." }, { title: "Visitez le Musée national", text: "Consultez la fiche de l’office de tourisme pour préparer une deuxième étape consacrée à l’histoire culturelle togolaise. Confirmez les horaires et l’accès avant de partir." }] },
    },
  },
  {
    city: "Niger", citySlug: "", country: "Niger", locale: "fr_NE", en: "niger-heritage-and-travel-advice", fr: "niger-patrimoine-et-conseils",
    advisory: { url: "https://www.gov.uk/foreign-travel-advice/niger/warnings-and-insurance", withholdTripLinks: true,
      en: "The UK Foreign, Commonwealth & Development Office currently advises against all travel to Niger. Advice checked 12 December 2026; read the latest advice from your own government.",
      fr: "Le ministère britannique des Affaires étrangères déconseille actuellement tout voyage au Niger. Avis consulté le 12 décembre 2026 : vérifiez les recommandations à jour de votre propre gouvernement." },
    sources: [{ label: "UNESCO · Agadez", url: "https://whc.unesco.org/fr/list/1268" }, { label: "UNESCO · Niger", url: "https://whc.unesco.org/fr/etatsparties/ne" }],
    copy: {
      en: { title: "Niger: Heritage and travel advice", description: "Learn about the historic centre of Agadez and Niger’s World Heritage records. This is a cultural reference, not an itinerary or booking guide.", plan: "Use UNESCO’s site descriptions and photos to learn about the area. Do not use this page to make a trip or booking decision.", stops: [{ title: "Historic Centre of Agadez", text: "UNESCO inscribed the historic centre for its earthen architecture and its role as a crossroads on trans-Saharan routes. Read the description for the significance of its street plan and buildings." }, { title: "More of Niger’s heritage", text: "The country record groups the sites that UNESCO lists and those on its tentative list. Use it to distinguish an inscribed site from a proposal." }] },
      fr: { title: "Niger : patrimoine et conseils aux voyageurs", description: "Découvrez le centre historique d’Agadez et les fiches du patrimoine mondial du Niger. Cette page est une ressource culturelle, sans itinéraire ni réservation.", plan: "Les descriptions et photographies de l’UNESCO permettent de découvrir les lieux à distance. N’utilisez pas cette page pour prendre une décision de voyage ou de réservation.", stops: [{ title: "Centre historique d’Agadez", text: "L’UNESCO a inscrit le centre historique pour son architecture de terre et son rôle de carrefour sur les routes transsahariennes. La fiche explique l’importance du plan des rues et des édifices." }, { title: "Autres sites du patrimoine nigérien", text: "La fiche du pays regroupe les sites inscrits et ceux de la liste indicative. Consultez-la pour distinguer une inscription d’une candidature." }] },
    },
  },
  {
    city: "Banjul", citySlug: "banjul", country: "The Gambia", locale: "fr_FR", en: "banjul-gambia-river-heritage", fr: "banjul-patrimoine-du-fleuve-gambie",
    sources: [{ label: "Government of The Gambia · Tourist Information", url: "https://gambia.gov.gm/tourist-information/" }, { label: "UNESCO · Kunta Kinteh Island", url: "https://whc.unesco.org/en/list/761" }],
    copy: {
      en: { title: "Banjul and the heritage of the Gambia River", description: "Use Banjul as a starting point for learning about the Gambia River and the places associated with Kunta Kinteh Island.", plan: "Keep Banjul and any river outing separate in your plans. Before considering a river trip, confirm access, the operator and the return arrangements. Check current travel advice separately.", stops: [{ title: "Get your bearings in Banjul", text: "Start with the government’s visitor information and the Banjul listings for places already on file. If you are returning to see relatives, choose a local stop first rather than planning a full day around transport." }, { title: "Understand Kunta Kinteh Island and its related sites", text: "UNESCO describes a group of sites connected by the river, including places associated with the transatlantic slave trade. Read the full site description before choosing what to learn about or visit." }] },
      fr: { title: "Banjul et le patrimoine du fleuve Gambie", description: "Prenez Banjul comme point de départ pour découvrir l’histoire du fleuve Gambie et les sites associés à l’île Kunta Kinteh.", plan: "Séparez la découverte de Banjul d’une éventuelle sortie sur le fleuve. Confirmez l’accès, le prestataire et le retour avant tout déplacement sur le fleuve. Vérifiez également les conseils aux voyageurs.", stops: [{ title: "Prendre ses repères à Banjul", text: "Commencez par les informations du gouvernement et les adresses déjà répertoriées à Banjul. Si vous rendez visite à vos proches, choisissez d’abord un lieu à proximité plutôt que de prévoir une journée entière de déplacements." }, { title: "Comprendre l’île Kunta Kinteh et les sites associés", text: "L’UNESCO présente plusieurs sites reliés par le fleuve, notamment des lieux associés à la traite transatlantique. Lisez la fiche complète avant de choisir les lieux à étudier ou à visiter." }] },
    },
  },
  {
    city: "Douala", citySlug: "douala", country: "Cameroon", locale: "fr_CM", nearby: true, en: "douala-maritime-heritage", fr: "douala-patrimoine-maritime",
    advisory: { url: "https://www.gov.uk/foreign-travel-advice/cameroon", en: "Travel advice varies across Cameroon. Check advice for your destination and route before you make plans.", fr: "Les conseils aux voyageurs varient selon les régions du Cameroun. Vérifiez les recommandations pour votre destination et votre trajet avant de vous organiser." },
    sources: [{ label: "Musée Maritime de Douala", url: "https://museemaritime.cm/en/presentation/" }, { label: "Musée Maritime de Douala · Informations pratiques", url: "https://museemaritime.cm/fr_fr/infos-pratiques/" }],
    copy: {
      en: { title: "Douala: A maritime heritage visit", description: "Start with Douala’s Maritime Museum and use the city directory for nearby listings. Cameroon is covered as a neighbour in Central Africa.", plan: "Use the museum’s own visitor information to confirm opening, admission and access. Keep this a Douala-focused visit instead of adding a long intercity journey to a short stay.", stops: [{ title: "Start at Douala’s Maritime Museum", text: "The museum introduces Cameroon’s maritime history and the role of its coast and ports. Pick one theme to explore with family or newcomers rather than trying to cover every display." }, { title: "Use the museum’s own practical information", text: "Confirm how to get there and what is open, then use the Douala directory to plan the rest of your day around the same city." }] },
      fr: { title: "Douala : une visite autour du patrimoine maritime", description: "Commencez au Musée Maritime de Douala, puis consultez les adresses répertoriées dans la ville. Le Cameroun figure comme destination voisine en Afrique centrale.", plan: "Vérifiez les horaires, l’entrée et l’accès auprès du musée. Pour un court séjour, privilégiez Douala plutôt que d’ajouter un long trajet entre deux villes.", stops: [{ title: "Commencer au Musée Maritime de Douala", text: "Le musée présente l’histoire maritime du Cameroun et le rôle de son littoral et de ses ports. Choisissez un thème à explorer avec vos proches plutôt que d’essayer de voir toute la collection." }, { title: "Consulter les informations pratiques du musée", text: "Vérifiez le trajet et les espaces ouverts, puis utilisez le répertoire de Douala pour préparer le reste de la journée dans la même ville." }] },
    },
  },

];

export const guidePath = (pair: Pair, lang: GuideLang) => `/guides/${pair[lang]}`;
export const bilingualGuidePaths = bilingualGuides.flatMap(pair => (["en", "fr"] as const).map(lang => guidePath(pair, lang)));
export function guideLanguageLinks(pair: Pair) {
  return { en: absoluteUrl(guidePath(pair, "en")), fr: absoluteUrl(guidePath(pair, "fr")) };
}
export function guideBySlug(slug: string) {
  for (const pair of bilingualGuides) {
    if (pair.en === slug) return { pair, lang: "en" as const };
    if (pair.fr === slug) return { pair, lang: "fr" as const };
  }
  return null;
}
