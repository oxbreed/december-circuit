"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { onCLS, onINP, onLCP, type Metric } from "web-vitals";
import { measuredPath, referrerOrigin } from "../visitor-measurement";

function shouldSkipPath(path: string) {
  return measuredPath(path) === null;
}

function sendJson(url: string, body: string) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(url, blob)) return;
    }
  } catch {
    // Fall through to fetch.
  }

  void fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    // Best-effort; never block navigation.
  });
}

function PageviewBeacon() {
  const pathname = usePathname();
  const lastSent = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || shouldSkipPath(pathname)) { lastSent.current = null; return; }

    const path = measuredPath(pathname);
    if (!path) return;
    if (lastSent.current === path) return;
    const previousPath = lastSent.current;
    lastSent.current = path;

    const body = JSON.stringify({
      path: path.length > 512 ? path.slice(0, 512) : path,
      referrer: previousPath ? window.location.origin : typeof document !== "undefined" ? referrerOrigin(document.referrer) : null,
    });

    sendJson("/api/analytics/pageview", body);
  }, [pathname]);

  return null;
}

function WebVitalsBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || shouldSkipPath(pathname)) return;

    const report = (metric: Metric) => {
      const path = pathname.length > 512 ? pathname.slice(0, 512) : pathname;
      sendJson(
        "/api/analytics/web-vital",
        JSON.stringify({
          path,
          metric: metric.name,
          value: metric.value,
          rating: metric.rating,
        }),
      );
    };

    onLCP(report);
    onINP(report);
    onCLS(report);
  }, [pathname]);

  return null;
}

export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const lastSent = useRef<string | null>(null);

  useEffect(() => {
    if (!measurementId || typeof window === "undefined") return;
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    const disabled = w as unknown as Record<string, unknown>;
    const disableKey = `ga-disable-${measurementId}`;
    const pagePath = measuredPath(pathname);
    disabled[disableKey] = !pagePath;
    if (!pagePath) {
      lastSent.current = null;
      return;
    }
    w.dataLayer = w.dataLayer || [];
    if (typeof w.gtag !== "function") {
      w.gtag = function gtag() {
        // Google documents the arguments-object queue format.
        // eslint-disable-next-line prefer-rest-params -- use the Google tag’s documented queue format
        w.dataLayer?.push(arguments);
      };
    }
    const existing = document.querySelector(`script[data-ga-id="${measurementId}"]`);
    if (!existing) {
      w.gtag("js", new Date());
      // Rollout prerequisite: disable enhanced-measurement history pageviews
      // in this GA4 stream before using explicitly measured route views.
      w.gtag("config", measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      script.dataset.gaId = measurementId;
      document.head.appendChild(script);
    }
    if (lastSent.current !== pagePath) {
      const previousPath = lastSent.current;
      lastSent.current = pagePath;
      w.gtag("event", "page_view", {
        page_path: pagePath,
        page_location: window.location.origin + pagePath,
        page_title: document.title,
        page_referrer: previousPath ? window.location.origin + previousPath : referrerOrigin(document.referrer) ?? "",
      });
    }
    return () => { disabled[disableKey] = true; };
  }, [measurementId, pathname]);

  return null;
}

export function SiteAnalytics() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
      <Suspense fallback={null}>
        <PageviewBeacon />
        <WebVitalsBeacon />
      </Suspense>
    </>
  );
}
