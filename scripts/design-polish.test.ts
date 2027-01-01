import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { placesOnFile, placeDescription } from "../app/place-catalog";
import { placePhotoFor } from "../app/place-photos";

test("only exact existing venue slugs get actual photographs; no generic image fallback", () => {
 const known = ["la-campagne-tropicana-beach-resort-lagos","national-theatre-of-nigeria-lagos","bloom-bar-accra","centre-for-national-culture-kumasi-kumasi","tarkwa-bay-beach-lagos","lekki-conservation-centre-lagos","freedom-park-lagos-lagos"];
 for (const slug of known) {
   const place = placesOnFile().find(p=>p.slug===slug);
   const photo = placePhotoFor(slug);
   assert.ok(place,slug);
   assert.ok(photo,slug);
   assert.ok(existsSync("public"+photo.src),photo.src);
   assert.ok(photo.alt && photo.credit);
   if (photo.licenseUrl) assert.ok(photo.creditUrl && photo.changes);
 }
 assert.equal(placePhotoFor("jara-beach-resort-lagos"),undefined);
 assert.equal(placePhotoFor("another-beach-lagos"),undefined);
});
test("evergreen venue description uses unique source detail without stale event counts or repeated boilerplate", () => {
 const detail="A day pass includes selected meals and outdoor facilities.";
 const desc=placeDescription({name:"Example resort",category:"Beach resorts",city:"Lagos",country:"Nigeria",url:"https://example.com",detail});
 assert.equal(desc.split(detail).length,2);
 assert.doesNotMatch(desc,/Detty December|events are listed/);
});

test("supplied pictures have no repetitive label and third-party credits remain discoverable", () => {
 const home = readFileSync("app/components/home-directory.tsx", "utf8");
 const cards = readFileSync("app/components/places-directory.tsx", "utf8");
 const detail = readFileSync("app/components/venue-editorial-header.tsx", "utf8");
 assert.doesNotMatch(home, /\{item\.photo\.credit\}/);
 assert.match(cards, /photo\.creditUrl && <PhotoInformation/);
 assert.match(cards, /compact/);
 assert.match(detail, /<PhotoInformation/);
 assert.match(detail, /id="photo-credit"/);
 for (const key of ["creditUrl", "credit", "licenseUrl", "changes"]) assert.ok(detail.includes("photo." + key));
});
test("commission disclosures remain adjacent to links, sentence case and conditional on earning", () => {
 const files = ["partner-modules", "home-travel-partners-view", "saily-wise-showcase"];
 for (const name of files) {
   const body = readFileSync("app/components/" + name + ".tsx", "utf8");
   assert.match(body, /href="\/disclosure"/);
   assert.match(body, /text-xs leading-5 text-muted/);
   assert.match(body, /commission|commissionLabel/);
 }
 assert.match(readFileSync("app/components/home-travel-partners-view.tsx", "utf8"), /Object\.values\(earning\)\.some\(Boolean\)/);
 assert.match(readFileSync("app/components/tracked-link.tsx", "utf8"), /sponsored noopener noreferrer/);
});

test("image labels are closed by default and full attribution remains discoverable", () => {
 const read = (f: string) => readFileSync(f, "utf8");
 const control = read("app/components/photo-information.tsx");
 assert.match(control, /<details className=/);
 assert.doesNotMatch(control, /<details[^>]*\bopen(?:=|\s|>)/);
 assert.match(control, /<summary/);
 assert.match(control, /aria-label=/);
 assert.match(control, /h-11 w-11/);
 assert.match(control, /creditUrl/);
 assert.match(control, /licenseUrl/);
 assert.match(control, /changes/);
 const hero = read("app/components/home-hero-visual.tsx");
 const gallery = read("app/home-hero-gallery.ts");
 assert.doesNotMatch(hero, /<figcaption/);
 assert.match(gallery, /Diadem Imagery/);
 assert.match(gallery, /creativecommons\.org\/licenses\/by-sa\/4\.0/);
 assert.match(hero, /<PhotoInformation/);
 const supplied = read("app/lagos/page.tsx");
 assert.doesNotMatch(supplied, /photo supplied for this site/i);
 for (const path of [
   "app/lagos/[neighbourhood]/page.tsx", "app/components/city-discovery-hub.tsx",
   "app/components/africa-guide-page.tsx", "app/components/seo-article-page.tsx"
 ]) assert.match(read(path), /<LandmarkPhotoInformation/);
});
