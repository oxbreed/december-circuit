import assert from "node:assert/strict";
import { test } from "node:test";
import { seedEvents } from "../app/events";
import { eventJsonLd } from "../app/jsonld";
import { presentEvent } from "../app/event-view";

const expected = [
  ["amapiano-land-lagos", "https://www.eventbrite.com/o/121884796738", "lagos-2-january-2027-amapiano-land-lagos-new-year-s-celebration"],
  ["escape-zuma-lituation", "https://www.eventbrite.co.uk/o/lituation-events-ent-109426594531", "lagos-4-january-2027-the-escape-at-zuma-lagos-lituation-homecoming"],
  ["padel-pilates-softlife", "https://www.eventbrite.com/o/detty-experience-120248219331", "lagos-30-december-2026-padel-pilates-softlife-wellness-morning"],
] as const;

test("Search Console's three upcoming examples use verified organiser profiles, not ticket links", () => {
  for (const [id, url, slug] of expected) {
    const event = seedEvents.find((row) => row.sourceId === id)!;
    const schema = eventJsonLd(event);
    assert.deepEqual(schema.organizer, [{ "@type": "Organization", name: event.organizerNames![0], url }]);
    assert.equal(presentEvent(event).slug, slug);
    assert.equal((schema.offers as { url: string }).url, event.ticketsUrl);
  }
});

test("Mother Africa keeps the ticket link without an expiring price or invented ceiling", () => {
  const event = seedEvents.find((row) => row.sourceId === "mother-africa-festival-tikerama")!;
  const schema = eventJsonLd(event);
  assert.match(event.summary, /Check current pass prices with Tikerama/);
  assert.doesNotMatch(event.summary, /20,000/);
  assert.deepEqual(schema.offers, { "@type": "Offer", url: event.ticketsUrl });
  assert.deepEqual(schema.organizer, [{ "@type": "Organization", name: "KT7 Production", url: event.organizerUrl }]);
  assert.equal(presentEvent(event).slug, "abidjan-27-28-december-2026-mother-africa-festival-2026");
});

test("Do not assign a single URL to multiple named organisers", () => {
  const event = seedEvents.find((row) => row.sourceId === "escape-zuma-lituation")!;
  const schema = eventJsonLd({ ...event, organizerNames: ["One", "Two"] });
  assert.deepEqual(schema.organizer, [{ "@type": "Organization", name: "One" }, { "@type": "Organization", name: "Two" }]);
});

test("Verified overnight party closing times are carried into structured data", () => {
  for (const [id, end] of [
    ["countdown-nye-lituation", "2027-01-01T05:00:00+01:00"],
    ["amapiano-land-lagos", "2027-01-03T06:00:00+01:00"],
    ["escape-zuma-lituation", "2027-01-05T04:00:00+01:00"],
  ]) {
    const event = seedEvents.find((row) => row.sourceId === id)!;
    assert.equal(eventJsonLd(event).endDate, end);
  }
});

test("Blaqbonez event structured data preserves the official date, venue, ticket partner and overnight finish", () => {
  const rows = seedEvents.filter(row => row.sourceId === "blaqbonez-big-performer-2026");
  assert.equal(rows.length, 1);
  const schema = eventJsonLd(rows[0]);
  assert.equal(schema.startDate, "2026-12-30T18:00:00+01:00");
  assert.equal(schema.endDate, "2026-12-31T03:00:00+01:00");
  assert.equal((schema.location as {name:string}).name, "Queens Park Events Centre");
  assert.deepEqual(schema.performer, [{"@type":"PerformingGroup",name:"Blaqbonez"}]);
  assert.deepEqual(schema.organizer, [{"@type":"Organization",name:"Chocolate City Music",url:"https://bigperformer.live/"}]);
  assert.deepEqual(schema.offers, {"@type":"Offer",url:rows[0].ticketsUrl,price:20000,priceCurrency:"NGN"});
});

test("Vector Cue-Rated exposes verified date and ticket source without inventing a resolved start or finish", () => {
  const rows = seedEvents.filter(row => row.sourceId === "vector-cue-rated-2027");
  assert.equal(rows.length, 1);
  const event = rows[0];
  const schema = eventJsonLd(event);
  assert.equal(schema.startDate, "2027-01-01");
  assert.equal(event.endsAt, undefined);
  assert.match(event.summary, /6 pm WAT/);
  assert.match(event.summary, /different start time/);
  assert.match(event.summary, /₦20,000/);
  assert.deepEqual(schema.performer, [{"@type":"PerformingGroup",name:"Vector"}]);
  assert.deepEqual(schema.offers, {"@type":"Offer",url:"https://www.ariiyatickets.com/event/cue-rated/"});
});

test("DayBreeze New Year listing uses its single-date organiser source and free entry", () => {
  const rows = seedEvents.filter(row => /daybreeze/i.test(row.sourceId ?? ""));
  assert.equal(rows.length, 1);
  const event = rows[0];
  const schema = eventJsonLd(event);
  assert.equal(schema.startDate, "2027-01-03T14:00:00+01:00");
  assert.equal(schema.endDate, "2027-01-04T00:00:00+01:00");
  assert.equal((schema.location as {name:string}).name, "Haven 11 Rooftop");
  assert.deepEqual(schema.performer, [{"@type":"PerformingGroup",name:"Crowd Kontroller"}]);
  assert.deepEqual(schema.offers, {"@type":"Offer",url:"https://ourdaybreeze.pv.pro/events/daybreeze-27",price:0,priceCurrency:"NGN"});
});

test("Three same-day shows retain booking links, sourced finish times and caveats", () => {
  const expected = [
    ["itan-ati-alo-2026", "https://awariapp.com/event/itan-ati-alo", "2026-12-30T19:00:00+01:00", /calendar shows 5 pm/],
    ["rewind-lagos-2026", "https://rewindconcert.com/event/rewind-concert-lagos-2/", "2026-12-31T03:00:00+01:00", /artwork advertises 6 pm/],
    ["boj-ajebutter-mencf-2026", "https://mainlandblockparty.com/event/boj/?currency=ngn", "2026-12-31T02:00:00+01:00", /exact venue is to be announced/]
  ] as const;
  for (const [id, ticket, end, note] of expected) {
    const rows = seedEvents.filter(e => e.sourceId === id);
    assert.equal(rows.length, 1);
    const e = rows[0];
    assert.match(e.summary, note);
    const schema = eventJsonLd(e);
    assert.equal(schema.endDate, end);
    assert.equal((schema.offers as {url:string}).url, ticket);
  }
});

test("Discover Gidi is a December 2027 travel package rather than a date-stamped 2026 concert", () => {
  const e = seedEvents.find(r => r.sourceId === "discover-gidi-nigeria-2027")!;
  assert.equal(e.when, "27 December 2027 to 1 January 2028");
  assert.equal(presentEvent(e).category, "Travel package");
  assert.equal(e.ticketsUrl, undefined);
  assert.match(e.summary, /10% processing fee/);
  assert.match(e.summary, /subject to increase/);
  assert.equal(eventJsonLd(e)["@type"], "TouristTrip");
});
