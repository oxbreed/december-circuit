"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  areaLabel,
  budgetShareText,
  estimateLagosBudget,
  formatGbp,
  formatNgn,
  formatUsd,
  vibeLabel,
  type ActivityId,
  type TripArea,
  type VibeTier,
} from "../lagos-budget";
import {
  lagosHangoutsPath,
  lagosHubPath,
  lagosResortsPath,
  lagosRestaurantsPath,
} from "../lagos-guides";
import { siteUrl } from "../site";
import { trackClick } from "./tracked-link";

const link = "underline decoration-ink/30 underline-offset-4 hover:text-oxide";
const chip =
  "inline-flex min-h-11 items-center border px-4 text-sm";

const activities: { id: ActivityId; label: string }[] = [
  { id: "dining", label: "Dining" },
  { id: "beach", label: "Beach resort" },
  { id: "nightlife", label: "Nightlife / concerts" },
  { id: "transport", label: "Airport / transport" },
];

export function LagosBudgetCalculator() {
  const [days, setDays] = useState(3);
  const [area, setArea] = useState<TripArea>("island");
  const [vibe, setVibe] = useState<VibeTier>("mid");
  const [selected, setSelected] = useState<ActivityId[]>([
    "dining",
    "beach",
    "nightlife",
    "transport",
  ]);
  const [copied, setCopied] = useState(false);

  const estimate = useMemo(
    () => estimateLagosBudget({ days, area, vibe, activities: selected }),
    [days, area, vibe, selected],
  );
  const share = budgetShareText(estimate, `${siteUrl}/lagos/weekend-budget-calculator`);
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(share)}`;
  const twitter = `https://twitter.com/intent/tweet?text=${encodeURIComponent(share)}`;

  function toggle(id: ActivityId) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
    setCopied(false);
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(share);
      setCopied(true);
      trackClick("budget_copy", { days, area, vibe });
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <form className="border border-ink/15 bg-chart px-5 py-6" onSubmit={(event) => event.preventDefault()}>
        <h2 className="font-display text-3xl tracking-tight">Build the estimate</h2>
        <label className="mt-6 block text-sm font-medium text-ink" htmlFor="lagos-days">
          Trip length: {days} day{days === 1 ? "" : "s"}
        </label>
        <input
          id="lagos-days"
          type="range"
          min={1}
          max={14}
          value={days}
          onChange={(event) => {
            setDays(Number(event.target.value));
            setCopied(false);
          }}
          className="mt-3 w-full accent-oxide"
        />

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-ink">Area focus</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["mainland", "island", "both"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={area === value}
                onClick={() => {
                  setArea(value);
                  setCopied(false);
                }}
                className={`${chip} ${area === value ? "border-oxide font-semibold text-oxide" : "border-ink/20 text-ink hover:border-oxide"}`}
              >
                {areaLabel[value]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-ink">Vibe tier</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["budget", "mid", "baller"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={vibe === value}
                onClick={() => {
                  setVibe(value);
                  setCopied(false);
                }}
                className={`${chip} ${vibe === value ? "border-oxide font-semibold text-oxide" : "border-ink/20 text-ink hover:border-oxide"}`}
              >
                {vibeLabel[value]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-ink">Activities</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {activities.map((item) => {
              const on = selected.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(item.id)}
                  className={`${chip} ${on ? "border-oxide font-semibold text-oxide" : "border-ink/20 text-ink hover:border-oxide"}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </form>

      <section aria-live="polite" className="border border-ink bg-paper px-5 py-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">Share card</p>
        <h2 className="mt-2 font-display text-3xl tracking-tight">Your planning total</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          {estimate.days} day{estimate.days === 1 ? "" : "s"} · {areaLabel[estimate.area]} ·{" "}
          {vibeLabel[estimate.vibe]}
        </p>
        <p className="mt-4 font-display text-4xl leading-none tracking-tight">{formatNgn(estimate.totalNgn)}</p>
        <p className="mt-2 text-sm leading-7 text-muted">
          {formatGbp(estimate.totalGbp)} · {formatUsd(estimate.totalUsd)}
        </p>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {estimate.lines.map((line) => (
            <li key={line.id} className="flex items-start justify-between gap-4 py-3 text-sm leading-6">
              <span>
                <span className="block font-medium text-ink">{line.label}</span>
                <span className="block text-muted">{line.note}</span>
              </span>
              <span className="shrink-0 font-medium text-ink">{formatNgn(line.ngn)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void copySummary()}
            className="inline-flex min-h-11 items-center bg-ink px-4 text-[11px] uppercase tracking-[0.16em] text-chart"
          >
            {copied ? "Copied" : "Copy summary"}
          </button>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center border border-ink/25 px-4 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide"
            onClick={() => trackClick("budget_share", { channel: "whatsapp", days, area, vibe })}
          >
            Share on WhatsApp
          </a>
          <a
            href={twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center border border-ink/25 px-4 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide"
            onClick={() => trackClick("budget_share", { channel: "x", days, area, vibe })}
          >
            Share on X
          </a>
        </div>
        <p className="mt-5 text-sm leading-7 text-muted">
          Next:{" "}
          <Link href={lagosRestaurantsPath} className={link}>
            restaurants
          </Link>
          {" · "}
          <Link href={lagosResortsPath} className={link}>
            beach resorts
          </Link>
          {" · "}
          <Link href={lagosHangoutsPath} className={link}>
            hangouts
          </Link>
          {" · "}
          <Link href="/events?city=Lagos" className={link}>
            Lagos events
          </Link>
          {" · "}
          <Link href={lagosHubPath} className={link}>
            Lagos hub
          </Link>
        </p>
      </section>
    </div>
  );
}
