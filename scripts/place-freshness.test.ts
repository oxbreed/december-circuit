import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { placesOnFile } from "../app/place-catalog";
import { placeIsThin } from "../app/place-seo";
import { places } from "../app/places";

const page = readFileSync(new URL("../app/place/[slug]/page.tsx", import.meta.url), "utf8");
test("CMS-overridable place metadata and body both wait for a real request", () => {
  assert.doesNotMatch(page, /export\s+function\s+generateStaticParams/);
  for (const name of ["generateMetadata", "PlaceBody"]) {
    const section = page.slice(page.indexOf(`function ${name}`));
    assert.ok(section.indexOf("await connection()") >= 0);
    assert.ok(section.indexOf("await connection()") < section.indexOf("await livePlaceBySlug(slug)"));
  }
});

test("a source-backed seed overlay retains its canonical identity and becomes indexable", () => {
  const original = places.find((place) => place.name === "Novotel Cotonou Orisha" && place.city === "Cotonou")!;
  assert.ok(original);
  assert.equal(placeIsThin(original), true);
  const [before] = placesOnFile([original]);
  const [after] = placesOnFile([{ ...original, area: "Boulevard de la Marina", detail: "Verified visitor details", checked: "1 Jan 2027" }]);
  assert.equal(after.slug, before.slug);
  assert.equal(placeIsThin(after), false);
});
