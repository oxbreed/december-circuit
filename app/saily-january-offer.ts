// Saily Partnership's campaign, as communicated 30 December 2026.
// Dates are accounted for in UTC (the correspondence does not specify a timezone).
export const SAILY_OFFER_START = Date.parse("2027-01-04T00:00:00Z");
export const SAILY_OFFER_END = Date.parse("2027-01-29T00:00:00Z");

export function sailyJanuaryOfferActive(now: number = Date.now()): boolean {
  return now >= SAILY_OFFER_START && now < SAILY_OFFER_END;
}
