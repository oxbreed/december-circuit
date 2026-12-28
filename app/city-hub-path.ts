/** Canonical city hub paths. Lagos, Accra and Abuja live on dedicated hubs. */
export function cityHubPath(citySlug: string) {
  if (citySlug === "lagos") return "/lagos";
  if (citySlug === "accra") return "/accra";
  if (citySlug === "abuja") return "/abuja";
  return `/cities/${citySlug}`;
}

export function cityHubPathForName(city: string) {
  const slug = city
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cityHubPath(slug);
}
