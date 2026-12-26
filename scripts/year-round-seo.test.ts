import assert from "node:assert/strict";
import test from "node:test";
import { inDettyDecember2026 } from "../app/event-dates";
import { cityBySlug, cityDescription } from "../app/cities";
test("December calendar accepts cross-year festivals and excludes the rest of 2027", () => {
  assert.equal(inDettyDecember2026("11 December"), true);
  assert.equal(inDettyDecember2026("26 December 2026 to 3 January 2027"), true);
  assert.equal(inDettyDecember2026("2027-07-15"), false);
  assert.equal(inDettyDecember2026("31 November"), false);
});
test("city descriptions are year-round and do not claim missing events", () => {
  const lagos = cityBySlug("lagos")!;
  assert.match(cityDescription(lagos), /Plan a trip to Lagos, Nigeria/);
  assert.doesNotMatch(cityDescription(lagos), /2026|Detty December/);
  assert.match(cityDescription({ ...lagos, events: [] }), /No upcoming events are confirmed/);
});

import { staticSeo, TITLE_MIN, TITLE_MAX, DESC_MIN, DESC_MAX } from "../app/seo";
import { defaultDescription, pageMetadata } from "../app/site";

test("home and season snippets serve distinct evergreen and December intents", () => {
  const home = staticSeo["/"];
  const season = staticSeo["/detty-december"];
  assert.match(home.title, /^Dirty December \|/);
  assert.match(home.title, /Detty December.*West Africa Travel/);
  assert.match(home.description, /year-round city guides/);
  assert.match(season.title, /^Detty December 2026:/);
  assert.match(season.description, /dates, confirmed events in Nigeria and Ghana/);
  assert.notEqual(home.title, season.title);
  for (const snippet of [home, season]) {
    assert.ok(snippet.title.length >= TITLE_MIN && snippet.title.length <= TITLE_MAX);
    assert.ok(snippet.description.length >= DESC_MIN && snippet.description.length <= DESC_MAX);
  }
  assert.equal(defaultDescription, home.description);
  assert.deepEqual(pageMetadata({ title: "fallback", description: "fallback", path: "/" }).title, { absolute: home.title });
  assert.deepEqual(pageMetadata({ title: "fallback", description: "fallback", path: "/detty-december" }).alternates, { canonical: "/detty-december" });
});
