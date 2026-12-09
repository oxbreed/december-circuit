"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAdminService } from "./admin-guard";
import { isEventExpired } from "./event-expiry";
import { livePlaceBySlug, reviewEventBySlug } from "./live-directory";
import { listingReviewHref, reviewInput, type ListingReviewKind } from "./listing-review-rules";
import { createServiceClient } from "./supabase/server";
import { getDirectoryUser } from "./supabase/session";

export type ListingReviewState = { ok: boolean; message: string };
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export async function saveListingReview(
  kind: ListingReviewKind, slug: string, _previous: ListingReviewState, form: FormData,
): Promise<ListingReviewState> {
  const input = reviewInput(kind, slug, form.get("score"), form.get("body"));
  if (!input) return { ok: false, message: "Choose a star rating and write 10–800 characters." };
  const user = await getDirectoryUser();
  if (!user) return { ok: false, message: "Sign in to leave a review." };
  if (kind === "event") {
    const event = await reviewEventBySlug(slug);
    if (!event?.canonical || !isEventExpired(event.event)) {
      return { ok: false, message: "Reviews open after the event ends." };
    }
  } else if (!(await livePlaceBySlug(slug))) {
    return { ok: false, message: "This place is unavailable." };
  }
  const db = createServiceClient();
  if (!db) return { ok: false, message: "Reviews are temporarily unavailable." };
  const { error } = await db.from("listing_reviews").upsert({
    subject_kind: kind, subject_slug: slug, author_id: user.id, score: input.score,
    body: input.body, status: "pending", updated_at: new Date().toISOString(), revision: randomUUID(),
  }, { onConflict: "subject_kind,subject_slug,author_id" });
  if (error) return { ok: false, message: "Your review couldn’t be saved. Please try again." };
  revalidatePath(listingReviewHref(kind, slug).split("#")[0]);
  revalidatePath("/admin");
  return { ok: true, message: "Thanks. Your review is awaiting moderation." };
}

export async function moderateListingReview(_previous: ListingReviewState, form: FormData): Promise<ListingReviewState> {
  const gate = await requireAdminService();
  if (!gate.ok) return { ok: false, message: "Admin access is required." };
  const id = form.get("id");
  const revision = form.get("revision");
  const decision = form.get("decision");
  if (typeof id !== "string" || !uuid.test(id) || typeof revision !== "string" || !uuid.test(revision) ||
      (decision !== "published" && decision !== "hidden")) {
    return { ok: false, message: "That review action is invalid." };
  }
  const { data, error } = await gate.supabase.from("listing_reviews")
    .update({ status: decision, revision: randomUUID(), updated_at: new Date().toISOString() })
    .eq("id", id).eq("revision", revision)
    .select("subject_kind,subject_slug").maybeSingle();
  if (error || !data) return { ok: false, message: "The review may have changed. Refresh and try again." };
  revalidatePath(listingReviewHref(data.subject_kind, data.subject_slug).split("#")[0]);
  revalidatePath("/admin");
  return { ok: true, message: decision === "published" ? "Review published." : "Review hidden." };
}
