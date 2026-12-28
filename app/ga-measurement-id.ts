/** Production Dirty December GA4 web stream (property 566048221). */
export const DEFAULT_GA_MEASUREMENT_ID = "G-WHF2P9X0Y6";

function disabled(value: string) {
  const lower = value.toLowerCase();
  return lower === "off" || lower === "false" || lower === "0" || lower === "none";
}

/**
 * Prefer NEXT_PUBLIC_GA_MEASUREMENT_ID, then NEXT_PUBLIC_GA_ID.
 * Set either to "off" to disable GA.
 * If both are unset, fall back to the Dirty December stream on every environment
 * so production, preview and local pages can load the same tag.
 */
export function resolveGaMeasurementId(): string | null {
  const raw = (
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ??
    process.env.NEXT_PUBLIC_GA_ID ??
    ""
  ).trim();
  if (raw) {
    if (disabled(raw)) return null;
    return raw;
  }
  return DEFAULT_GA_MEASUREMENT_ID;
}
