import assert from "node:assert/strict";
import test from "node:test";
import { sailyJanuaryOfferActive, SAILY_OFFER_START, SAILY_OFFER_END } from "../app/saily-january-offer";

test("Saily offer shows only 4–28 January inclusive in UTC", () => {
  assert.equal(sailyJanuaryOfferActive(SAILY_OFFER_START - 1), false);
  assert.equal(sailyJanuaryOfferActive(SAILY_OFFER_START), true);
  assert.equal(sailyJanuaryOfferActive(Date.parse("2027-01-28T23:59:59.999Z")), true);
  assert.equal(sailyJanuaryOfferActive(SAILY_OFFER_END), false);
  assert.equal(sailyJanuaryOfferActive(Date.parse("2028-01-04T10:00:00Z")), false);
});
