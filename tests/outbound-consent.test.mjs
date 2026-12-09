import assert from "node:assert/strict";
import test from "node:test";
import { hasAnalyticsConsentCookie } from "../app/analytics-consent.ts";
test("accepts only an explicit opt-in cookie on the request", () => {
  for (const header of ["dd_analytics_consent=accepted", "other=value; dd_analytics_consent=accepted; pref=1"]) {
    assert.equal(hasAnalyticsConsentCookie(header), true);
  }
});
test("fails closed for missing, declined, malformed or conflicting consent", () => {
  for (const header of [null, "", "dd_analytics_consent=rejected",
    "foo=dd_analytics_consent=accepted", "dd_analytics_consent=ACCEPTED",
    "dd_analytics_consent=accepted=extra", "dd_analytics_consent=%",
    "dd_analytics_consent=accepted; dd_analytics_consent=rejected"]) {
    assert.equal(hasAnalyticsConsentCookie(header), false);
  }
});
