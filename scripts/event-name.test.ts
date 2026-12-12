import assert from "node:assert/strict";
import { test } from "node:test";
import { seedEvents } from "../app/events";
import { presentEvent } from "../app/event-view";
import { eventJsonLd } from "../app/jsonld";

test("explicit source name preserves punctuation, note and canonical URL", () => {
  const event = seedEvents.find((entry) => entry.slug === "lagos-feat-paris-2026");
  assert.ok(event);
  const view = presentEvent(event);
  assert.equal(view.name, "Lagos feat. Paris");
  assert.match(view.note ?? "", /^Adekunle Gold and Tayc/);
  assert.equal(view.href, "/events/lagos-feat-paris-2026");
  assert.equal(eventJsonLd(event).name, view.name);
});
