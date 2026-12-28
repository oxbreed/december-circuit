"use client";

import { useMemo, useState } from "react";
import { places } from "../places";
import { placeTripId } from "../trip";
import { resolveTripItem } from "./trip-rows";
import { setTripDay, useTripItems } from "./trip-storage";

function itineraryText(items: ReturnType<typeof useTripItems>) {
  const lines = ["My Lagos trip — dirtydecember.info", ""];
  const grouped = new Map<string, string[]>();
  for (const item of items) {
    const row = resolveTripItem(item);
    const key = item.day ? `Day ${item.day}` : row.kind;
    const list = grouped.get(key) ?? [];
    list.push(`${row.name}${row.meta ? ` — ${row.meta}` : ""}`);
    grouped.set(key, list);
  }
  for (const [group, rows] of grouped) {
    lines.push(group);
    for (const row of rows) lines.push(`- ${row}`);
    lines.push("");
  }
  return lines.join("\n").trim();
}

export function LagosTripItinerary() {
  const items = useTripItems();
  const [copied, setCopied] = useState(false);
  const lagosPlaces = useMemo(
    () =>
      items.filter((item) => {
        if (item.kind !== "place") return false;
        const place = places.find((row) => placeTripId(row) === item.id);
        return place?.city === "Lagos";
      }),
    [items],
  );

  if (items.length === 0) return null;

  async function copy() {
    const text = itineraryText(items);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function share() {
    const text = itineraryText(items);
    if (navigator.share) {
      try {
        await navigator.share({ title: "My Lagos trip", text });
        return;
      } catch {
        // Fall through to copy if the visitor cancels or share is blocked.
      }
    }
    await copy();
  }

  return (
    <section className="mt-6 border border-ink/15 bg-chart px-5 py-5" aria-labelledby="lagos-itinerary">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lagoon">My Lagos trip</p>
      <h3 id="lagos-itinerary" className="mt-2 font-display text-2xl tracking-tight">
        Shortlist and itinerary
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted">
        Saved in this browser. Group Lagos stops by day, then copy or share the list. Sign-in is
        not required.
      </p>
      {lagosPlaces.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {lagosPlaces.map((item) => {
            const row = resolveTripItem(item);
            return (
              <li key={`${item.kind}-${item.id}`} className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-3">
                <span className="text-sm text-ink">{row.name}</span>
                <label className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted">
                  Day
                  <select
                    className="min-h-10 border border-ink/15 bg-paper px-2 text-sm text-ink"
                    value={item.day ?? ""}
                    onChange={(event) =>
                      setTripDay(item, event.target.value ? Number(event.target.value) : undefined)
                    }
                  >
                    <option value="">Unscheduled</option>
                    {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </label>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-muted">Save a Lagos venue to build a day-by-day shortlist.</p>
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={copy}
          className="inline-flex border border-ink/25 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide"
        >
          {copied ? "Copied" : "Copy itinerary"}
        </button>
        <button
          type="button"
          onClick={share}
          className="inline-flex bg-ink px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-chart"
        >
          Share itinerary
        </button>
      </div>
    </section>
  );
}
