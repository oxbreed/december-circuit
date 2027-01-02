export type TrafficCountry = { code: string; raw: number; automated: number };

export const trafficSource = "Dirty December first-party pageview log";
export const trafficMethod = "v2: excludes recognisable bot, crawler, headless browser and automation user agents";
export const trafficLimit = "Pageviews, not unique visitors or sessions. Country is an approximate network location, not the visitor’s residence. VPNs, proxies and mobile networks can affect it. City is not recorded here. Some automation, owner/QA traffic or missed views may remain. Historical country codes use the collection rules in place when recorded. Not reconciled with Vercel Analytics.";

export function parseTrafficCountries(value: unknown, pageViews: number): TrafficCountry[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const seen = new Set<string>();
  const rows: TrafficCountry[] = [];
  for (const row of value as TrafficCountry[]) {
    if (!row || typeof row.code !== "string" || !/^(?:[A-Z]{2}|Unknown)$/.test(row.code) ||
      !Number.isSafeInteger(row.raw) || !Number.isSafeInteger(row.automated) ||
      row.automated < 0 || row.raw < row.automated || seen.has(row.code)) return undefined;
    seen.add(row.code);
    rows.push(row);
  }
  return trafficTotals(rows).filtered === pageViews ? rows : undefined;
}

export function countryLabel(code: string) {
  return code === "Unknown" ? code : new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
}

export function trafficTotals(rows: TrafficCountry[]) {
  let raw = 0;
  let automated = 0;
  for (const row of rows) { raw += row.raw; automated += row.automated; }
  return { raw, automated, filtered: raw - automated };
}

export function trafficCsv(rows: TrafficCountry[], start: string, end: string) {
  const totals = trafficTotals(rows);
  const data = [
    ["Scope", "Country code", "Country", "Filtered pageviews", "Likely automated pageviews", "Raw pageviews",
      "Share of filtered pageviews (%)", "Period start (UTC, inclusive)", "Period end (UTC, exclusive)", "Source", "Method", "Limits"],
    ["Total", "", "All countries", totals.filtered, totals.automated, totals.raw, totals.filtered ? "100.00" : "", start, end,
      trafficSource, trafficMethod, trafficLimit],
    ...rows.map(({code, raw, automated}) => ["Country", code === "Unknown" ? "" : code, countryLabel(code), raw - automated,
      automated, raw, totals.filtered ? (100 * (raw - automated) / totals.filtered).toFixed(2) : "",
      start, end, trafficSource, trafficMethod, trafficLimit]),
  ];
  return "\uFEFF" + data.map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(",")).join("\r\n") + "\r\n";
}
