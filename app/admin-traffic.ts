import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { connection } from "next/server";
import { featuredRailFrom } from "./featured-rail";
import { selectAutoFeatured } from "./auto-featured";
import { resolveGaMeasurementId, DEFAULT_GA_MEASUREMENT_ID } from "./ga-measurement-id";
import { lagosHubPages } from "./lagos-guides";
import { liveEvents } from "./live-directory";
import { isMissingRelationError, requireAdminService } from "./admin-guard";
import { listOutboundClicks, type OutboundClickRow } from "./outbound-clicks";
import { summarizePageViews } from "./page-views";
import { loadGoogleMetrics, type GoogleMetricsResult } from "./google-metrics";

export type { GoogleMetricsResult };
import sitemap from "./sitemap";

export const GA4_PROPERTY_ID = "566048221";
export const GSC_PROPERTY_URL = "https://www.dirtydecember.info/";

export const trafficDeepLinks = {
  ga4Realtime: `https://analytics.google.com/analytics/web/#/p${GA4_PROPERTY_ID}/realtime/overview`,
  ga4Reports: `https://analytics.google.com/analytics/web/#/p${GA4_PROPERTY_ID}/reports/intelligenthome`,
  searchConsole: `https://search.google.com/search-console?resource_id=${encodeURIComponent(GSC_PROPERTY_URL)}`,
  cjAffiliate: "https://members.cj.com/",
  payoneer: "https://myaccount.payoneer.com/",
} as const;

export type TrafficInventory = {
  events: number;
  featured: number;
  lagosPages: { path: string; title: string; kicker: string }[];
};

export type CountResult =
  | { reason: "ok"; count: number }
  | { reason: "no-key" | "forbidden" | "error" | "needs-migration" | "preview"; count: null };

export type TrafficMonetization = {
  clicks30d: CountResult;
  earningClicks30d: CountResult;
  placementInquiries: CountResult;
  pendingPlacements: CountResult;
  partnershipMessages: CountResult;
  recentClicks: { reason: "ok" | "no-key" | "error" | "preview"; rows: OutboundClickRow[] };
  pageViews7d: CountResult;
  conciergeNote: string;
};

export type ReadinessItem = {
  label: string;
  ready: boolean;
  detail: string;
};

export type SearchReadiness = {
  ga4: ReadinessItem;
  searchConsole: ReadinessItem;
  sitemap: ReadinessItem;
};

export type TrafficPanelReport = {
  inventory: TrafficInventory;
  monetization: TrafficMonetization;
  readiness: SearchReadiness;
  google: GoogleMetricsResult;
};

const CONCIERGE_NOTE =
  "Lagos concierge requests (table, day pass, birthday setup) open a partners@ email. They are not stored in the database, so this panel does not invent a lead count.";

function emptyCount(reason: Exclude<CountResult["reason"], "ok">): CountResult {
  return { reason, count: null };
}

function daysAgoIso(days: number) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

export async function loadTrafficInventory(): Promise<TrafficInventory> {
  const events = await liveEvents();
  const { top, more } = featuredRailFrom(events);
  const automatic = selectAutoFeatured(
    events,
    [...top, ...more].map((card) => card.href),
  );
  return {
    events: events.length,
    featured: top.length + more.length + automatic.length,
    lagosPages: lagosHubPages.map((page) => ({
      path: page.path,
      title: page.title,
      kicker: page.kicker,
    })),
  };
}

export async function loadSearchReadiness(): Promise<SearchReadiness> {
  const gaId = resolveGaMeasurementId();
  const verificationFile = path.join(process.cwd(), "public", "googlee04c5399f26464ef.html");
  const htmlVerified = existsSync(verificationFile);
  const metaVerified = Boolean(
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
      "Y5s2QnYsanYgBAdOWnqfjoOg_21g3cE1RwBkcU5kx50",
  );

  let sitemapReady = false;
  let sitemapDetail = "Sitemap could not be generated.";
  try {
    const entries = await sitemap();
    const urls = new Set(entries.map((entry) => entry.url));
    const missingLagos = lagosHubPages.filter(
      (page) => ![...urls].some((url) => url.endsWith(page.path)),
    );
    const hasAdmin = [...urls].some((url) => url.includes("/admin"));
    sitemapReady = entries.length > 0 && missingLagos.length === 0 && !hasAdmin;
    sitemapDetail = sitemapReady
      ? `${entries.length} URLs, including the five Lagos hub pages. /admin is omitted.`
      : missingLagos.length
        ? `Sitemap is missing ${missingLagos.map((page) => page.path).join(", ")}.`
        : hasAdmin
          ? "Sitemap currently lists /admin."
          : "Sitemap returned no URLs.";
  } catch {
    sitemapReady = false;
  }

  return {
    ga4: {
      label: "Google Analytics 4 tag configuration",
      ready: Boolean(gaId),
      detail: gaId
        ? `Measurement ID ${gaId}${gaId === DEFAULT_GA_MEASUREMENT_ID ? " (built-in Dirty December stream)" : ""}. Property ${GA4_PROPERTY_ID}. Tag configured, data collection not verified.`
        : "GA4 is turned off by env.",
    },
    searchConsole: {
      label: "Search Console verification",
      ready: htmlVerified || metaVerified,
      detail: htmlVerified
        ? "Verified with /googlee04c5399f26464ef.html and the site ownership meta tag."
        : metaVerified
          ? "Ownership meta tag is present."
          : "No Search Console verification file or meta tag is on file.",
    },
    sitemap: {
      label: "Sitemap",
      ready: sitemapReady,
      detail: sitemapDetail,
    },
  };
}

