import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import {
  loadAdminDashboard,
  parseDashboardRange,
  periodFor,
  rangeLabel,
  type ActivityItem,
  type CountRow,
  type DashboardKpis,
  type DashboardRange,
  type DashboardReport,
  type DashboardWidget,
  type VitalTile,
} from "../admin-dashboard";
import { AdminDashboardChart, AdminDashboardChartLegend } from "./admin-dashboard-chart";
import { countryLabel, trafficLimit, trafficMethod, trafficTotals } from "../traffic-report";
import { AdminDashboardRange } from "./admin-dashboard-range";

function formatDelta(value: number | null) {
  if (value === null) return { text: "No previous period", tone: "text-muted" };
  if (value === 0) return { text: "No change", tone: "text-muted" };
  const rounded = Math.abs(value) >= 10 ? Math.round(value) : Math.round(value * 10) / 10;
  const sign = value > 0 ? "+" : "";
  return {
    text: `${sign}${rounded}% vs previous period`,
    tone: value > 0 ? "text-lagoon" : "text-oxide",
  };
}

function formatCount(value: number) {
  return value.toLocaleString("en-GB");
}

function formatPercent(value: number | null) {
  if (value === null) return "No data";
  const pct = value * 100;
  if (pct === 0) return "0%";
  if (pct < 0.1) return "<0.1%";
  if (pct < 10) return `${pct.toFixed(1)}%`;
  return `${Math.round(pct)}%`;
}

function formatVital(tile: VitalTile) {
  if (tile.p75 === null) return "No data";
  if (tile.unit === "score") return tile.p75 < 0.01 ? tile.p75.toFixed(3) : tile.p75.toFixed(2);
  if (tile.p75 >= 1000) return `${(tile.p75 / 1000).toFixed(1)}s`;
  return `${Math.round(tile.p75)}ms`;
}

function vitalLabel(rating: VitalTile["rating"]) {
  if (rating === "good") return "Good";
  if (rating === "needs-improvement") return "Needs improvement";
  if (rating === "poor") return "Poor";
  return "No samples";
}

function vitalTone(rating: VitalTile["rating"]) {
  if (rating === "good") return "text-lagoon";
  if (rating === "needs-improvement") return "text-brass";
  if (rating === "poor") return "text-oxide";
  return "text-muted";
}

