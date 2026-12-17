import assert from "node:assert/strict";
import test from "node:test";
import { events } from "../app/events";
import {
  featuredRailFrom,
  initialRailCount,
  nextRailCount,
  railIsDateOrdered,
  FEATURED_RAIL_PAGE,
} from "../app/featured-rail";

const during = new Date("2026-12-17T12:00:00Z");
const afterFutureFest = new Date("2026-12-21T00:00:00Z");

test("top ten stay in editorial order and skip expired or colliding rows", () => {
  const { top } = featuredRailFrom(events, during);
  assert.deepEqual(top.map((card) => card.id), [
    "flytime-fest",
    "afrofuture-residency",
    "fuze-festival",
    "rapperholic",
    "fally-ipupa",
    "promiseland",
    "future-fest",
    "cavy-fest-lagos",
    "swaguu-live",
    "zaama-disco",
  ]);
  assert.equal(new Set(top.map((card) => card.href)).size, top.length);
  const later = featuredRailFrom(events, afterFutureFest).top.map((card) => card.id);
  assert.deepEqual(later, [
    "flytime-fest",
    "afrofuture-residency",
    "rapperholic",
    "fally-ipupa",
    "promiseland",
    "cavy-fest-lagos",
    "swaguu-live",
  ]);
});

test("extras are the other upcoming events, in date order, with none of the top ten", () => {
  const { top, more } = featuredRailFrom(events, during);
  const topHrefs = new Set(top.map((card) => card.href));
  assert.ok(more.length > 0);
  assert.equal(more.some((card) => topHrefs.has(card.href)), false);
  assert.equal(railIsDateOrdered(more), true);
  assert.equal(more.some((card) => card.artist.startsWith("Flytime Circle")), true);
});

test("show more finishes the top ten before adding a page of extras", () => {
  const top = 10;
  const total = 23;
  const first = initialRailCount(top, total);
  assert.equal(first, FEATURED_RAIL_PAGE);
  const second = nextRailCount(first, top, total);
  const third = nextRailCount(second, top, total);
  const fourth = nextRailCount(third, top, total);
  assert.deepEqual([first, second, third, fourth], [4, 8, 10, 14]);
  assert.equal(nextRailCount(total, top, total), first);
  assert.equal(initialRailCount(2, 9), 2);
  assert.equal(nextRailCount(2, 2, 9), 6);
});