export async function loadTrafficMonetization(options?: {
  preview?: boolean;
}): Promise<TrafficMonetization> {
  if (options?.preview) {
    return {
      clicks30d: emptyCount("preview"),
      earningClicks30d: emptyCount("preview"),
      placementInquiries: emptyCount("preview"),
      pendingPlacements: emptyCount("preview"),
      partnershipMessages: emptyCount("preview"),
      recentClicks: { reason: "preview", rows: [] },
      pageViews7d: emptyCount("preview"),
      conciergeNote: CONCIERGE_NOTE,
    };
  }

  const gate = await requireAdminService();
  if (!gate.ok) {
    const reason = gate.reason;
    return {
      clicks30d: emptyCount(reason),
      earningClicks30d: emptyCount(reason),
      placementInquiries: emptyCount(reason),
      pendingPlacements: emptyCount(reason),
      partnershipMessages: emptyCount(reason),
      recentClicks: { reason: reason === "forbidden" ? "error" : reason, rows: [] },
      pageViews7d: emptyCount(reason),
      conciergeNote: CONCIERGE_NOTE,
    };
  }

  const since = daysAgoIso(30);
  const clicks = await listOutboundClicks(40);
  const recentClicks =
    clicks.reason === "ok"
      ? { reason: "ok" as const, rows: clicks.rows }
      : { reason: clicks.reason, rows: [] as OutboundClickRow[] };

  const [clickCount, earningCount, placementCount, pendingPlacementCount, partnership] =
    await Promise.all([
      gate.supabase
        .from("outbound_clicks")
        .select("id", { count: "exact", head: true })
        .gte("ts", since),
      gate.supabase
        .from("outbound_clicks")
        .select("id", { count: "exact", head: true })
        .gte("ts", since)
        .eq("earning", true),
      gate.supabase
        .from("submissions")
        .select("id", { count: "exact", head: true })
        .eq("kind", "placement"),
      gate.supabase
        .from("submissions")
        .select("id", { count: "exact", head: true })
        .eq("kind", "placement")
        .eq("status", "unpublished"),
      gate.supabase
        .from("support_requests")
        .select("id", { count: "exact", head: true })
        .eq("topic", "partnership"),
    ]);

  const pageViews = await summarizePageViews();

  function fromQuery(
    result: { count: number | null; error: { code?: string; message?: string } | null },
  ): CountResult {
    if (result.error) {
      return emptyCount(isMissingRelationError(result.error) ? "needs-migration" : "error");
    }
    return { reason: "ok", count: result.count ?? 0 };
  }

  return {
    clicks30d: fromQuery(clickCount),
    earningClicks30d: fromQuery(earningCount),
    placementInquiries: fromQuery(placementCount),
    pendingPlacements: fromQuery(pendingPlacementCount),
    partnershipMessages: fromQuery(partnership),
    recentClicks,
    pageViews7d:
      pageViews.reason === "ok" || pageViews.reason === "empty"
        ? { reason: "ok", count: pageViews.summary?.last7d ?? 0 }
        : emptyCount(pageViews.reason === "forbidden" ? "forbidden" : pageViews.reason === "no-key" ? "no-key" : "error"),
    conciergeNote: CONCIERGE_NOTE,
  };
}

export async function loadTrafficPanel(options?: {
  preview?: boolean;
}): Promise<TrafficPanelReport> {
  await connection();
  const [inventory, monetization, readiness, google] = await Promise.all([
    loadTrafficInventory(),
    loadTrafficMonetization(options),
    loadSearchReadiness(),
    loadGoogleMetrics(),
  ]);
  return { inventory, monetization, readiness, google };
}