function formatStamp(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

function formatRangeBounds(startIso: string, endIso: string) {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return "";
  return `${fmt.format(start)} to ${fmt.format(end)} London time`;
}

function KpiCard({
  label,
  value,
  delta,
  note,
  hideDelta = false,
}: {
  label: string;
  value: string;
  delta: number | null;
  note?: string;
  hideDelta?: boolean;
}) {
  const change = formatDelta(delta);
  return (
    <li className="border border-ink/15 bg-chart px-4 py-4">
      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-2 font-display text-2xl leading-none tracking-tight whitespace-nowrap tabular-nums sm:text-3xl">{value}</p>
      {hideDelta ? null : <p className={`mt-2 text-sm leading-6 ${change.tone}`}>{change.text}</p>}
      {note ? <p className="mt-1 text-sm leading-6 text-muted">{note}</p> : null}
    </li>
  );
}

function Widget({
  title,
  widget,
  empty,
  children,
}: {
  title: string;
  widget: DashboardWidget<unknown>;
  empty?: string;
  children: ReactNode;
}) {
  return (
    <section className="border border-ink/15 bg-chart px-4 py-4">
      <h3 className="text-[11px] uppercase tracking-[0.18em] text-muted">{title}</h3>
      {widget.reason ? (
        <p className="mt-3 text-sm leading-7 text-muted">{widget.reason}</p>
      ) : !widget.data || (Array.isArray(widget.data) && widget.data.length === 0) ? (
        <p className="mt-3 text-sm leading-7 text-muted">{empty ?? "No data in this period."}</p>
      ) : (
        <div className="mt-3">{children}</div>
      )}
    </section>
  );
}

function RankedList({ rows }: { rows: CountRow[] }) {
  const max = Math.max(...rows.map((row) => row.count), 1);
  return (
    <ul className="grid gap-2">
      {rows.map((row) => (
        <li key={row.label} className="min-w-0">
          <div className="flex items-baseline justify-between gap-3 text-sm leading-6">
            {row.href ? (
              <Link
                href={row.href}
                className="min-w-0 truncate underline decoration-ink/30 underline-offset-4 hover:text-oxide"
              >
                {row.label}
              </Link>
            ) : (
              <span className="min-w-0 truncate" title={row.label}>
                {row.label}
              </span>
            )}
            <span className="shrink-0 tabular-nums text-muted">{formatCount(row.count)}</span>
          </div>
          <div className="mt-1 h-1 bg-paper-deep" aria-hidden="true">
            <div
              className="h-1 bg-lagoon/70"
              style={{ width: `${Math.max(6, Math.round((row.count / max) * 100))}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function KpiGrid({ widget, report }: { widget: DashboardWidget<DashboardKpis>; report: DashboardReport }) {
  if (!widget.ok || !widget.data) {
    return (
      <p className="mt-6 text-sm leading-7 text-muted">
        {widget.reason ?? "Totals unavailable."}
      </p>
    );
  }
  const k = widget.data;
  const totals = report.trafficCountries ? trafficTotals(report.trafficCountries) : null;
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <KpiCard
        label="Filtered pageviews"
        value={formatCount(k.pageViews)}
        delta={k.pageViewsDelta}
      />
      <KpiCard
        label="Likely automated pageviews"
        value={totals ? formatCount(totals.automated) : "Unavailable"}
        delta={null}
        hideDelta
        note={totals ? `${formatCount(totals.raw)} raw pageviews before filtering. Not a visitor count.` : undefined}
      />
      <KpiCard label="Outbound clicks" value={formatCount(k.clicks)} delta={k.clicksDelta} />
      <KpiCard
        label="Clicks per filtered pageview"
        value={formatPercent(k.ctr)}
        delta={k.ctrDelta}
        note="All recorded outbound clicks divided by filtered pageviews. Not a conversion rate."
      />
      <KpiCard
        label="Tagged affiliate clicks"
        value={formatCount(k.earningClicks)}
        delta={k.earningClicksDelta}
        note="A tracking tag was present. This does not confirm bookings or revenue."
      />
      <KpiCard label="Submissions" value={formatCount(k.submissions)} delta={k.submissionsDelta} />
    </ul>
  );
}

function ActivityList({ items }: { items: ActivityItem[] }) {
  return (
    <ol className="grid gap-3">
      {items.map((item) => (
        <li key={item.id} className="border-t border-ink/10 pt-3 first:border-t-0 first:pt-0">
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
            {item.kind === "click" ? "Click" : "Submission"} · {formatStamp(item.ts)}
          </p>
          <p className="mt-1 text-sm leading-6 text-ink">{item.title}</p>
          <p className="text-sm leading-6 text-muted">{item.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function AdminDashboardView({
  report,
}: {
  report: DashboardReport;
}) {
  const bounds = formatRangeBounds(report.periodStart, report.periodEnd);

  return (
    <section className="min-w-0" data-admin-analytics="insights">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-3xl leading-none tracking-tight">Dashboard / Insights</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
            First-party traffic for dirtydecember.info. {rangeLabel(report.range)}. {bounds}.
            Pageviews exclude recognisable automation. They do not measure unique visitors.
          </p>
        </div>
        <AdminDashboardRange range={report.range} />
      </div>

      <KpiGrid widget={report.kpis} report={report} />

      <div className="mt-6">
        <Widget
          title="Page views and clicks"
          widget={
            report.series.ok && report.series.data && report.series.data.every((p) => p.pageViews === 0 && p.clicks === 0)
              ? { ok: true, reason: null, data: [] }
              : report.series
          }
          empty="No traffic in this period yet."
        >
          {report.series.data ? (<><AdminDashboardChartLegend /><AdminDashboardChart series={report.series.data} /></>) : null}
        </Widget>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-2">
        <Widget title="Top pages" widget={report.topPages} empty="No pages recorded in this period.">
          {report.topPages.data ? <RankedList rows={report.topPages.data} /> : null}
        </Widget>
        <Widget
          title="Top referrers"
          widget={report.topReferrers}
          empty="No external referrers in this period."
        >
          {report.topReferrers.data ? <RankedList rows={report.topReferrers.data} /> : null}
        </Widget>
        <Widget
          title="Countries"
          widget={report.topCountries}
          empty="No country data in this period."
        >
          {report.topCountries.data ? <RankedList rows={report.topCountries.data} /> : null}
        </Widget>
        <Widget title="Devices" widget={report.topDevices} empty="No device data in this period.">
          {report.topDevices.data ? <RankedList rows={report.topDevices.data} /> : null}
        </Widget>
        <Widget title="Browsers" widget={report.topBrowsers} empty="No browser data in this period.">
          {report.topBrowsers.data ? <RankedList rows={report.topBrowsers.data} /> : null}
        </Widget>
        <Widget
          title="Partners"
          widget={report.topPartners}
          empty="No partner clicks in this period."
        >
          {report.topPartners.data ? <RankedList rows={report.topPartners.data} /> : null}
        </Widget>
        <Widget
          title="Placements"
          widget={report.topPlacements}
          empty="No placement labels in this period."
        >
          {report.topPlacements.data ? <RankedList rows={report.topPlacements.data} /> : null}
        </Widget>
        <Widget
          title="Paths that sent clicks"
          widget={report.topClickPaths}
          empty="No click source paths in this period."
        >
          {report.topClickPaths.data ? <RankedList rows={report.topClickPaths.data} /> : null}
        </Widget>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-2">
        <Widget
          title="Core Web Vitals, p75"
          widget={report.vitals}
          empty="No Web Vitals samples in this period."
        >
          {report.vitals.data ? (
            <ul className="grid gap-3 sm:grid-cols-3">
              {report.vitals.data.map((tile) => (
                <li key={tile.metric}>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{tile.metric}</p>
                  <p
                    className={`mt-1 font-display text-3xl leading-none tracking-tight tabular-nums ${vitalTone(tile.rating)}`}
                  >
                    {formatVital(tile)}
                  </p>
                  <p className={`mt-2 text-sm leading-6 ${vitalTone(tile.rating)}`}>
                    {vitalLabel(tile.rating)}
                    {tile.samples > 0 ? ` · ${formatCount(tile.samples)} samples` : ""}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
        </Widget>
        <Widget
          title="Recent activity"
          widget={report.activity}
          empty="No clicks or submissions in this period."
        >
          {report.activity.data ? <ActivityList items={report.activity.data} /> : null}
        </Widget>
      </div>
    </section>
  );
}

function DashboardHeader({ range }: { range: DashboardRange }) {
  const period = periodFor(range);
  const bounds = formatRangeBounds(period.start.toISOString(), period.end.toISOString());
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 className="font-display text-3xl leading-none tracking-tight">Dashboard / Insights</h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
          First-party traffic for dirtydecember.info. {rangeLabel(range)}. {bounds}.
          Pageviews exclude recognisable automation. They do not measure unique visitors.
        </p>
      </div>
      <AdminDashboardRange range={range} />
    </div>
  );
}

function WidgetFallback({ title, tall = false }: { title: string; tall?: boolean }) {
  return (
    <section className="border border-ink/15 bg-chart px-4 py-4">
      <h3 className="text-[11px] uppercase tracking-[0.18em] text-muted">{title}</h3>
      <p className={`mt-3 text-sm leading-7 text-muted ${tall ? "min-h-40" : ""}`}>Loading…</p>
    </section>
  );
}

async function KpisBlock({ range }: { range: DashboardRange }) {
  const { report } = await loadAdminDashboard(range);
  return <KpiGrid widget={report.kpis} report={report} />;
}

async function SeriesBlock({ range }: { range: DashboardRange }) {
  const { report } = await loadAdminDashboard(range);
  return (
    <Widget
      title="Page views and clicks"
      widget={
        report.series.ok && report.series.data && report.series.data.every((p) => p.pageViews === 0 && p.clicks === 0)
          ? { ok: true, reason: null, data: [] }
          : report.series
      }
      empty="No traffic in this period yet."
    >
      {report.series.data ? (
        <>
          <AdminDashboardChartLegend />
          <AdminDashboardChart series={report.series.data} />
        </>
      ) : null}
    </Widget>
  );
}

async function CountryTrafficBlock({ range }: { range: DashboardRange }) {
  const { report } = await loadAdminDashboard(range);
  const rows = report.trafficCountries;
  if (!rows) return <p className="mt-6 text-sm text-muted">The full country report is unavailable. No partial export is offered.</p>;
  const totals = trafficTotals(rows);
  const params = new URLSearchParams({ range, end: report.periodEnd });
  return <section className="mt-6 border border-ink/15 bg-chart p-4" aria-labelledby="country-traffic-heading">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 id="country-traffic-heading" className="text-sm font-semibold">Traffic by country · all recorded locations ({rows.length})</h3>
      <a className="text-sm underline underline-offset-4" href={`/api/admin/traffic-report?${params}`}>Download country report (CSV)</a>
    </div>
    <p className="mt-2 text-xs leading-5 text-muted">{trafficMethod}. {trafficLimit} For consent-based visitor and approximate city statistics, see <Link href="/admin?section=traffic" className="underline underline-offset-4">Google Analytics reporting</Link> when connected and receiving data.</p>
    <p className="mt-1 text-xs leading-5 text-muted">UTC: {report.periodStart} to {report.periodEnd} (end exclusive).</p>
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-96 text-left text-sm tabular-nums">
        <thead><tr>
          <th scope="col">Country</th><th scope="col">Filtered pageviews</th><th scope="col">Likely automated</th><th scope="col">Raw</th>
        </tr></thead>
        <tbody>{rows.map((row) => <tr key={row.code} className="border-t border-ink/10">
          <th className="py-1 font-normal" scope="row">{countryLabel(row.code)}</th>
          <td>{formatCount(row.raw - row.automated)}</td><td>{formatCount(row.automated)}</td><td>{formatCount(row.raw)}</td>
        </tr>)}</tbody>
        <tfoot><tr className="border-t border-ink/20 font-semibold">
          <th scope="row">Total</th><td>{formatCount(totals.filtered)}</td><td>{formatCount(totals.automated)}</td><td>{formatCount(totals.raw)}</td>
        </tr></tfoot>
      </table>
    </div>
  </section>;
}

async function TopsBlock({ range }: { range: DashboardRange }) {
  const { report } = await loadAdminDashboard(range);
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Widget title="Top pages" widget={report.topPages} empty="No pages recorded in this period.">
        {report.topPages.data ? <RankedList rows={report.topPages.data} /> : null}
      </Widget>
      <Widget
        title="Top referrers"
        widget={report.topReferrers}
        empty="No external referrers in this period."
      >
        {report.topReferrers.data ? <RankedList rows={report.topReferrers.data} /> : null}
      </Widget>

      <Widget title="Devices" widget={report.topDevices} empty="No device data in this period.">
        {report.topDevices.data ? <RankedList rows={report.topDevices.data} /> : null}
      </Widget>
      <Widget title="Browsers" widget={report.topBrowsers} empty="No browser data in this period.">
        {report.topBrowsers.data ? <RankedList rows={report.topBrowsers.data} /> : null}
      </Widget>
      <Widget title="Partners" widget={report.topPartners} empty="No partner clicks in this period.">
        {report.topPartners.data ? <RankedList rows={report.topPartners.data} /> : null}
      </Widget>
      <Widget
        title="Placements"
        widget={report.topPlacements}
        empty="No placement labels in this period."
      >
        {report.topPlacements.data ? <RankedList rows={report.topPlacements.data} /> : null}
      </Widget>
      <Widget
        title="Paths that sent clicks"
        widget={report.topClickPaths}
        empty="No click source paths in this period."
      >
        {report.topClickPaths.data ? <RankedList rows={report.topClickPaths.data} /> : null}
      </Widget>
    </div>
  );
}

async function VitalsActivityBlock({ range }: { range: DashboardRange }) {
  const { report } = await loadAdminDashboard(range);
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Widget
        title="Core Web Vitals, p75"
        widget={report.vitals}
        empty="No Web Vitals samples in this period."
      >
        {report.vitals.data ? (
          <ul className="grid gap-3 sm:grid-cols-3">
            {report.vitals.data.map((tile) => (
              <li key={tile.metric}>
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{tile.metric}</p>
                <p
                  className={`mt-1 font-display text-3xl leading-none tracking-tight tabular-nums ${vitalTone(tile.rating)}`}
                >
                  {formatVital(tile)}
                </p>
                <p className={`mt-2 text-sm leading-6 ${vitalTone(tile.rating)}`}>
                  {vitalLabel(tile.rating)}
                  {tile.samples > 0 ? ` · ${formatCount(tile.samples)} samples` : ""}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </Widget>
      <Widget
        title="Recent activity"
        widget={report.activity}
        empty="No clicks or submissions in this period."
      >
        {report.activity.data ? <ActivityList items={report.activity.data} /> : null}
      </Widget>
    </div>
  );
}

export async function AdminDashboardSection({
  range: rawRange,
}: {
  range?: string | string[];
}) {
  const range = parseDashboardRange(rawRange);
  return (
    <section className="min-w-0" data-admin-analytics="insights">
      <DashboardHeader range={range} />
      <Suspense
        fallback={
          <p className="mt-6 text-sm leading-7 text-muted">Loading totals…</p>
        }
      >
        <KpisBlock range={range} />
      </Suspense>
      <Suspense fallback={<p className="mt-6 text-sm text-muted">Loading country traffic…</p>}>
        <CountryTrafficBlock range={range} />
      </Suspense>
      <div className="mt-6">
        <Suspense fallback={<WidgetFallback title="Page views and clicks" tall />}>
          <SeriesBlock range={range} />
        </Suspense>
      </div>
      <div className="mt-6">
        <Suspense
          fallback={
            <div className="grid gap-3 lg:grid-cols-2">
              <WidgetFallback title="Top pages" />
              <WidgetFallback title="Top referrers" />
            </div>
          }
        >
          <TopsBlock range={range} />
        </Suspense>
      </div>
      <div className="mt-6">
        <Suspense
          fallback={
            <div className="grid gap-3 lg:grid-cols-2">
              <WidgetFallback title="Core Web Vitals, p75" />
              <WidgetFallback title="Recent activity" />
            </div>
          }
        >
          <VitalsActivityBlock range={range} />
        </Suspense>
      </div>
    </section>
  );
}

export function AdminDashboardSectionFallback() {
  const range = parseDashboardRange(undefined);
  return (
    <section className="min-w-0" data-admin-analytics="insights">
      <DashboardHeader range={range} />
      <p className="mt-6 text-sm leading-7 text-muted">Loading totals…</p>
    </section>
  );
}
