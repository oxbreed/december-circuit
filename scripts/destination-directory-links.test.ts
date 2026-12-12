import assert from "node:assert/strict";
import { test } from "node:test";
import { destinationDirectoryLinks } from "../app/destination-directory-links";
import { places } from "../app/places";

test("Lagos links to relevant places and filters car rental to Lagos", () => {
  const links = destinationDirectoryLinks(places, { country: "Nigeria", city: "Lagos" });
  assert.deepEqual(links.map((item) => item.label), ["Hotels and stays", "Clubs and nightlife", "Places to visit and practical stops", "Car rental"]);
  const url = new URL(links[3].href, "https://www.dirtydecember.info");
  assert.equal(url.pathname, "/places");
  assert.equal(url.searchParams.get("country"), "Nigeria");
  assert.equal(url.searchParams.get("city"), "Lagos");
  assert.deepEqual(url.searchParams.getAll("category"), ["Car rental"]);
});

test("Cotonou does not show car rental or nightlife if none is on file", () => {
  const links = destinationDirectoryLinks(places, { country: "Benin", city: "Cotonou" });
  assert.deepEqual(links.map((item) => item.label), ["Hotels and stays", "Places to visit and practical stops"]);
  assert.deepEqual(destinationDirectoryLinks([], { country: "Benin" }), []);
});
