import Link from "next/link";
import { requireAdminService } from "../admin-guard";
import { createServiceClient } from "../supabase/server";
import { getDirectoryUser } from "../supabase/session";
import { listingReviewHref, showVisitorReviewSection, type ListingReviewKind } from "../listing-review-rules";
import { ReviewModerationForm, VisitorReviewForm } from "./listing-review-forms";

export async function VisitorReviews({ kind, slug, open = true }: { kind: ListingReviewKind; slug: string; open?: boolean }) {
  const db = createServiceClient();
  const user = db && open ? await getDirectoryUser() : null;
  const [published, own] = db ? await Promise.all([
    db.from("listing_reviews").select("id,body,score").eq("subject_kind", kind).eq("subject_slug", slug)
      .eq("status", "published").order("updated_at", { ascending: false }).limit(12),
    user ? db.from("listing_reviews").select("body,score,status,revision").eq("subject_kind", kind)
      .eq("subject_slug", slug).eq("author_id", user.id).maybeSingle() : Promise.resolve(null),
  ]) : [null, null];
  const publishedCount = published?.data?.length ?? 0;
  // Keep upcoming events compact, but let places receive their first review.
  if (!showVisitorReviewSection({ kind, open, publishedCount, available: Boolean(published && !published.error) })) return null;
  return <section id="visitor-reviews" className="mt-9 scroll-mt-28 border-t border-ink/10 py-7" aria-labelledby="visitor-reviews-title">
    <h2 id="visitor-reviews-title" className="font-display text-3xl">Visitor reviews</h2>
    {published?.data?.length ? <ul className="mt-4 space-y-3">
      {published.data.map(row => <li key={row.id} className="border border-ink/15 p-3">
        <p className="text-sm font-semibold">{row.score}/5 stars · Visitor review</p>
        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6">{row.body}</p>
      </li>)}
    </ul> : <p className="mt-2 text-sm text-muted">{!published || published.error ? "Reviews are temporarily unavailable." : "No visitor reviews yet. Been here? Share your own experience and help someone plan their visit."}</p>}
    {!open ? <p className="mt-3 text-sm">Reviews open after this event ends.</p> : published && !published.error && !own?.error ? (
      <div className="mt-4">
        {own?.data?.status === "pending" && <p className="mb-2 text-sm">Your review is awaiting moderation.</p>}
        {user ? <VisitorReviewForm key={own?.data?.revision ?? "new"} kind={kind} slug={slug} existing={own?.data ?? undefined} /> :
          <Link className="inline-flex bg-ink px-4 py-3 text-sm text-chart" href={`/sign-in?next=${encodeURIComponent(listingReviewHref(kind, slug))}`}>Sign in to leave a review</Link>}
      </div>
    ) : null}
  </section>;
}

export async function ListingReviewModeration() {
  const gate = await requireAdminService();
  if (!gate.ok) return null;
  const [pending, published] = await Promise.all(["pending", "published"].map(status => gate.supabase.from("listing_reviews")
    .select("id,subject_kind,subject_slug,score,body,status,revision").eq("status", status)
    .order("updated_at", { ascending: status === "pending" }).limit(100)));
  return <section className="min-w-0">
    <h2 className="font-display text-3xl">Reviews</h2>
    <p className="mt-2 text-sm text-muted">Moderate spam, abuse and private information. Honest criticism is welcome.</p>
    {[pending, published].map((result, i) => <section key={i} className="mt-6" aria-label={i ? "Published reviews" : "Pending reviews"}>
      <h3 className="font-semibold">{i ? "Published reviews (latest 100)" : "Pending reviews (oldest 100)"}</h3>
      {result.error ? <p>Could not read reviews.</p> : !result.data?.length ? <p className="text-sm text-muted">No reviews.</p> :
        <ul className="mt-2 space-y-3">{result.data.map(row => <li key={row.id} className="border p-3">
          <Link className="underline" href={listingReviewHref(row.subject_kind, row.subject_slug)}>{row.subject_slug}</Link> · {row.score}/5
          <p className="mt-2 whitespace-pre-wrap break-words">{row.body}</p>
          <ReviewModerationForm id={row.id} revision={row.revision} status={row.status} />
        </li>)}</ul>}
    </section>)}
  </section>;
}
