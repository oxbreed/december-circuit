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

import { prioritizeFeaturedCards } from "../app/featured-rail-count";

const beforeTheSeason = new Date("2026-12-10T12:00:00Z");
const during = new Date("2026-12-17T12:00:00Z");

test("featured cards stay the same set and sort by start date", () => {
  const { top, more } = featuredRailFrom(events, beforeTheSeason);
  const ids = top.map((card) => card.id);
  assert.deepEqual(more, []);
  assert.equal(railIsDateOrdered(top), true);
  for (const key of homeFeatureKeys) assert.ok(ids.includes(key.id), key.id);
  for (const id of ["lojay-the-odyssey-lagos-2026", "fuze-festival", "rapperholic", "flytime-circle", "fally-ipupa", "promiseland", "countdown-nye", "greater-lagos-countdown", "zttw-fest"]) {
    assert.ok(ids.includes(id), id);
  }
  assert.equal(top.some((card) => card.id === "greater-lagos-countdown" && card.artist === "The Greater Lagos Countdown 2027" && card.title === "New Year's Eve, Tafawa Balewa Square" && card.date === "31 December" && card.poster?.src === "/events/greater-lagos-countdown-2027.webp"), true);
  assert.ok(ids.indexOf("countdown-nye") < ids.indexOf("greater-lagos-countdown"));
  assert.ok(ids.indexOf("greater-lagos-countdown") < ids.indexOf("amapiano-land"));
  assert.equal(top.some((card) => card.id === "zttw-fest" && card.artist === "Zlatan" && card.title === "ZTTW Fest, White Stone Event Place" && card.date === "2 January" && card.poster?.src === "/events/zttw-fest-2027.webp"), true);
  assert.ok(ids.indexOf("amapiano-land") < ids.indexOf("zttw-fest"));
  assert.ok(ids.indexOf("zttw-fest") < ids.indexOf("escape-zuma"));
  assert.ok(ids.indexOf("afrofuture-residency") < ids.indexOf("davido-oriade"));
  assert.ok(ids.indexOf("fuze-festival") < ids.indexOf("fally-ipupa"));
  assert.ok(ids.indexOf("fally-ipupa") < ids.indexOf("tungba-christmas-2026"));
  assert.ok(ids.indexOf("rapperholic") < ids.indexOf("flytime-circle"));
  assert.ok(ids.indexOf("flytime-circle") < ids.indexOf("adekunle-gold-greatest-showman"));
  assert.deepEqual(ids.slice(0, 2), ["lagos-feat-paris-2026", "lojay-the-odyssey-lagos-2026"]);
  for (const id of ["tungba-christmas-2026", "lagbaja-afrojazz-fest", "lil-baby-rhythm-unplugged", "adekunle-gold-greatest-showman", "whip-charm-december-2026", "seyi-vibez-apitainment"]) {
    assert.ok(ids.includes(id), id);
  }
  assert.equal(ids.includes("flytime-fest"), false);
  assert.equal(ids.includes("cavy-fest-lagos"), false);
  assert.equal(ids.includes("swaguu-live"), true);
  assert.equal(ids.filter((id) => id === "afrofuture-residency").length, 1);
  assert.equal(ids.filter((id) => id === "black-sherif-zaama-disco").length, 1);
  assert.equal(top.filter((card) => card.href.includes("future-fest")).length, 2);
  assert.equal(top.every((card) => Boolean(card.poster?.src)), true);
});

