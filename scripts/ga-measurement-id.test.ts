import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_GA_MEASUREMENT_ID, resolveGaMeasurementId } from "../app/ga-measurement-id";

const keys = ["NEXT_PUBLIC_GA_MEASUREMENT_ID", "NEXT_PUBLIC_GA_ID"] as const;

function withEnv(values: Partial<Record<(typeof keys)[number], string | undefined>>, run: () => void) {
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  for (const key of keys) {
    const value = values[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  try {
    run();
  } finally {
    for (const key of keys) {
      const value = previous[key];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test("GA measurement ID falls back to the Dirty December stream", () => {
  withEnv({}, () => {
    assert.equal(resolveGaMeasurementId(), DEFAULT_GA_MEASUREMENT_ID);
    assert.equal(DEFAULT_GA_MEASUREMENT_ID, "G-WHF2P9X0Y6");
  });
});

test("GA measurement ID prefers the existing env var, then NEXT_PUBLIC_GA_ID", () => {
  withEnv({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TESTMEASURE" }, () => {
    assert.equal(resolveGaMeasurementId(), "G-TESTMEASURE");
  });
  withEnv({ NEXT_PUBLIC_GA_ID: "G-FROMGAID" }, () => {
    assert.equal(resolveGaMeasurementId(), "G-FROMGAID");
  });
  withEnv({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "off" }, () => {
    assert.equal(resolveGaMeasurementId(), null);
  });
});
