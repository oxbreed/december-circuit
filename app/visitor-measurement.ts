/** Analytics are limited to consenting visitors on the public production site. */
export function isProductionAnalyticsHost(host: string): boolean {
  return ["www.dirtydecember.info", "dirtydecember.info"].includes(host.toLowerCase());
}

export function measuredPath(value: unknown): string | null {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return null;
  const path = value.split(/[?#]/, 1)[0];
  if (/^\/(?:admin|api|auth|preview|sign-in|go)(?:\/|$)/i.test(path)) return null;
  return path.slice(0, 512);
}

/** Same-origin browser beacons only, plus an explicit analytics consent cookie. */
export function eligibleAnalyticsRequest(request: Request, consent: boolean): boolean {
  if (!consent) return false;
  try {
    const url = new URL(request.url);
    return url.protocol === "https:" && isProductionAnalyticsHost(url.hostname) &&
      request.headers.get("origin") === url.origin;
  } catch { return false; }
}

export function approximateEdgeCountry(value: string | null): string | null {
  const code = value?.trim().toUpperCase() ?? "";
  return /^[A-Z]{2}$/.test(code) && code !== "XX" && code !== "ZZ" ? code : null;
}

export function referrerOrigin(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin.slice(0, 512);
  } catch { return null; }
}

/** GA4 batch reports: one full-period total, daily views, country views and city views.
 * Do not sum daily active users or city users to compute a distinct visitor count.
 */
type MetricRow = { dimensionValues?: { value?: string }[]; metricValues?: { value?: string }[] };
type Report = { rows?: MetricRow[]; rowCount?: number; metadata?: { subjectToThresholding?: boolean } };
function count(value: unknown): number {
  const n = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : NaN;
  if (!Number.isSafeInteger(n) || n < 0) throw new Error("Invalid GA4 metric");
  return n;
}
function rows(report: Report): MetricRow[] {
  return Array.isArray(report.rows) ? report.rows : [];
}
function label(value?: string): string {
  return !value || value === "(not set)" ? "Unknown" : value.slice(0, 100);
}
export function parseGa4VisitorReports(input: unknown) {
  if (!input || typeof input !== "object") throw new Error("Invalid GA4 report");
  const reports = (input as { reports?: Report[] }).reports;
  if (!Array.isArray(reports) || reports.length !== 4 || reports.some(r => !r || typeof r !== "object")) throw new Error("Incomplete GA4 report");
  const totalRows = rows(reports[0]);
  if (totalRows.length > 1) throw new Error("GA4 totals must be undimensioned");
  const data = totalRows[0]?.metricValues;
  const [users, sessions, pageViews] = totalRows.length ? [count(data?.[0]?.value), count(data?.[1]?.value), count(data?.[2]?.value)] : [0, 0, 0];
  const series = rows(reports[1]).map(row => {
    const raw = row.dimensionValues?.[0]?.value ?? "";
    if (!/^\d{8}$/.test(raw)) throw new Error("Invalid GA4 date");
    return { day: `${raw.slice(0,4)}-${raw.slice(4,6)}-${raw.slice(6,8)}`, value: count(row.metricValues?.[0]?.value) };
  });
  if (typeof reports[2].rowCount === "number" && reports[2].rowCount !== rows(reports[2]).length) throw new Error("Incomplete GA4 country report");
  const countries = rows(reports[2]).map(row => ({ label: label(row.dimensionValues?.[0]?.value), views: count(row.metricValues?.[0]?.value) }));
  const cities = rows(reports[3]).map(row => {
    const country = label(row.dimensionValues?.[0]?.value);
    const city = label(row.dimensionValues?.[1]?.value);
    return { label: `${city}, ${country}`, views: count(row.metricValues?.[0]?.value) };
  });
  return { users, sessions, pageViews, series, countries,
    cities: cities.filter(row => row.views >= 5).slice(0, 10),
    noData: totalRows.length === 0 || (users === 0 && sessions === 0 && pageViews === 0),
    thresholded: reports.some(r => r.metadata?.subjectToThresholding === true),
  };
}
