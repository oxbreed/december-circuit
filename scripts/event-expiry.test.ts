import assert from "node:assert/strict";
import { test } from "node:test";
import { isEventExpired, isFeaturedNightExpired, unexpiredEvents } from "../app/event-expiry";

const asDate = (iso: string) => new Date(iso);
const row = (when: string, region = "Lagos") => ({ when, region });

test("uses inclusive last day and distinct West Africa time zones", () => {
  const nearMidnight = asDate("2026-12-06T22:59:59.999Z");
  const watMidnight = asDate("2026-12-06T23:00:00.000Z");
  assert.equal(isEventExpired(row("4–6 December"), nearMidnight), false);
  assert.equal(isEventExpired(row("4-6 December"), watMidnight), true);
  assert.equal(isEventExpired(row("6 December", "Accra"), watMidnight), false);
  assert.equal(isEventExpired(row("6 December", "Abidjan"), asDate("2026-12-07T00:00:00Z")), true);
});

test("a season crosses January without vanishing early", () => {
  const festival = row("2 December 2026 to 1 January 2027", "Calabar");
  assert.equal(isEventExpired(festival, asDate("2027-01-01T22:59:59Z")), false);
  assert.equal(isEventExpired(festival, asDate("2027-01-01T23:00:00Z")), true);
  assert.equal(isEventExpired(row("1 January", "Accra"), asDate("2026-12-31T23:59:59Z")), false);
});

test("malformed or reversed dates are retained for editorial review", () => {
  for (const date of ["December (TBC)", "31 November", "5-1 December", "1 December 2026 to 3 Someday 2027", "2026-02-31"]) {
    assert.equal(isEventExpired(row(date), asDate("2027-04-01T00:00:00Z")), false, date);
  }
});

test("feature nights expire separately; later replacements keep their order", () => {
  const now = asDate("2026-12-22T00:00:00Z");
  const festival = row("18-30 December");
  const next = row("24 December");
  assert.equal(isFeaturedNightExpired(festival, "21 December", now), true);
  assert.equal(isFeaturedNightExpired(festival, "24 December", now), false);
  assert.equal(isFeaturedNightExpired(festival, "1 December", now), false);
  assert.deepEqual(unexpiredEvents([row("21 December"), festival, next], now), [festival, next]);
});

test("explicit-year CMS single dates expire at local midnight and retain that year", () => {
  const trivia = row("13 December 2026");
  assert.equal(isEventExpired(trivia, asDate("2026-12-13T22:59:59Z")), false);
  assert.equal(isEventExpired(trivia, asDate("2026-12-13T23:00:00Z")), true);
  assert.deepEqual(unexpiredEvents([trivia, row("31 December")], asDate("2026-12-24T12:00:00Z")), [row("31 December")]);
  assert.equal(isEventExpired(row("1 January 2026"), asDate("2026-12-24T12:00:00Z")), true);
});

test("overnight countdown remains available after midnight until the ticket page's exact end", () => {
  const countdown = { ...row("31 December"), endsAt: "2027-01-01T05:00:00Z" };
  assert.equal(isEventExpired(countdown, asDate("2026-12-31T23:01:00Z")), false);
  assert.equal(isFeaturedNightExpired(countdown, "31 December", asDate("2026-12-31T23:01:00Z")), true);
  assert.equal(isEventExpired(countdown, asDate("2027-01-01T04:59:59.999Z")), false);
  assert.equal(isEventExpired(countdown, asDate("2027-01-01T05:00:00Z")), true);
  assert.deepEqual(unexpiredEvents([countdown], asDate("2027-01-01T01:00:00Z")), [countdown]);
  assert.deepEqual(unexpiredEvents([countdown], asDate("2027-01-01T05:00:00Z")), []);
});

test("invalid or timezone-free exact ends fall back to calendar expiry", () => {
  for (const endsAt of ["2027-01-01T05:00:00", "2027-02-30T05:00:00Z", "not-a-date"]) {
    assert.equal(isEventExpired({ ...row("31 December"), endsAt }, asDate("2026-12-31T23:01:00Z")), true);
  }
});

test("Uli overnight event stays available until 7 am WAT on 31 December", () => {
  const uli = { ...row("30 December 2026", "Uli, Nigeria"), timeZone: "Africa/Lagos", endsAt: "2026-12-31T07:00:00+01:00" };
  assert.equal(isEventExpired(uli, asDate("2026-12-31T05:59:59Z")), false);
  assert.equal(isEventExpired(uli, asDate("2026-12-31T06:00:00Z")), true);
});
