import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import { heroGallery, heroMode, photoIndex, NEW_YEAR_START, NEW_YEAR_END } from "../app/home-hero-gallery";
test("New Year greeting starts January 1 and returns to the original photo January 8", () => {
  assert.equal(heroMode(NEW_YEAR_START - 1), 0);
  assert.equal(heroMode(NEW_YEAR_START), -1);
  assert.equal(heroMode(NEW_YEAR_END - 1), -1);
  assert.equal(heroMode(NEW_YEAR_END), 0);
  assert.equal(heroGallery[photoIndex(heroMode(NEW_YEAR_END))].src, "/landmarks/victoria-island-night.jpg");
  assert.equal(heroMode(Date.parse("2027-01-09T00:00:00Z")), 1);
});
test("Gallery rotates daily, wraps both ways and retains verified credit for licensed photos", () => {
  const n=heroGallery.length;
  assert.equal(new Set(heroGallery.map(p=>p.src)).size,n);
  assert.equal(photoIndex(0,-1),n-1);
  assert.equal(photoIndex(n,0),0);
  assert.equal(photoIndex(n-1,1),0);
  for (const photo of heroGallery) {
    assert.ok(existsSync("public"+photo.src));
    assert.ok(photo.alt && photo.label);
    if (photo.credit) assert.ok(photo.creditUrl && photo.licenseUrl && photo.changes);
  }
});
