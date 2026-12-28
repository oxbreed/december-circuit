import assert from "node:assert/strict";
import test from "node:test";
import {
  budgetShareText,
  clampDays,
  estimateLagosBudget,
  nightsFor,
} from "../app/lagos-budget";

test("trip length stays between 1 and 14 days", () => {
  assert.equal(clampDays(0), 1);
  assert.equal(clampDays(3.4), 3);
  assert.equal(clampDays(20), 14);
  assert.equal(nightsFor(1), 0);
  assert.equal(nightsFor(3), 2);
});

test("a three-day island mid-range trip itemises stay, food, beach, nightlife and transport", () => {
  const estimate = estimateLagosBudget({
    days: 3,
    area: "island",
    vibe: "mid",
    activities: ["dining", "beach", "nightlife", "transport"],
  });
  assert.equal(estimate.nights, 2);
  assert.deepEqual(
    estimate.lines.map((line) => line.id),
    ["stay", "dining", "beach", "nightlife", "transport"],
  );
  assert.ok(estimate.totalNgn > 0);
  assert.equal(estimate.totalNgn, estimate.lines.reduce((sum, line) => sum + line.ngn, 0));
  assert.ok(estimate.totalUsd > 0);
  assert.ok(estimate.totalGbp > 0);
  const share = budgetShareText(estimate, "https://www.dirtydecember.info/lagos/weekend-budget-calculator");
  assert.match(share, /Island/);
  assert.match(share, /Planning estimate/);
});

test("unticked activities drop out of the total", () => {
  const full = estimateLagosBudget({
    days: 2,
    area: "mainland",
    vibe: "budget",
    activities: ["dining", "beach", "nightlife", "transport"],
  });
  const foodOnly = estimateLagosBudget({
    days: 2,
    area: "mainland",
    vibe: "budget",
    activities: ["dining"],
  });
  assert.ok(foodOnly.totalNgn < full.totalNgn);
  assert.equal(foodOnly.lines.some((line) => line.id === "beach"), false);
});
