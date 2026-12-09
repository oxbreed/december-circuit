import assert from "node:assert/strict";
import { test } from "node:test";
import { mergeEventsWithEntries, type DirectoryEntry } from "../app/directory-entries";
import { seedEvents } from "../app/events";
import { presentEvent } from "../app/event-view";
import { eventJsonLd } from "../app/jsonld";

const slug = "event-lagos-nigeria-whip-charm-a-creative-detty-december-experience";
const seed = seedEvents.find((event) => event.slug === slug)!;
const overlay: DirectoryEntry = {
  id: "fixture",
  kind: "event",
  slug,
  title: "Whip & Charm",
  status: "published",
  source: "submission",
  payload: {
    region: "Lagos, Nigeria",
    when: "2026-12-22",
    summary: seed.summary,
    ticketsUrl: "https://whipcharm.co.uk/tickets",
  },
  sort_order: 0,
  publish_at: null,
  unpublish_at: null,
  submission_id: null,
  updated_by: null,
  created_at: "2026-12-08T00:00:00Z",
  updated_at: "2026-12-08T00:00:00Z",
};

test("CMS overlay retains confirmed venue and matching JSON-LD", () => {
  const [event] = mergeEventsWithEntries([seed], [overlay]);
  const schema = eventJsonLd(event);
  assert.match(presentEvent(event).venue ?? "", /The Engine Room.*Lekki/);
  assert.equal(schema.url, `https://www.dirtydecember.info/events/${slug}`);
  assert.equal(schema.startDate, "2026-12-22T12:00:00+01:00");
  assert.equal(schema.endDate, "2026-12-22T18:00:00+01:00");
  assert.deepEqual(schema.location, {
    "@type": "Place",
    name: "The Engine Room",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Block 52A, Plot 28 Omorinre Johnson Street",
      addressLocality: "Lekki",
      addressRegion: "Lagos",
      addressCountry: "NG",
    },
  });
  assert.deepEqual(schema.offers, {
    "@type": "Offer",
    url: "https://whipcharm.co.uk/tickets",
    price: 20000,
    priceCurrency: "NGN",
  });
});

test("rescheduled, moved, unpublished and unrelated events do not inherit those facts", () => {
  for (const payload of [
    { ...overlay.payload, when: "2026-12-23" },
    { ...overlay.payload, venue: "Different venue" },
    { ...overlay.payload, ticketsUrl: "https://another.example/tickets" },
  ]) {
    const [event] = mergeEventsWithEntries([seed], [{ ...overlay, payload }]);
    assert.equal(event.confirmedDetails, undefined);
  }
  assert.equal(mergeEventsWithEntries([seed], [{ ...overlay, status: "unpublished" }]).length, 0);
  const unrelated = seedEvents.find((event) => event.slug === "lojay-the-odyssey-lagos-2026")!;
  assert.equal(unrelated.confirmedDetails, undefined);
  assert.equal(eventJsonLd(unrelated).startDate, "2026-12-11");
});