test("expired featured nights drop off and the remaining cards stay in date order", () => {
  const { top, more } = featuredRailFrom(events, during);
  const ids = top.map((card) => card.id);
  assert.deepEqual(more, []);
  assert.equal(railIsDateOrdered(top), true);
  assert.equal(ids.includes("lagos-feat-paris-2026"), false);
  assert.equal(ids.includes("wizkid-live-out-loud"), false);
  assert.equal(ids.includes("tungba-christmas-2026"), true);
  assert.equal(ids.includes("fuze-festival"), true);
  assert.ok(ids.indexOf("fuze-festival") < ids.indexOf("fally-ipupa"));
  assert.equal(top.some((card) => card.id === "flytime-circle" && card.artist === "Asake" && card.title === "Flytime Circle, Eko Convention Centre" && card.date === "25 December" && card.poster?.src === "/events/flytime-circle-2026.webp"), true);
  assert.ok(ids.indexOf("rapperholic") < ids.indexOf("flytime-circle"));
  assert.ok(ids.indexOf("flytime-circle") < ids.indexOf("adekunle-gold-greatest-showman"));
  assert.equal(top.some((card) => card.id === "countdown-nye" && card.artist === "The Countdown" && card.title === "New Year's Eve, Casa 45"), true);
  assert.equal(top.some((card) => card.id === "greater-lagos-countdown" && card.artist === "The Greater Lagos Countdown 2027" && card.title === "New Year's Eve, Tafawa Balewa Square" && card.date === "31 December" && card.poster?.src === "/events/greater-lagos-countdown-2027.webp"), true);
  assert.ok(ids.indexOf("countdown-nye") < ids.indexOf("greater-lagos-countdown"));
  assert.ok(ids.indexOf("greater-lagos-countdown") < ids.indexOf("amapiano-land"));
  assert.equal(top.some((card) => card.id === "zttw-fest" && card.artist === "Zlatan" && card.title === "ZTTW Fest, White Stone Event Place" && card.date === "2 January" && card.poster?.src === "/events/zttw-fest-2027.webp"), true);
  assert.ok(ids.indexOf("amapiano-land") < ids.indexOf("zttw-fest"));
  assert.ok(ids.indexOf("zttw-fest") < ids.indexOf("escape-zuma"));
  assert.equal(new Set(top.map((card) => card.href + "\n" + card.id)).size, top.length);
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

test("Apala Disco Night III appears once in Featured on the correct date and expires", () => {
  const now = new Date("2026-12-26T18:00:00Z");
  const { top } = featuredRailFrom(events, now);
  const cards = top.filter((card) => card.id === "apala-disco-night-iii");
  assert.equal(cards.length, 1);
  assert.equal(cards[0].title, "Apala Disco Night III, La Madison Place");
  assert.equal(cards[0].date, "3 January 2027");
  assert.equal(cards[0].poster?.src, "/events/apala-disco-night-iii-2027.webp");
  const ids = top.map((card) => card.id);
  assert.ok(ids.indexOf("zttw-fest") < ids.indexOf("apala-disco-night-iii"));
  assert.ok(ids.indexOf("apala-disco-night-iii") < ids.indexOf("escape-zuma"));
  assert.equal(featuredRailFrom(events, new Date("2027-01-04T12:00:00Z")).top.some((card) => card.id === "apala-disco-night-iii"), false);
  const row = events.find((event) => event.sourceId === "apala-disco-night-iii-2027")!;
  assert.equal(row.url, "https://www.intunezwetrust.com/shows/");
  assert.equal(row.ticketsUrl, undefined);
});

test("WeLovEya uses the official 2026 image; remains featured on 27 December and expires locally", () => {
  const now = new Date("2026-12-27T12:00:00Z");
  const cards = featuredRailFrom(events, now).top.filter((card) => card.id === "weloveya-festival");
  assert.equal(cards.length, 1);
  assert.equal(cards[0].date, "26-27 December");
  assert.equal(cards[0].region, "Cotonou");
  assert.equal(cards[0].poster?.src, "/events/weloveya-olamide-2026.webp");
  assert.equal(cards[0].artist, "Olamide at WeLovEya");
  const event = events.find((row) => row.sourceId === "weloveya-festival-2026")!;
  assert.equal(event.timeZone, "Africa/Porto-Novo");
  assert.ok(event.summary.includes("Olamide"));
  assert.equal(event.ticketsUrl, undefined);
  assert.equal(featuredRailFrom(events, new Date("2026-12-27T23:00:00Z")).top.some((card) => card.id === "weloveya-festival"), false);
});

test("Wizkid at Taste the Culture and Burna Boy at VEIN appear once with dated artwork", () => {
  const { top } = featuredRailFrom(events, new Date("2026-12-27T12:00:00Z"));
  for (const [id, artist, date, region, poster, sourceId] of [
    ["taste-the-culture-wizkid","Wizkid","27 December","Accra","/events/wizkid-taste-the-culture-2026.webp","taste-the-culture-accra-2026"],
    ["burna-boy-vein-end-of-year","Burna Boy","31 December","Lagos","/events/burna-boy-vein-2026.webp","burna-boy-vein-end-of-year-2026"],
  ]) {
    const matches = top.filter((card) => card.id === id);
    assert.equal(matches.length,1);
    assert.equal(matches[0].artist,artist);
    assert.equal(matches[0].date,date);
    assert.equal(matches[0].region,region);
    assert.equal(matches[0].poster?.src,poster);
    const rows = events.filter((row)=>row.sourceId===sourceId);
    assert.equal(rows.length,1);
    assert.equal(rows[0].ticketsUrl,undefined);
  }
  assert.ok(railIsDateOrdered(top));
  const afterWiz = featuredRailFrom(events,new Date("2026-12-28T00:00:00Z")).top;
  assert.equal(afterWiz.some((card)=>card.id==="taste-the-culture-wizkid"),false);
  assert.equal(afterWiz.some((card)=>card.id==="burna-boy-vein-end-of-year"),true);
  assert.equal(featuredRailFrom(events,new Date("2026-12-31T23:00:00Z")).top.some((card)=>card.id==="burna-boy-vein-end-of-year"),false);
});

test("SWAGUU updates the existing event and uses the corrected overnight original flyer", () => {
  const rows = events.filter((row) => row.sourceId === "swaguu-live-mainland");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].slug, "lagos-29-december-2026-seyi-vibez-swaguu-live-concert");
  assert.equal(rows[0].poster?.src, "/events/seyi-vibez-swaguu-2026.webp");
  assert.ok(rows[0].summary.includes("9:30 pm WAT"));
  assert.ok(!rows[0].summary.includes("₦15,000"));
  const top = featuredRailFrom(events, new Date("2026-12-30T02:59:59Z")).top;
  const matches = top.filter((card) => card.id === "swaguu-live");
  assert.equal(matches.length, 1);
  assert.equal(matches[0].date, "29 December");
  assert.equal(matches[0].poster?.src, "/events/seyi-vibez-swaguu-2026.webp");
  assert.equal(matches[0].href, "/events/lagos-29-december-2026-seyi-vibez-swaguu-live-concert");
  assert.equal(featuredRailFrom(events, new Date("2026-12-30T03:00:00Z")).top.some((card) => card.id === "swaguu-live"), false);
});

