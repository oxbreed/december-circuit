/** Only exact venue photographs: previously supplied assets or licensed Wikimedia images.
 * A photograph is not inferred from the venue's category, city or name similarity.
 */
export type PlacePhoto = { src: string; alt: string; credit: string; creditUrl?: string; licenseUrl?: string; changes?: string };

const ccBySa = "https://creativecommons.org/licenses/by-sa/4.0/";
const exactPhotos: Record<string, PlacePhoto> = {
  "tarkwa-bay-beach-lagos": {
    src: "/places/tarkwa-bay.webp",
    alt: "Tarkwa Bay beach front with the Lagos waterfront skyline",
    credit: "Liesel81",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tarkwa_Bay_Beach_Front.jpg",
    licenseUrl: ccBySa, changes: "Resized; cropped for display",
  },
  "lekki-conservation-centre-lagos": {
    src: "/places/lekki-conservation.webp",
    alt: "Canopy walkway in the Lekki Conservation Centre",
    credit: "Liesel81",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Canopy_Walkway_LCC.jpg",
    licenseUrl: ccBySa, changes: "Resized; cropped for display",
  },
  "freedom-park-lagos-lagos": {
    src: "/places/freedom-park.webp",
    alt: "Freedom Park entrance and buildings on Lagos Island",
    credit: "Olusola David, Ayibiowu",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Freedom_Park_At_Lagos,_Island,_Nigeria.jpg",
    licenseUrl: ccBySa, changes: "Resized; cropped for display",
  },
  "la-campagne-tropicana-beach-resort-lagos": {
    src: "/hubs/la-campagne-tropicana-card.webp",
    alt: "Palms, a lagoon jetty and the beach at La Campagne Tropicana",
    credit: "Photo supplied for this site",
  },
  "national-theatre-of-nigeria-lagos": {
    src: "/hubs/national-theatre-lagos-card.webp",
    alt: "The National Theatre in Lagos at night",
    credit: "Photo supplied for this site",
  },
  "bloom-bar-accra": {
    src: "/landmarks/accra-bloombar.jpg",
    alt: "Bloombar in Accra at night",
    credit: "TheBrandmeister",
    licenseUrl: ccBySa, changes: "Cropped for display",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Bloombar.jpg",
  },
  "centre-for-national-culture-kumasi-kumasi": {
    src: "/landmarks/kumasi-cultural-centre.jpg",
    alt: "Culture Centre in Kumasi",
    credit: "Jude Hammond",
    licenseUrl: ccBySa, changes: "Cropped for display",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Culture_Centre_at_Kumasi.jpg",
  },
};
export function placePhotoFor(slug: string): PlacePhoto | undefined {
  return Object.hasOwn(exactPhotos, slug) ? exactPhotos[slug] : undefined;
}
