import assert from "node:assert/strict";
import test from "node:test";
import { lagosHubPages } from "../app/lagos-guides";
import {
  googleServiceAccountConfigured,
  parseGoogleServiceAccount,
} from "../app/google-service-account";
import { DEFAULT_GA_MEASUREMENT_ID } from "../app/ga-measurement-id";

test("Lagos hub inventory lists the five year-round pages", () => {
  assert.equal(lagosHubPages.length, 5);
  assert.deepEqual(
    lagosHubPages.map((page) => page.path),
    [
      "/lagos",
      "/lagos/affordable-restaurants-jollof",
      "/lagos/beach-resorts-weekend-getaways",
      "/lagos/birthday-date-night-hangouts",
      "/lagos/weekend-budget-calculator",
    ],
  );
});

test("GA4 measurement ID used by the readiness card is the Dirty December stream", () => {
  assert.equal(DEFAULT_GA_MEASUREMENT_ID, "G-WHF2P9X0Y6");
});

test("service-account parser accepts JSON and rejects junk without throwing", () => {
  assert.equal(parseGoogleServiceAccount(null), null);
  assert.equal(parseGoogleServiceAccount("not-json"), null);
  assert.equal(parseGoogleServiceAccount("{}"), null);
  const parsed = parseGoogleServiceAccount(
    JSON.stringify({
      client_email: "metrics@example.iam.gserviceaccount.com",
      private_key: "-----BEGIN PRIVATE KEY-----\nabc\n-----END PRIVATE KEY-----\n",
      project_id: "dirty-december",
    }),
  );
  assert.equal(parsed?.clientEmail, "metrics@example.iam.gserviceaccount.com");
  assert.equal(parsed?.projectId, "dirty-december");
  assert.match(parsed?.privateKey ?? "", /BEGIN PRIVATE KEY/);
});

test("service-account configured check stays false when env is empty", () => {
  assert.equal(googleServiceAccountConfigured({}), false);
});