test("Uli Music Festival is featured once with original poster and verified date", () => {
  const { top } = featuredRailFrom(events, new Date("2026-12-29T17:00:00Z"));
  const cards = top.filter(card => card.id === "uli-music-fest");
  assert.equal(cards.length, 1);
  assert.equal(cards[0].artist, "Timaya & Phyno");
  assert.equal(cards[0].date, "30 December 2026");
  assert.equal(cards[0].poster?.src, "/events/uli-music-fest-2026.webp");
  assert.ok(cards[0].href.includes("uli-30-december-2026-uli-music-festival-2-kings-concert"));
  assert.ok(railIsDateOrdered(top));
  assert.equal(featuredRailFrom(events, new Date("2026-12-31T06:00:00Z")).top.some(card => card.id === "uli-music-fest"), false);
});

test("Blaqbonez appears once in Featured with the official poster and expires at the ticketed finish", () => {
  const now = new Date("2026-12-30T10:00:00Z");
  const top = featuredRailFrom(events, now).top;
  const cards = top.filter(card => card.id === "blaqbonez-big-performer");
  assert.equal(cards.length, 1);
  assert.equal(cards[0].artist, "Blaqbonez");
  assert.equal(cards[0].poster?.src, "/events/blaqbonez-big-performer-2026.webp");
  assert.equal(cards[0].href, "/events/lagos-30-december-2026-blaqbonez-big-performer-live");
  assert.ok(top.slice(0, FEATURED_RAIL_PAGE).some(card => card.id === "blaqbonez-big-performer"));
  assert.ok(railIsDateOrdered(top));
  assert.equal(featuredRailFrom(events, new Date("2026-12-31T01:59:59Z")).top.filter(card => card.id === "blaqbonez-big-performer").length, 1);
  assert.equal(featuredRailFrom(events, new Date("2026-12-31T02:00:00Z")).top.some(card => card.id === "blaqbonez-big-performer"), false);
});

test("Vector Cue-Rated is featured once for New Year's Day and expires after the local date", () => {
  const now = new Date("2026-12-30T10:00:00Z");
  const top = featuredRailFrom(events, now).top;
  const cards = top.filter(card => card.id === "vector-cue-rated");
  assert.equal(cards.length, 1);
  assert.equal(cards[0].artist, "Vector");
  assert.equal(cards[0].date, "1 January 2027");
  assert.equal(cards[0].poster?.src, "/events/vector-cue-rated-2027.webp");
  assert.equal(cards[0].href, "/events/lagos-1-january-2027-vector-cue-rated");
  assert.ok(railIsDateOrdered(top));
  assert.equal(featuredRailFrom(events, new Date("2027-01-01T22:59:59Z")).top.some(card => card.id === "vector-cue-rated"), true);
  assert.equal(featuredRailFrom(events, new Date("2027-01-01T23:00:00Z")).top.some(card => card.id === "vector-cue-rated"), false);
});

