import assert from "node:assert/strict";
import { test } from "node:test";
import { dakarHeritageGuide, heritageItineraries, heritageItineraryFor, heritageItineraryHref } from "../app/city-itineraries";

test("only Lagos and Accra feature authored itineraries with stable in-page links", () => {
  assert.deepEqual(heritageItineraries.map(heritageItineraryHref), [
    "/cities/lagos#heritage-itinerary",
    "/cities/accra#heritage-itinerary",
  ]);
  assert.equal(heritageItineraryFor("lagos")?.citySlug, "lagos");
  assert.equal(heritageItineraryFor("accra")?.citySlug, "accra");
  assert.equal(heritageItineraryFor("dakar"), undefined);
});

test("each stop carries an official visit link and each itinerary has a source check date", () => {
  const officialHosts = [
    "www.jrandlecentre.com",
    "www.freedomparklagos.com",
    "knmp.gov.gh",
    "gmmb.gov.gh",
  ];
  for (const itinerary of heritageItineraries) {
    assert.match(itinerary.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(itinerary.stops.length, 2);
    for (const stop of itinerary.stops) {
      const url = new URL(stop.source);
      assert.equal(url.protocol, "https:");
      assert.ok(officialHosts.includes(url.hostname));
      assert.ok(stop.sourceLabel.length > 0);
    }
  }
});

test("Dakar has an independent French guide with sourced stops", () => {
  assert.equal(dakarHeritageGuide.cityPath, "/cities/dakar");
  assert.equal(dakarHeritageGuide.path, "/guides/dakar-parcours-memoire");
  assert.deepEqual(dakarHeritageGuide.stops.map(({ source }) => new URL(source).hostname),
    ["www.vie-publique.sn", "aps.sn"]);
});
