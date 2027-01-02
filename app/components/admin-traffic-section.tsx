import Link from "next/link";
import { connection } from "next/server";
import {
  loadTrafficPanel,
  trafficDeepLinks,
  type CountResult,
  type GoogleMetricsResult,
  type TrafficPanelReport,
} from "../admin-traffic";
import { hrefForSection } from "../admin-routes";
import { formatLondonStamp } from "../admin-format";
import type { GoogleDayPoint } from "../google-metrics";

function formatCount(value: number) {
  return value.toLocaleString("en-GB");
}

function countLabel(result: CountResult, empty: string) {
  if (result.reason === "ok" && result.count !== null) return formatCount(result.count);
  if (result.reason === "preview") return "Sign in";
  if (result.reason === "no-key") return "No key";
  if (result.reason === "needs-migration") return "Needs DB";
  if (result.reason === "forbidden") return "Closed";
  return empty;
}

function countHint(result: CountResult, ready: string) {
  if (result.reason === "ok") return ready;
  if (result.reason === "preview") return "Private counts stay behind admin sign-in.";
  if (result.reason === "no-key") return "The server key is not set.";
  if (result.reason === "needs-migration") return "The matching table is not on the project yet.";
  if (result.reason === "forbidden") return "Admin sign-in is required.";
  return "This count could not be read.";
}

function StatCard({
  label,
  value,
  hint,
  href,
}: {
  label: string;
  value: string;
  hint: string;
  href?: string;
}) {
  return (
    <li className="border border-ink/15 bg-chart px-4 py-4">
      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-2 font-display text-3xl leading-none tracking-tight tabular-nums">{value}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{hint}</p>
      {href ? (
        <p className="mt-2">
          <Link href={href} className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Open
          </Link>
        </p>
      ) : null}
    </li>
  );
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex border border-ink/20 bg-chart px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:border-oxide hover:text-oxide"
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <span className="sr-only"> (leaves this site)</span>
    </a>
  );
}

function MiniBars({ series, label }: { series: GoogleDayPoint[]; label: string }) {
  if (series.length === 0) {
    return <p className="mt-3 text-sm leading-6 text-muted">No daily rows in this 28-day window.</p>;
  }
  const max = Math.max(...series.map((point) => point.value), 1);
  return (
    <div className="mt-3">
      <p className="sr-only">{label}</p>
      <ol className="flex h-24 items-end gap-px" aria-hidden="true">
        {series.map((point) => (
          <li
            key={point.day}
            className="min-w-0 flex-1 bg-lagoon/80"
            style={{ height: `${Math.max(4, Math.round((point.value / max) * 100))}%` }}
            title={`${point.day}: ${formatCount(point.value)}`}
          />
        ))}
      </ol>
      <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted">
        {series[0]?.day} – {series[series.length - 1]?.day}
      </p>
    </div>
  );
}

