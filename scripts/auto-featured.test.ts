import assert from "node:assert/strict";
import test from "node:test";
import { selectAutoFeatured } from "../app/auto-featured";
import type { CircuitEvent } from "../app/events";

const now = new Date("2026-12-08T10:00:00Z");
const href = (id: string) => "/events/" + id;
function event(slug: string, when: string, overrides: Partial<CircuitEvent> = {}): CircuitEvent {
  return {
    slug, region: "Lagos", when, summary: slug + ". A live show.", venue: "Verified hall",
    url: "https://example.com/show", timeZone: "Africa/Lagos",
    poster: { src: "/landmarks/show.webp", alt: "Show", credit: "Promoter", width: 600, height: 800 },
    autoFeatured: { artist: slug, officialUrl: "https://example.com/show", verifiedOn: "2026-12-08", posterRights: "organiser-cleared" },
    ...overrides,
  };
}
test("reserve two rotating cards, deduplicate and never move or repeat manual events", () => {
  const manual = [href("handpicked")];
  const picked = selectAutoFeatured([event("fourth", "15 December"), event("handpicked", "9 December"),
    event("second", "11 December"), event("first", "10 December"), event("first", "10 December")], manual, now);
  assert.deepEqual(picked.map((e) => e.href), [href("first"), href("second")]);
  assert.deepEqual(manual, [href("handpicked")]);
});
test("after a Lagos show expires, the next verified candidate rotates in", () => {
  const list = [event("first", "10 December"), event("second", "11 December"), event("third", "12 December")];
  assert.equal(selectAutoFeatured(list, [], new Date("2026-12-10T22:59:59Z"))[0].href, href("first"));
  assert.deepEqual(selectAutoFeatured(list, [], new Date("2026-12-10T23:00:00Z")).map((e) => e.href), [href("second"), href("third")]);
});
test("unmarked, malformed, stale, uncredited and missing-source rows never rotate", () => {
  const good = event("candidate", "10 December");
  assert.deepEqual(selectAutoFeatured([
    event("unmarked", "10 December", { autoFeatured: undefined }),
    event("invalid", "32 December"),
    event("stale", "10 December", { autoFeatured: { ...good.autoFeatured!, verifiedOn: "2026-11-16" } }),
    event("uncredited", "10 December", { poster: { ...good.poster!, credit: "" } }),
    event("no-link", "10 December", { url: undefined }),
    event("no-venue", "10 December", { venue: undefined }),
    event("timezone", "10 December", { timeZone: "Unknown/Location" }),
    event("nonlocal-poster", "10 December", { poster: { ...good.poster!, src: "https://example.com/photo.webp" } }),
  ], [], now), []);
});
