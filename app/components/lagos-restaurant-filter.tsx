"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  lagosFoodAreas,
  type LagosAreaId,
  type ListedFoodSpot,
} from "../lagos-guides";

const link = "underline decoration-ink/30 underline-offset-4 hover:text-oxide";

type SpotRow = ListedFoodSpot & { href: string; outbound: boolean };

export function LagosRestaurantFilter({ spots }: { spots: SpotRow[] }) {
  const [area, setArea] = useState<LagosAreaId | "all">("all");
  const visibleAreas = area === "all" ? lagosFoodAreas : lagosFoodAreas.filter((item) => item.id === area);
  const visibleSpots = useMemo(
    () => (area === "all" ? spots : spots.filter((spot) => spot.areas.includes(area))),
    [area, spots],
  );

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by neighbourhood">
        <FilterChip active={area === "all"} onClick={() => setArea("all")}>
          All areas
        </FilterChip>
        {lagosFoodAreas.map((item) => (
          <FilterChip key={item.id} active={area === item.id} onClick={() => setArea(item.id)}>
            {item.name}
          </FilterChip>
        ))}
      </div>

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {visibleAreas.map((item) => (
          <li key={item.id} className="border border-ink/15 bg-chart px-5 py-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">
              {item.side} · {item.name}
            </p>
            <p className="mt-2 font-display text-2xl leading-none tracking-tight">
              Jollof {item.jollofBand}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">Sit-down {item.sitDownBand}</p>
            <p className="mt-3 text-sm leading-7 text-ink">{item.note}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 font-display text-2xl tracking-tight">Listed restaurants in this filter</h3>
      {visibleSpots.length === 0 ? (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          No directory restaurant is placed in this neighbourhood yet. Use the price bands
          above, browse{" "}
          <Link href="/places" className={link}>
            Lagos restaurants on file
          </Link>
          , or{" "}
          <Link href="/list" className={link}>
            list a place
          </Link>{" "}
          for a free check.
        </p>
      ) : (
        <ul className="mt-4 grid gap-3">
          {visibleSpots.map((spot) => (
            <li key={spot.name} className="border border-ink/15 bg-paper px-5 py-4">
              <p className="font-display text-2xl leading-tight tracking-tight">
                {spot.outbound ? (
                  <a href={spot.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {spot.name}
                  </a>
                ) : (
                  <Link href={spot.href} className={link}>
                    {spot.name}
                  </Link>
                )}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">{spot.note}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center border px-4 text-sm ${
        active ? "border-oxide bg-chart font-semibold text-oxide" : "border-ink/20 bg-paper text-ink hover:border-oxide hover:text-oxide"
      }`}
    >
      {children}
    </button>
  );
}
