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