function GoogleBlock({ google }: { google: GoogleMetricsResult }) {
  if (google.status === "unset") {
    return (
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        {google.note}. Until then this card stays on live readiness checks and first-party
        counts. No placeholder traffic numbers are shown.
      </p>
    );
  }
  if (google.status === "invalid" || google.status === "error") {
    return <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{google.note}</p>;
  }

  return (
    <div className="mt-4 grid gap-3 lg:grid-cols-2">
      <div className="border border-ink/15 bg-paper px-4 py-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">GA4 · last 28 days</p>
        {google.ga4?.noData ? (
          <p className="mt-3 text-sm leading-6 text-muted">No GA4 measurements received for this period. Visitor and city counts are unavailable; this is not proof of zero site traffic.</p>
        ) : google.ga4 ? (
          <>
            <p className="mt-2 font-display text-3xl leading-none tracking-tight tabular-nums">
              {formatCount(google.ga4.pageViews)}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              {formatCount(google.ga4.users)} active users · {formatCount(google.ga4.sessions)} sessions
            </p>
            <MiniBars series={google.ga4.series} label="GA4 daily page views" />
            <p className="mt-2 text-xs text-muted">Consent-based GA4 data; country and city are approximate network locations, not GPS or homes. All reported countries and top cities by pageviews; city groups under five views are omitted. {google.ga4.thresholded ? "Google has applied data thresholding." : ""}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[{ name: `All reported countries (${google.ga4.countries.length})`, rows: google.ga4.countries }, { name: "Cities", rows: google.ga4.cities }].map(group => (
                <div key={group.name}>
                  <h4 className="text-xs font-semibold">{group.name}</h4>
                  {group.rows.length ? <ul className="mt-1 text-sm leading-6">{group.rows.map(row => (
                    <li key={row.label} className="flex justify-between gap-2"><span>{row.label}</span><span>{formatCount(row.views)}</span></li>
                  ))}</ul> : <p className="text-xs text-muted">No reportable location data.</p>}
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm leading-6 text-muted">{google.ga4Error}</p>
        )}
      </div>
      <div className="border border-ink/15 bg-paper px-4 py-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Search Console · last 28 days</p>
        {google.gsc ? (
          <>
            <p className="mt-2 font-display text-3xl leading-none tracking-tight tabular-nums">
              {formatCount(google.gsc.clicks)}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              {formatCount(google.gsc.impressions)} impressions
              {google.gsc.ctr !== null ? ` · ${(google.gsc.ctr * 100).toFixed(1)}% CTR` : ""}
              {google.gsc.position !== null ? ` · avg position ${google.gsc.position.toFixed(1)}` : ""}
            </p>
            <MiniBars series={google.gsc.series} label="Search Console daily clicks" />
          </>
        ) : (
          <p className="mt-3 text-sm leading-6 text-muted">{google.gscError}</p>
        )}
      </div>
    </div>
  );
}

export function AdminTrafficView({
  report,
  preview = false,
}: {
  report: TrafficPanelReport;
  preview?: boolean;
}) {
  const { inventory, monetization, readiness } = report;
  return (
    <section className="min-w-0" data-admin-panel="traffic">
      <h2 className="font-display text-3xl leading-none tracking-tight">Traffic & Monetization</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        Live inventory, partner activity, and search readiness for dirtydecember.info. Counts
        come from the directory, Supabase, and optional Google APIs. Missing sources stay
        blank rather than filled with sample figures.
      </p>

      <h3 className="mt-8 text-[11px] uppercase tracking-[0.18em] text-muted">Site & content inventory</h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Live events"
          value={formatCount(inventory.events)}
          hint="Unexpired events currently listed on the public site."
          href={preview ? "/events" : hrefForSection("events")}
        />
        <StatCard
          label="Featured this season"
          value={formatCount(inventory.featured)}
          hint="Homepage featured rail, including automatic extras still in season."
          href="/#featured"
        />
        <StatCard
          label="Lagos hub pages"
          value={formatCount(inventory.lagosPages.length)}
          hint="Year-round Lagos hub plus the four new guide pages."
          href="/lagos"
        />
      </ul>
      <ul className="mt-3 grid gap-2">
        {inventory.lagosPages.map((page) => (
          <li key={page.path} className="border border-ink/15 bg-chart px-4 py-3 text-sm leading-6">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{page.kicker}</p>
            <Link href={page.path} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
              {page.title}
            </Link>
            <p className="text-muted">{page.path}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-[11px] uppercase tracking-[0.18em] text-muted">
        Monetization & affiliate activity
      </h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Outbound clicks · 30 days"
          value={countLabel(monetization.clicks30d, "Unavailable")}
          hint={countHint(monetization.clicks30d, "Consented /go/, ticket, and sponsor clicks.")}
          href={preview ? undefined : hrefForSection("affiliates")}
        />
        <StatCard
          label="Earning clicks · 30 days"
          value={countLabel(monetization.earningClicks30d, "Unavailable")}
          hint={countHint(monetization.earningClicks30d, "Clicks marked earning because a partner ID is on.")}
        />
        <StatCard
          label="First-party page views · 7 days"
          value={countLabel(monetization.pageViews7d, "Unavailable")}
          hint={countHint(monetization.pageViews7d, "From the first-party page_views table.")}
          href={preview ? undefined : hrefForSection("dashboard")}
        />
        <StatCard
          label="Featured / placement inquiries"
          value={countLabel(monetization.placementInquiries, "Unavailable")}
          hint={countHint(
            monetization.placementInquiries,
            monetization.pendingPlacements.reason === "ok" && monetization.pendingPlacements.count !== null
              ? `${formatCount(monetization.pendingPlacements.count)} still pending in Approvals.`
              : "Get featured placement submissions on file.",
          )}
          href={preview ? undefined : hrefForSection("approvals")}
        />
        <StatCard
          label="Partnership support messages"
          value={countLabel(monetization.partnershipMessages, "Unavailable")}
          hint={countHint(monetization.partnershipMessages, "Support inbox rows tagged Partnership or placement.")}
          href={preview ? undefined : hrefForSection("support", { topic: "partnership" })}
        />
      </ul>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{monetization.conciergeNote}</p>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
        `/go/` redirects already log consented clicks after the response is sent, and public
        pages fire GA4 events such as `outbound_go` and `featured_enquiry`. Redirects stay
        intact if logging is unavailable.
      </p>

      <h4 className="mt-6 text-[11px] uppercase tracking-[0.18em] text-muted">Recent outbound clicks</h4>
      {monetization.recentClicks.reason === "preview" ? (
        <p className="mt-3 text-sm leading-7 text-muted">
          Click rows stay behind admin sign-in. Open `/admin?section=traffic` after signing in.
        </p>
      ) : monetization.recentClicks.reason === "no-key" ? (
        <p className="mt-3 text-sm leading-7 text-muted">Clicks are unavailable because the server key is not set.</p>
      ) : monetization.recentClicks.reason === "error" ? (
        <p className="mt-3 text-sm leading-7 text-muted">
          Outbound clicks could not be read. If the table is still missing, apply the outbound_clicks
          migration.
        </p>
      ) : monetization.recentClicks.rows.length === 0 ? (
        <p className="mt-3 text-sm leading-7 text-ink">No outbound clicks are on file yet.</p>
      ) : (
        <ul className="mt-3 grid gap-2">
          {monetization.recentClicks.rows.slice(0, 12).map((row) => (
            <li key={row.id} className="border border-ink/15 bg-chart px-4 py-3 text-sm leading-6">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                {row.kind} · {formatLondonStamp(row.ts)}
              </p>
              <p>
                {row.partner}
                {row.target ? `: ${row.target}` : ""}
              </p>
              <p className="text-muted">
                {[row.placement, row.from_path, row.country, row.earning ? "earning" : null]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      )}

      <h3 className="mt-10 text-[11px] uppercase tracking-[0.18em] text-muted">
        Analytics & search readiness
      </h3>
      <ul className="mt-3 grid gap-3">
        {[readiness.ga4, readiness.searchConsole, readiness.sitemap].map((item) => (
          <li key={item.label} className="flex flex-wrap items-start justify-between gap-3 border border-ink/15 bg-chart px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm leading-6 text-ink">{item.label}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
            </div>
            <span
              className={`inline-flex shrink-0 border px-2 py-1 text-[10px] uppercase tracking-[0.16em] ${
                item.ready ? "border-lagoon/40 text-lagoon" : "border-ink/15 text-muted"
              }`}
            >
              {item.ready ? "Ready" : "Check"}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3">
        <a
          href="/sitemap.xml"
          className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide"
        >
          Open /sitemap.xml
        </a>
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        <li>
          <ExternalLink href={trafficDeepLinks.ga4Realtime} label="GA4 Realtime" />
        </li>
        <li>
          <ExternalLink href={trafficDeepLinks.ga4Reports} label="GA4 Reports" />
        </li>
        <li>
          <ExternalLink href={trafficDeepLinks.searchConsole} label="Search Console" />
        </li>
        <li>
          <ExternalLink href={trafficDeepLinks.cjAffiliate} label="CJ Affiliate" />
        </li>
        <li>
          <ExternalLink href={trafficDeepLinks.payoneer} label="Payoneer" />
        </li>
      </ul>

      <h3 className="mt-10 text-[11px] uppercase tracking-[0.18em] text-muted">Live Google metrics</h3>
      <GoogleBlock google={report.google} />
    </section>
  );
}

export async function AdminTrafficSection() {
  await connection();
  const report = await loadTrafficPanel();
  return <AdminTrafficView report={report} />;
}

export function AdminTrafficSectionFallback() {
  return (
    <section className="min-w-0">
      <h2 className="font-display text-3xl leading-none tracking-tight">Traffic & Monetization</h2>
      <p className="mt-3 text-sm leading-7 text-muted">Loading traffic and monetization…</p>
    </section>
  );
}
