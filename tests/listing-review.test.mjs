import assert from "node:assert/strict";
import test from "node:test";
import { safeReviewReturn, reviewInput, listingReviewHref } from "../app/listing-review-rules.ts";
test("sign-in returns only to allowed event or place review anchors", () => {
  for (const kind of ["event", "place"]) {
    const path = listingReviewHref(kind, "terra-kulture");
    assert.equal(safeReviewReturn(path), path);
  }
  for (const path of ["https://example.org", "//example.org", "/admin", "/events/../admin#visitor-reviews", "/place/demo?next=https://example.org#visitor-reviews", "/events/demo%2Ffoo#visitor-reviews"]) {
    assert.equal(safeReviewReturn(path), null);
  }
});
test("rejects unknown scopes, nonwhole ratings, and body length outside limits", () => {
  assert.deepEqual(reviewInput("place", "terra-kulture", "5", " Excellent evening. "), {
    kind:"place", slug:"terra-kulture", score:5, body:"Excellent evening.",
  });
  for (const score of ["0","6","2.5","05",null]) assert.equal(reviewInput("place","terra-kulture",score,"Helpful review"),null);
  for (const body of ["short", "x".repeat(801)]) assert.equal(reviewInput("place","terra-kulture","3",body),null);
  assert.equal(reviewInput("site","terra-kulture","3","Helpful review"),null);
});
