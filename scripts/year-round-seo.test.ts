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
  assert.match(cityDescription(lagos), /Lagos, Nigeria/);
  assert.match(cityDescription(lagos), /upcoming events?/);
  assert.doesNotMatch(cityDescription(lagos), /Detty December 2026/);
  assert.match(cityDescription({ ...lagos, events: [] }), /No upcoming events are confirmed/);
  assert.doesNotMatch(cityDescription({ ...lagos, events: [] }), /2026|Detty December/);
});

import { staticSeo, TITLE_MIN, TITLE_MAX, DESC_MIN, DESC_MAX } from "../app/seo";
import { defaultDescription, pageMetadata } from "../app/site";

test("home and season snippets serve distinct evergreen and December intents", () => {
  const home = staticSeo["/"];
  const season = staticSeo["/detty-december"];
  assert.match(home.title, /^Dirty December/);
  assert.doesNotMatch(home.title, /2026/);
  assert.match(home.title, /Detty December & West Africa Travel Guide/);
  assert.match(home.description, /Lagos, Accra, Abuja, Abidjan/);
  assert.match(home.description, /all year/);
  assert.match(season.title, /^Detty December 2026/);
  assert.match(season.description, /Nigeria, Ghana and Côte d’Ivoire/);
  assert.notEqual(home.title, season.title);
  for (const snippet of [home, season]) {
    assert.ok(snippet.title.length >= TITLE_MIN && snippet.title.length <= TITLE_MAX);
    assert.ok(snippet.description.length >= DESC_MIN && snippet.description.length <= DESC_MAX);
  }
  assert.equal(defaultDescription, home.description);
  assert.deepEqual(pageMetadata({ title: "fallback", description: "fallback", path: "/" }).title, { absolute: home.title });
  assert.deepEqual(pageMetadata({ title: "fallback", description: "fallback", path: "/detty-december" }).alternates, { canonical: "/detty-december" });
});

test("year-round Lagos snippets stay in the fitted title and description range", () => {
  for (const path of [
    "/lagos",
    "/lagos/affordable-restaurants-jollof",
    "/lagos/beach-resorts-weekend-getaways",
    "/lagos/birthday-date-night-hangouts",
    "/lagos/weekend-budget-calculator",
    "/lagos/victoria-island",
    "/lagos/ikoyi",
    "/lagos/lekki",
    "/lagos/mainland",
    "/accra",
    "/abuja",
  ]) {
    const snippet = staticSeo[path];
    assert.ok(snippet, path);
    assert.ok(snippet.title.length >= TITLE_MIN && snippet.title.length <= TITLE_MAX, snippet.title);
    assert.ok(
      snippet.description.length >= DESC_MIN && snippet.description.length <= DESC_MAX,
      `${path} ${snippet.description.length}`,
    );
  }
});
