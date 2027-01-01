import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { staticSeo, fitTitle, TITLE_MIN, TITLE_MAX, DESC_MIN, DESC_MAX } from "../app/seo";
import { cityBySlug, cityDescription } from "../app/cities";
import { countryBySlug, countryDescription } from "../app/countries";
import { events } from "../app/events";
import { eventSeoDescription } from "../app/event-seo";

test("2027 rollover leaves evergreen index pages useful throughout the year", () => {
  for (const path of ["/","/events","/cities","/map","/flights","/guides","/guide","/news","/faq","/get-featured",
    "/cities/abidjan","/countries/cote-d-ivoire","/guides/abidjan-banco-grand-bassam-fr",
    "/guides/meilleure-esim-nigeria-ghana-afrique","/lagos/ikoyi","/accra","/abuja","/feedback"]) {
    const { title, description } = staticSeo[path];
    assert.doesNotMatch(title+description,/2026|2027/,path);
    assert.ok(title.length>=TITLE_MIN && title.length<=TITLE_MAX,`${path} ${title.length}`);
    assert.ok(description.length>=DESC_MIN && description.length<=DESC_MAX,`${path} ${description.length}`);
  }
  assert.match(staticSeo["/"].title,/^Dirty December \| Detty December/);
  assert.match(staticSeo["/detty-december"].title,/2026–27/);
  assert.match(staticSeo["/detty-december/calendar"].title,/2026/);
  assert.match(staticSeo["/guides/accra-ghana-2026"].title,/2026/);
  assert.match(staticSeo["/guides/abidjan-decembre-2026"].title,/2026/);
});

test("dynamic city and country snippets describe upcoming events without a stale seasonal year", () => {
  const city = cityBySlug("lagos")!;
  const country = countryBySlug("nigeria")!;
  for (const text of [cityDescription(city),countryDescription(country)]) {
    assert.match(text,/upcoming/);
    assert.doesNotMatch(text,/Detty December 2026|confirmed December/);
  }
  const event = events.find(x=>x.sourceId==="supercar-spectacle-ii-2027")!;
  assert.ok(event);
  assert.match(eventSeoDescription(event),/2027/);
  assert.doesNotMatch(eventSeoDescription(event),/2026/);
  assert.doesNotMatch(fitTitle("Cameroon Travel Guide: Cities, Places & Events"),/\| Dirty$/);
});

test("homepage sitemap includes the original gallery and directory photo assets, not outdated event flyers", () => {
  const source=readFileSync("app/sitemap.ts","utf8");
  assert.match(source,/heroGallery\.map\(photo => photo\.src\)/);
  assert.match(source,/images: homeImages/);
  assert.doesNotMatch(source,/landmarkImages\.slice/);
  assert.match(source,/placeIsThin/);
  assert.match(source,/cityIsThin/);
});
