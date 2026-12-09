import { loadAdminDashboard, parseDashboardRange } from "../../../admin-dashboard";
import { trafficCsv } from "../../../traffic-report";

const privateHeaders = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const range = parseDashboardRange(query.get("range") ?? undefined);
  const requested = query.get("end");
  const endMs = requested ? Date.parse(requested) : NaN;
  const now = Date.now();
  const snapshot = Number.isFinite(endMs) && endMs <= now && endMs >= now - 24 * 3600_000 && endMs % 60_000 === 0
    ? new Date(endMs).toISOString() : undefined;
  const { report, reason } = await loadAdminDashboard(range, snapshot);
  if (reason === "forbidden") return new Response("Admin only.", { status: 403, headers: privateHeaders });
  if (reason !== "ok" || !report.trafficCountries) {
    return new Response("Traffic report unavailable. No partial export was produced.", { status: 503, headers: privateHeaders });
  }
  if (requested && !snapshot) return new Response("Refresh Insights before downloading this report.", { status: 400, headers: privateHeaders });
  return new Response(trafficCsv(report.trafficCountries, report.periodStart, report.periodEnd), {
    headers: { ...privateHeaders, "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="dirty-december-traffic-${range}-${report.periodEnd.slice(0, 10)}.csv"` },
  });
}
