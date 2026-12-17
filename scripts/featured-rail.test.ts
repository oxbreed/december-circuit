import assert from "node:assert/strict";
import test from "node:test";
import { events } from "../app/events";
import { homeFeatureKeys } from "../app/home-featured";
import {
  featuredRailFrom,
  initialRailCount,
  nextRailCount,
  railIsDateOrdered,
  FEATURED_RAIL_PAGE,
} from "../app/featured-rail";

const beforeTheSeason = new Date("2026-12-10T12:00:00Z");
const during = new Date("2026-12-17T12:00:00Z");

test("previous featured cards stay first, then new shows that have a picture", () => {
  const { top } = featuredRailFrom(events, beforeTheSeason);
  const ids = top.map((card) => card.id);
  assert.deepEqual(ids.slice(0, homeFeatureKeys.length), homeFeatureKeys.map((key) => key.id));
  assert.ok(ids.includes("lojay-the-odyssey-lagos-2026"));
  assert.deepEqual(ids.slice(homeFeatureKeys.length), [
    "lojay-the-odyssey-lagos-2026",
    "fuze-festival",
    "rapperholic",
    "fally-ipupa",
    "promiseland",
  ]);
  for (const id of ["tungba-christmas-2026", "lagbaja-afrojazz-fest", "lil-baby-rhythm-unplugged", "adekunle-gold-greatest-showman", "whip-charm-december-2026", "seyi-vibez-apitainment"]) {
    assert.ok(ids.includes(id), id);
  }
  assert.equal(ids.includes("flytime-fest"), false);
  assert.equal(ids.includes("cavy-fest-lagos"), false);
  assert.equal(ids.includes("swaguu-live"), false);
  assert.equal(ids.filter((id) => id === "afrofuture-residency").length, 1);
  assert.equal(ids.filter((id) => id === "black-sherif-zaama-disco").length, 1);
  assert.equal(top.filter((card) => card.href.includes("future-fest")).length, 2);
  assert.equal(top.every((card) => Boolean(card.poster?.src)), true);
});

test("expired featured nights drop off and imaged extras do not repeat the rail", () => {
  const { top, more } = featuredRailFrom(events, during);
  const ids = top.map((card) => card.id);
  assert.equal(ids.includes("lagos-feat-paris-2026"), false);
  assert.equal(ids.includes("wizkid-live-out-loud"), false);
  assert.equal(ids.includes("tungba-christmas-2026"), true);
  assert.equal(ids.includes("fuze-festival"), true);
  const hrefs = new Set(top.map((card) => card.href));
  assert.equal(more.some((card) => hrefs.has(card.href)), false);
  assert.equal(more.every((card) => Boolean(card.poster?.src)), true);
  assert.equal(railIsDateOrdered(more), true);
  assert.equal(more.some((card) => card.artist.startsWith("Flytime Circle")), false);
});

test("show more finishes the featured cards before adding a page of extras", () => {
  const top = 10;
  const total = 23;
  const first = initialRailCount(top, total);
  assert.equal(first, FEATURED_RAIL_PAGE);
  const second = nextRailCount(first, top, total);
  const third = nextRailCount(second, top, total);
  const fourth = nextRailCount(third, top, total);
  assert.deepEqual([first, second, third, fourth], [4, 8, 10, 14]);
  assert.equal(nextRailCount(total, top, total), first);
});
