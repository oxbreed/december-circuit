import type { Metadata } from "next";
import { Suspense } from "react";
import { loadTrafficPanel } from "../../admin-traffic";
import { AdminShell } from "../../components/admin-shell";
import {
  AdminTrafficSectionFallback,
  AdminTrafficView,
} from "../../components/admin-traffic-section";

export const metadata: Metadata = {
  title: "Traffic and monetization preview",
  robots: { index: false, follow: false },
};

async function PreviewTrafficBody() {
  const report = await loadTrafficPanel({ preview: true });
  return <AdminTrafficView report={report} preview />;
}

/** Visual QA only. Live inventory and readiness; private click rows stay closed. */
export default function AdminTrafficPreviewPage() {
  return (
    <div data-preview="admin-traffic">
      <p className="mx-auto max-w-6xl px-4 pt-6 text-[11px] uppercase tracking-[0.2em] text-muted sm:px-6">
        Preview · live inventory, private metrics closed
      </p>
      <AdminShell email="preview" section="traffic" preview>
        <Suspense fallback={<AdminTrafficSectionFallback />}>
          <PreviewTrafficBody />
        </Suspense>
      </AdminShell>
    </div>
  );
}
