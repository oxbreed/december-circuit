"use client";

import { useActionState } from "react";
import { moderateListingReview, saveListingReview } from "../listing-review-actions";
import type { ListingReviewKind } from "../listing-review-rules";

const initial = { ok: false, message: "" };

export function VisitorReviewForm({ kind, slug, existing }: {
  kind: ListingReviewKind; slug: string; existing?: { body: string; score: number };
}) {
  const [response, submit, pending] = useActionState(saveListingReview.bind(null, kind, slug), initial);
  return <form action={submit} className="mt-5 grid max-w-xl gap-3">
    <fieldset disabled={pending}>
      <legend className="mb-2 text-sm font-semibold">Your rating</legend>
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((score) => <label key={score} className="flex min-h-11 items-center gap-1 border border-ink/20 px-2 text-sm">
          <input name="score" required type="radio" value={score} defaultChecked={existing?.score === score} aria-label={`${score} out of 5 stars`} /> {score} ★
        </label>)}
      </div>
    </fieldset>
    <label className="grid gap-1 text-sm">What should someone know before they go?
      <textarea required minLength={10} maxLength={800} rows={4} name="body" defaultValue={existing?.body} className="ledger-input" />
    </label>
    <p className="text-xs text-muted">Share your own experience. Leave out names, contact details and booking references. Your account details won’t be shown. New or edited reviews are checked before publishing.</p>
    <button type="submit" disabled={pending} className="w-fit bg-ink px-4 py-3 text-sm text-chart disabled:opacity-60">{pending ? "Saving…" : existing ? "Submit edit for review" : "Submit review"}</button>
    {response.message && <p role={response.ok ? "status" : "alert"} className="text-sm">{response.message}</p>}
  </form>;
}

export function ReviewModerationForm({ id, revision, status }: { id: string; revision: string; status: string }) {
  const [response, submit, pending] = useActionState(moderateListingReview, initial);
  return <form action={submit} className="mt-2 flex flex-wrap gap-2">
    <input type="hidden" name="id" value={id} /><input type="hidden" name="revision" value={revision} />
    {status !== "published" && <button disabled={pending} name="decision" value="published" className="min-h-11 border px-3">Publish</button>}
    {status !== "hidden" && <button disabled={pending} name="decision" value="hidden" className="min-h-11 border px-3">Hide</button>}
    {response.message && <p role={response.ok ? "status" : "alert"}>{response.message}</p>}
  </form>;
}
