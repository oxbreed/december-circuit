import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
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
