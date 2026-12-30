import assert from "node:assert/strict";
import test from "node:test";
import { citiesOnFile, cityBySlug } from "../app/cities";
import { countriesOnFile } from "../app/countries";
import { categoryIndex, categoryIndexBySlug } from "../app/explore-categories";
import { placesOnFile, placeRecordFor } from "../app/place-catalog";
import { searchDirectory } from "../app/search";
import { mapMarkersOnFile } from "../app/map-markers";
import type { Place } from "../app/places";

const fixture: Place[] = [
  {name:"Restaurant Karé", city:"Cotonou", country:"Benin", category:"Restaurants", url:"https://example.com/kare", slug:"restaurant-kare-cotonou", area:"Cadjehoun", detail:"Test listing", checked:"30 Dec 2026"},
  {name:"Libassa Ecolodge", city:"Marshall", country:"Liberia", category:"Beach resorts", url:"https://example.com/libassa", slug:"libassa-ecolodge-marshall", area:"Marshall Highway", detail:"Test listing", checked:"30 Dec 2026"},
];
const live = placesOnFile(fixture);
test("CMS-only listings are searchable by accent-free name and canonical slug", () => {
  const result=searchDirectory("restaurant kare",12,[],live);
  assert.ok(result.some(hit=>hit.href==="/place/restaurant-kare-cotonou"));
  assert.ok(searchDirectory("Libassa",12,[],live).some(hit=>hit.href==="/place/libassa-ecolodge-marshall"));
  assert.ok(!searchDirectory("Libassa",12,[],[]).some(hit=>hit.kind==="place"));
  assert.equal(placeRecordFor(live[0])?.slug,"restaurant-kare-cotonou");
});
test("category counts, city and country builders use exactly supplied live places", () => {
  assert.equal(categoryIndexBySlug("restaurants",live)?.count,1);
  assert.equal(categoryIndex(live).find(c=>c.slug==="beach-resorts")?.count,1);
  assert.equal(cityBySlug("marshall",[],live)?.places[0].slug,"libassa-ecolodge-marshall");
  assert.equal(countriesOnFile([],live).find(c=>c.slug==="benin")?.placeCount,1);
  assert.equal(citiesOnFile([],[]).length,0);
  assert.equal(categoryIndexBySlug("restaurants",[])?.count,0);
});
test("map does not invent coordinates for CMS-only places", () => {
  assert.equal(mapMarkersOnFile([],live).length,0);
});
test("live records preserve the same duplicate-slug rules as seed records", () => {
  const dup=[fixture[0],{...fixture[0],country:"Test country"}];
  const rows=placesOnFile(dup);
  assert.notEqual(rows[0].slug,rows[1].slug);
  assert.ok(rows[1].slug.includes("test-country"));
});

test("French and English heritage guides are searchable", () => {
  assert.ok(searchDirectory("Dakar parcours mémoire",24,[],[]).some(hit=>hit.href==="/guides/dakar-parcours-memoire"));
  assert.ok(searchDirectory("Lagos Island heritage day",24,[],[]).some(hit=>hit.href==="/lagos#heritage-itinerary"));
  assert.ok(searchDirectory("Accra Ghanaian history",24,[],[]).some(hit=>hit.href==="/accra#heritage-itinerary"));
});
