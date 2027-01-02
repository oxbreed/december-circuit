"use client";

import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { isProductionAnalyticsHost } from "../visitor-measurement";
import {
  ANALYTICS_CONSENT_CHANGE_EVENT,
  expireAnalyticsConsentIfStale,
  hasAnalyticsConsent,
} from "../analytics-consent";

const SiteAnalytics = lazy(() => import("./site-analytics").then((module) => ({ default: module.SiteAnalytics })));
const GoogleAnalytics = lazy(() =>
  import("./site-analytics").then((module) => ({ default: module.GoogleAnalytics })),
);

function subscribe(onStoreChange: () => void) {
  expireAnalyticsConsentIfStale();
  window.addEventListener(ANALYTICS_CONSENT_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(ANALYTICS_CONSENT_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getAllowedSnapshot() {
  return hasAnalyticsConsent();
}

function getServerAllowedSnapshot() {
  return false;
}

export function DeferredSiteAnalytics({ gaMeasurementId }: { gaMeasurementId?: string | null }) {
  const allowed = useSyncExternalStore(subscribe, getAllowedSnapshot, getServerAllowedSnapshot);
  const [pageReady, setPageReady] = useState(false);

  useEffect(() => {
    function start() {
      setPageReady(true);
    }

    if (document.readyState === "complete") {
      const timer = window.setTimeout(start, 0);
      return () => window.clearTimeout(timer);
    }

    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const eligible = allowed && pageReady && typeof window !== "undefined" && isProductionAnalyticsHost(window.location.hostname);
  return (
    <>
      {eligible && gaMeasurementId ? (
        <Suspense fallback={null}>
          <GoogleAnalytics measurementId={gaMeasurementId} />
        </Suspense>
      ) : null}
      {eligible ? (
        <Suspense fallback={null}>
          <SiteAnalytics />
        </Suspense>
      ) : null}
    </>
  );
}
