import assert from "node:assert/strict";
import test from "node:test";
import { showVisitorReviewSection, safeReviewReturn, reviewInput } from "../app/listing-review-rules";

test("a place with zero reviews exposes a first-review invitation only when reviews are available", () => {
  assert.equal(showVisitorReviewSection({kind:"place", open:true, publishedCount:0, available:true}), true);
  assert.equal(showVisitorReviewSection({kind:"place", open:true, publishedCount:0, available:false}), false);
  assert.equal(showVisitorReviewSection({kind:"event", open:false, publishedCount:0, available:true}), false);
  assert.equal(showVisitorReviewSection({kind:"event", open:false, publishedCount:1, available:true}), true);
});
test("review return and input stay restricted to real listing route formats", () => {
  assert.equal(safeReviewReturn("/place/jara-beach-resort-lagos#visitor-reviews"), "/place/jara-beach-resort-lagos#visitor-reviews");
  assert.equal(safeReviewReturn("https://example.com"), null);
  assert.equal(reviewInput("place", "jara-beach-resort-lagos", "6", "A useful review"), null);
  assert.equal(reviewInput("place", "jara-beach-resort-lagos", "5", "short"), null);
  assert.equal(reviewInput("place", "jara-beach-resort-lagos", "5", "A useful review")?.score, 5);
});
