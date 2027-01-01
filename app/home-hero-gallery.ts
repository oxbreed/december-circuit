export const NEW_YEAR_START = Date.parse("2027-01-01T00:00:00Z");
export const NEW_YEAR_END = Date.parse("2027-01-08T00:00:00Z");
const DAY = 86_400_000;
const bySa = "https://creativecommons.org/licenses/by-sa/4.0/";

export type HeroPhoto = {
  src: string; label: string; alt: string;
  credit?: string; creditUrl?: string; licenseUrl?: string; changes?: string;
};

export const heroGallery: readonly HeroPhoto[] = [
  {
    src: "/landmarks/victoria-island-night.jpg", label: "Victoria Island, Lagos",
    alt: "Victoria Island, Lagos, lit up at night", credit: "Diadem Imagery",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Night_Scene_Monument_In_Victoria_Island,_Lagos_(1).jpg",
    licenseUrl: bySa, changes: "Cropped for display",
  },
  { src: "/hubs/lekki-link-bridge-card.webp", label: "Lekki–Ikoyi Link Bridge, Lagos",
    alt: "The illuminated Lekki–Ikoyi Link Bridge reflected in the Lagos lagoon" },
  { src: "/hubs/black-star-gate-card.webp", label: "Black Star Gate, Accra",
    alt: "Black Star Gate in Accra, with the star and the words Freedom and Justice" },
  { src: "/hubs/abuja-city-gate-card.webp", label: "Abuja City Gate",
    alt: "Abuja City Gate illuminated at night, with the You Are Welcome sign" },
  {
    src: "/places/tarkwa-bay.webp", label: "Tarkwa Bay, Lagos",
    alt: "Tarkwa Bay Beach near Lagos harbour", credit: "Liesel81",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tarkwa_Bay_Beach_Front.jpg",
    licenseUrl: bySa, changes: "Resized; cropped for display",
  },
  { src: "/hubs/ikoyi-lagos-aerial-card.webp", label: "Ikoyi, Lagos",
    alt: "Aerial view of Ikoyi and the Lagos lagoon" },
] as const;

// -1 is the temporary greeting; January 8 restores original Lagos photo.
// The daily default changes only once per UTC day; no autoplay animation.
export function heroMode(now: number = Date.now()): number {
  if (now >= NEW_YEAR_START && now < NEW_YEAR_END) return -1;
  if (now < NEW_YEAR_END) return 0;
  return Math.floor((now - NEW_YEAR_END) / DAY);
}

export function photoIndex(day: number, delta = 0): number {
  return ((Math.max(0, day) + delta) % heroGallery.length + heroGallery.length) % heroGallery.length;
}
