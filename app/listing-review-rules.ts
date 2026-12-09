export type ListingReviewKind = "event" | "place";
export const listingReviewSlug = /^[a-z0-9][a-z0-9-]{0,199}$/;
export const reviewReturnCookie = "dd_review_return";

export function listingReviewHref(kind: ListingReviewKind, slug: string) {
  return `/${kind === "event" ? "events" : "place"}/${slug}#visitor-reviews`;
}

export function safeReviewReturn(value: unknown): string | null {
  return typeof value === "string" && /^\/(?:events|place)\/[a-z0-9][a-z0-9-]{0,199}#visitor-reviews$/.test(value)
    ? value : null;
}

export function reviewInput(kind: unknown, slug: unknown, rating: unknown, text: unknown) {
  if ((kind !== "event" && kind !== "place") || typeof slug !== "string" || !listingReviewSlug.test(slug)) return null;
  if (typeof rating !== "string" || !/^[1-5]$/.test(rating) || typeof text !== "string") return null;
  const body = text.trim();
  if (body.length < 10 || body.length > 800) return null;
  return { kind, slug, score: Number(rating), body };
}