test("DayBreeze only features the verified 3 January All-White event", () => {
  const now = new Date("2026-12-30T10:00:00Z");
  const top = featuredRailFrom(events, now).top;
  const matches = top.filter(card => /daybreeze/i.test(card.id));
  assert.equal(matches.length, 1);
  assert.equal(matches[0].date, "3 January 2027");
  assert.equal(matches[0].poster?.src, "/events/daybreeze-all-white-2027.webp");
  assert.equal(matches[0].href, "/events/lagos-3-january-2027-daybreeze-all-white-new-year-party");
  assert.ok(railIsDateOrdered(top));
  assert.equal(featuredRailFrom(events, new Date("2027-01-03T22:59:59Z")).top.some(card => card.id === "daybreeze-all-white"), true);
  assert.equal(featuredRailFrom(events, new Date("2027-01-03T23:00:00Z")).top.some(card => card.id === "daybreeze-all-white"), false);
});

test("All four owner-selected additions are featured once, with correct years and expiry", () => {
  const now = new Date("2026-12-30T10:00:00Z");
  const top = featuredRailFrom(events, now).top;
  for (const [id, date, file] of [
    ["itan-ati-alo", "30 December 2026", "itan-ati-alo-2026.webp"],
    ["rewind-lagos", "30 December 2026", "rewind-lagos-2026.webp"],
    ["boj-ajebutter-mencf", "30 December 2026", "boj-ajebutter-mencf-2026.webp"],
    ["discover-gidi-nigeria", "27 December 2027 to 1 January 2028", "discover-gidi-nigeria-2027.webp"]
  ]) {
    const rows = top.filter(card => card.id === id);
    assert.equal(rows.length, 1, id);
    assert.equal(rows[0].date, date);
    assert.equal(rows[0].poster?.src, "/events/" + file);
  }
  assert.ok(railIsDateOrdered(top));
  const afterTonight = featuredRailFrom(events, new Date("2026-12-31T02:00:00Z")).top;
  assert.equal(afterTonight.some(card => card.id === "itan-ati-alo"), false);
  assert.equal(afterTonight.some(card => card.id === "rewind-lagos"), false);
  assert.equal(afterTonight.some(card => card.id === "boj-ajebutter-mencf"), false);
  assert.equal(afterTonight.some(card => card.id === "discover-gidi-nigeria"), true);
  assert.equal(featuredRailFrom(events, new Date("2028-01-01T23:00:00Z")).top.some(card => card.id === "discover-gidi-nigeria"), false);
});

test("Pepsi DayBreeze is visible immediately, while the other featured events retain their order", () => {
  const {top, more} = featuredRailFrom(events, new Date("2026-12-30T10:00:00Z"));
  const ordered = prioritizeFeaturedCards(top, more);
  assert.equal(ordered[0].id, "daybreeze-all-white");
  assert.equal(ordered[0].artist, "Pepsi × DayBreeze");
  assert.equal(ordered[0].date, "3 January 2027");
  assert.deepEqual(ordered.slice(4), [...top, ...more].filter(card => !["daybreeze-all-white", "itoro-musical", "ijgb-masquerade", "supercar-spectacle-ii"].includes(card.id)));
  assert.equal(ordered.filter(card => card.id === "daybreeze-all-white").length, 1);
  const expired = featuredRailFrom(events, new Date("2027-01-03T23:00:00Z"));
  assert.ok(!prioritizeFeaturedCards(expired.top, expired.more).some(card => card.id === "daybreeze-all-white"));
});

test("both theatre shows are featured immediately, and ITORO skips dark dates", () => {
  const now = new Date("2026-12-30T11:00:00Z");
  const {top,more} = featuredRailFrom(events, now);
  const visible = prioritizeFeaturedCards(top, more).slice(0, FEATURED_RAIL_PAGE);
  assert.deepEqual(visible.slice(0,3).map(card => card.id), ["daybreeze-all-white","itoro-musical","ijgb-masquerade"]);
  assert.equal(top.filter(card => card.id === "itoro-musical").length, 1);
  assert.equal(top.filter(card => card.poster?.src === "/events/itoro-musical-2027.webp").length, 1);
  assert.equal(top.find(card => card.id === "itoro-musical")?.date, "30 December 2026");
  assert.equal(top.find(card => card.id === "ijgb-masquerade")?.date, "2 January 2027 to 3 January 2027");
  const itoroDate = (iso: string) => featuredRailFrom(events, new Date(iso)).top.find(card => card.id === "itoro-musical")?.date;
  assert.equal(itoroDate("2026-12-31T00:00:00Z"), "1 January 2027 to 3 January 2027");
  assert.equal(itoroDate("2027-01-04T00:00:00Z"), "9 January 2027 to 10 January 2027");
  assert.equal(itoroDate("2027-01-10T23:00:00Z"), undefined);
  assert.equal(featuredRailFrom(events, new Date("2027-01-03T23:00:00Z")).top.some(card => card.id === "ijgb-masquerade"), false);
});
