import "server-only";
import { createSign } from "node:crypto";
import {
  googleServiceAccountRaw,
  parseGoogleServiceAccount,
  type GoogleServiceAccount,
} from "./google-service-account";

export const GA4_PROPERTY_ID = "566048221";
export const GSC_SITE_URL = "https://www.dirtydecember.info/";
export const GOOGLE_CONNECT_NOTE =
  "Connect Google Service Account in Vercel for inline live charts";

export type GoogleDayPoint = { day: string; value: number };

export type GoogleGa4Report = {
  users: number;
  sessions: number;
  pageViews: number;
  series: GoogleDayPoint[];
};

export type GoogleGscReport = {
  clicks: number;
  impressions: number;
  ctr: number | null;
  position: number | null;
  series: GoogleDayPoint[];
};

export type GoogleMetricsResult =
  | { status: "unset"; note: typeof GOOGLE_CONNECT_NOTE }
  | { status: "invalid"; note: string }
  | { status: "error"; note: string }
  | {
      status: "ok";
      propertyId: string;
      siteUrl: string;
      ga4: GoogleGa4Report | null;
      gsc: GoogleGscReport | null;
      ga4Error: string | null;
      gscError: string | null;
    };

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPES = [
  "https://www.googleapis.com/auth/analytics.readonly",
  "https://www.googleapis.com/auth/webmasters.readonly",
].join(" ");

function b64url(input: Buffer | string) {
  return Buffer.from(input).toString("base64url");
}

function signJwt(account: GoogleServiceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(
    JSON.stringify({
      iss: account.clientEmail,
      scope: SCOPES,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    }),
  );
  const unsigned = `${header}.${claim}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  return `${unsigned}.${signer.sign(account.privateKey, "base64url")}`;
}

async function fetchJson(url: string, init: RequestInit) {
  const response = await fetch(url, {
    ...init,
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  const text = await response.text();
  let body: unknown = null;
  if (text) {
    try {
      body = JSON.parse(text) as unknown;
    } catch {
      body = null;
    }
  }
  return { ok: response.ok, status: response.status, body };
}

async function accessToken(account: GoogleServiceAccount) {
  const assertion = signJwt(account);
  const { ok, body } = await fetchJson(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!ok || !body || typeof body !== "object") return null;
  const token = (body as { access_token?: unknown }).access_token;
  return typeof token === "string" && token ? token : null;
}

function asNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}

function ga4Day(raw: string) {
  if (/^\d{8}$/.test(raw)) return `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`;
  return raw;
}

async function loadGa4(token: string, propertyId: string): Promise<GoogleGa4Report> {
  const { ok, status, body } = await fetchJson(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dateRanges: [{ startDate: "28daysAgo", endDate: "yesterday" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }],
        dimensions: [{ name: "date" }],
        orderBys: [{ dimension: { dimensionName: "date" } }],
      }),
    },
  );
  if (!ok || !body || typeof body !== "object") {
    throw new Error(`GA4 report failed (${status}).`);
  }
  const rows = Array.isArray((body as { rows?: unknown }).rows)
    ? ((body as { rows: unknown[] }).rows)
    : [];
  let users = 0;
  let sessions = 0;
  let pageViews = 0;
  const series: GoogleDayPoint[] = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const dims = (row as { dimensionValues?: { value?: string }[] }).dimensionValues ?? [];
    const mets = (row as { metricValues?: { value?: string }[] }).metricValues ?? [];
    const day = ga4Day(dims[0]?.value ?? "");
    const dayUsers = asNumber(mets[0]?.value);
    const daySessions = asNumber(mets[1]?.value);
    const dayViews = asNumber(mets[2]?.value);
    users += dayUsers;
    sessions += daySessions;
    pageViews += dayViews;
    if (day) series.push({ day, value: dayViews });
  }
  return { users, sessions, pageViews, series };
}

async function loadGsc(token: string, siteUrl: string): Promise<GoogleGscReport> {
  const end = new Date();
  end.setUTCDate(end.getUTCDate() - 1);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 27);
  const startDate = start.toISOString().slice(0, 10);
  const endDate = end.toISOString().slice(0, 10);
  const encoded = encodeURIComponent(siteUrl);
  const { ok, status, body } = await fetchJson(
    `https://www.googleapis.com/webmasters/v3/sites/${encoded}/searchAnalytics/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: ["date"],
        rowLimit: 28,
      }),
    },
  );
  if (!ok || !body || typeof body !== "object") {
    throw new Error(`Search Console report failed (${status}).`);
  }
  const rows = Array.isArray((body as { rows?: unknown }).rows)
    ? ((body as { rows: unknown[] }).rows)
    : [];
  let clicks = 0;
  let impressions = 0;
  let positionWeight = 0;
  const series: GoogleDayPoint[] = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const keys = (row as { keys?: string[] }).keys ?? [];
    const dayClicks = asNumber((row as { clicks?: unknown }).clicks);
    const dayImpressions = asNumber((row as { impressions?: unknown }).impressions);
    const dayPosition = asNumber((row as { position?: unknown }).position);
    clicks += dayClicks;
    impressions += dayImpressions;
    positionWeight += dayPosition * dayImpressions;
    if (keys[0]) series.push({ day: keys[0], value: dayClicks });
  }
  return {
    clicks,
    impressions,
    ctr: impressions > 0 ? clicks / impressions : null,
    position: impressions > 0 ? positionWeight / impressions : null,
    series,
  };
}

export async function loadGoogleMetrics(): Promise<GoogleMetricsResult> {
  const raw = googleServiceAccountRaw();
  if (!raw) return { status: "unset", note: GOOGLE_CONNECT_NOTE };
  const account = parseGoogleServiceAccount(raw);
  if (!account) {
    return {
      status: "invalid",
      note: "GOOGLE_SERVICE_ACCOUNT_JSON is set but could not be read as a service-account key.",
    };
  }

  const propertyId = process.env.GA4_PROPERTY_ID?.trim() || GA4_PROPERTY_ID;
  const siteUrl = process.env.GOOGLE_SEARCH_CONSOLE_SITE?.trim() || GSC_SITE_URL;

  try {
    const token = await accessToken(account);
    if (!token) {
      return { status: "error", note: "Google refused the service-account token request." };
    }
    const [ga4, gsc] = await Promise.allSettled([
      loadGa4(token, propertyId),
      loadGsc(token, siteUrl),
    ]);
    return {
      status: "ok",
      propertyId,
      siteUrl,
      ga4: ga4.status === "fulfilled" ? ga4.value : null,
      gsc: gsc.status === "fulfilled" ? gsc.value : null,
      ga4Error: ga4.status === "rejected" ? "GA4 did not return a 28-day report." : null,
      gscError: gsc.status === "rejected" ? "Search Console did not return a 28-day report." : null,
    };
  } catch {
    return { status: "error", note: "Live Google metrics could not be loaded." };
  }
}
