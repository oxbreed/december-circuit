"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { lagosNeighbourhoods, lagosNeighbourhoodsFor, type LagosNeighbourhoodId } from "../lagos-neighbourhoods";
import { placeBudgetHint, type BudgetTier } from "../place-budget";
import type { PlaceRecord } from "../place-catalog";
import { placeTripId } from "../trip";
import { SaveTripButton } from "./save-trip-button";
import { LoadMoreBar, useListPageSize } from "./load-more";
import { EmptyList } from "./states";

const CATEGORY_GROUPS: { id: string; label: string; categories: string[] }[] = [
  { id: "stays", label: "Hotels / Stays", categories: ["Hotels", "Short-stay"] },
  { id: "restaurants", label: "Restaurants", categories: ["Restaurants"] },
  { id: "resorts", label: "Beach resorts", categories: ["Beach resorts", "Beaches"] },
  { id: "nightlife", label: "Nightlife", categories: ["Clubs", "Bars"] },
];

const selectClass =
  "mt-2 min-h-11 w-full border border-ink/15 bg-chart px-3 text-sm text-ink focus:border-oxide focus:outline-none";

function uniqueSorted(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function fold(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function parseCategories(search: URLSearchParams) {
  return uniqueSorted(
    search
      .getAll("category")
      .flatMap((value) => value.split(","))
      .map((value) => value.trim())
      .filter(Boolean),
  );
}

function PlaceCard({ place }: { place: PlaceRecord }) {
  const hoods = lagosNeighbourhoodsFor(place);
  const budget = placeBudgetHint(place);
  const summary = place.detail || place.area || `${place.category} in ${place.city}`;

  return (
    <article className="flex h-full flex-col border border-ink/15 bg-chart">
      <Link href={`/place/${place.slug}`} className="flex aspect-[3/2] flex-col justify-start border-b border-ink/10 bg-[linear-gradient(180deg,#efe4d2_0%,#e7dcc8_100%)] px-5 py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">
          {hoods[0] ? lagosNeighbourhoods.find((item) => item.id === hoods[0])?.name : place.city}
        </p>
        <h3 className="mt-3 font-display text-3xl leading-none tracking-tight text-ink">{place.name}</h3>
        <p className="mt-3 font-display text-lg italic text-oxide">{place.category}</p>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-sm leading-6 text-muted">
          {place.city}, {place.country}
          {budget ? ` · ${budget.tier}` : ""}
        </p>
        <p className="line-clamp-3 text-sm leading-6 text-ink">{summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={`/place/${place.slug}`}
            className="inline-flex bg-ink px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-chart"
          >
            View listing
          </Link>
          <SaveTripButton
            kind="place"
            id={placeTripId(place)}
            label={place.city === "Lagos" ? "Save to My Lagos Trip" : "Save to My Trip"}
          />
        </div>
      </div>
    </article>
  );
}

export function PlacesDirectory({ places }: { places: PlaceRecord[] }) {
  const search = useSearchParams();
  const pathname = usePathname();
  const pageSize = useListPageSize(9, 12);
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const city = search.get("city")?.trim() ?? "";
  const country = search.get("country")?.trim() ?? "";
  const neighbourhood = (search.get("neighbourhood")?.trim() ?? "") as LagosNeighbourhoodId | "";
  const budget = (search.get("budget")?.trim() ?? "") as BudgetTier | "";
  const categories = parseCategories(search);
  const vibe = search.get("q")?.trim() ?? "";

  const cityOptions = useMemo(() => uniqueSorted(places.filter(place => !country || fold(place.country) === fold(country)).map((place) => place.city)), [places, country]);
  const countryOptions = useMemo(() => uniqueSorted(places.map((place) => place.country)), [places]);

  const categoryOptions = useMemo(() => uniqueSorted(places.map(place => place.category)), [places]);
  const queryInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (queryInput.current && document.activeElement !== queryInput.current) queryInput.current.value = vibe;
  }, [vibe]);

  function replaceParams(mutate: (next: URLSearchParams) => void) {
    // Filters operate on one live server snapshot. Shallow URL updates do not
    // trigger a fresh server render/DB request on every keystroke.
    const next = new URLSearchParams(window.location.search);
    mutate(next);
    const query = next.toString();
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  }

  const matched = useMemo(() => {
    const needle = fold(vibe);
    const hubRank = (cityName: string) =>
      cityName === "Lagos" ? 0 : cityName === "Accra" ? 1 : cityName === "Abuja" ? 2 : 3;
    return places.filter((place) => {
      if (country && fold(place.country) !== fold(country)) return false;
      if (city && fold(place.city) !== fold(city)) return false;
      if (categories.length > 0 && !categories.includes(place.category)) return false;
      if (neighbourhood && !lagosNeighbourhoodsFor(place).includes(neighbourhood)) return false;
      if (budget) {
        const hint = placeBudgetHint(place);
        if (!hint || hint.tier !== budget) return false;
      }
      if (
        needle &&
        !fold(`${place.name} ${place.city} ${place.country} ${place.category} ${place.area ?? ""} ${place.detail ?? ""}`).includes(needle)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => hubRank(a.city) - hubRank(b.city) || a.name.localeCompare(b.name));
  }, [places, country, city, categories, neighbourhood, budget, vibe]);

  const pageRows = matched.slice(0, visibleCount);
  const filtersOn = Boolean(city || country || neighbourhood || budget || categories.length || vibe);

  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-5 pt-8 md:px-8">
        <p className="text-[11px] uppercase tracking-[0.28em] text-lagoon">Directory</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-none tracking-tight md:text-6xl">
          Places to stay, eat and go out
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
          Sourced organiser pages across Lagos, Accra, Abuja and other cities on file. Open a
          listing for the facts we have checked, then continue on the venue’s own page.
        </p>
      </section>

      <section aria-label="Filter places" className="mx-auto mt-8 w-full max-w-6xl px-5 md:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Neighbourhood</span>
            <select
              className={selectClass}
              value={neighbourhood}
              onChange={(event) => {
                replaceParams((next) => {
                  if (event.target.value) next.set("neighbourhood", event.target.value);
                  else next.delete("neighbourhood");
                  if (event.target.value) { next.set("city", "Lagos"); next.set("country", "Nigeria"); }
                });
                setVisibleCount(pageSize);
              }}
            >
              <option value="">All neighbourhoods</option>
              {lagosNeighbourhoods.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Category</span>
            <select
              className={selectClass}
              value={categories.join(",")}
              onChange={(event) => {
                const value = event.target.value;
                const group = CATEGORY_GROUPS.find((item) => item.categories.length > 1 && uniqueSorted(item.categories).join(",") === value);
                replaceParams((next) => {
                  next.delete("category");
                  if (group) {
                    for (const name of group.categories) next.append("category", name);
                  } else if (value) {
                    next.append("category", value);
                  }
                });
                setVisibleCount(pageSize);
              }}
            >
              <option value="">All categories</option>
              {CATEGORY_GROUPS.filter(group => group.categories.length > 1).map((group) => (
                <option key={group.id} value={uniqueSorted(group.categories).join(",")}>
                  {group.id === "resorts" ? "Beaches / Beach resorts" : group.label}
                </option>
              ))}
              {categoryOptions.map(category => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Budget tier</span>
            <select
              className={selectClass}
              value={budget}
              onChange={(event) => {
                replaceParams((next) => {
                  if (event.target.value) next.set("budget", event.target.value);
                  else next.delete("budget");
                });
                setVisibleCount(pageSize);
              }}
            >
              <option value="">Any tier on file</option>
              <option value="₦">₦</option>
              <option value="₦₦">₦₦</option>
              <option value="₦₦₦">₦₦₦</option>
            </select>
          </label>
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Vibe / search</span>
            <input
              type="search"
              ref={queryInput}
              defaultValue={vibe}
              placeholder="Name, area or category"
              className={selectClass}
              onChange={(event) => {
                replaceParams((next) => {
                  if (event.target.value.trim()) next.set("q", event.target.value.trim());
                  else next.delete("q");
                });
                setVisibleCount(pageSize);
              }}
            />
          </label>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">City</span>
            <select
              className={selectClass}
              value={city}
              onChange={(event) => {
                replaceParams((next) => {
                  if (event.target.value) next.set("city", event.target.value);
                  else next.delete("city");
                  if (event.target.value !== "Lagos") next.delete("neighbourhood");
                });
                setVisibleCount(pageSize);
              }}
            >
              <option value="">All cities</option>
              {cityOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Country</span>
            <select
              className={selectClass}
              value={country}
              onChange={(event) => {
                replaceParams((next) => {
                  if (event.target.value) next.set("country", event.target.value);
                  else next.delete("country");
                  next.delete("city");
                  next.delete("neighbourhood");
                });
                setVisibleCount(pageSize);
              }}
            >
              <option value="">All countries</option>
              {countryOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        {filtersOn ? (
          <button
            type="button"
            onClick={() => {
              if (queryInput.current) queryInput.current.value = "";
              window.history.replaceState(null, "", pathname);
              setVisibleCount(pageSize);
            }}
            className="mt-4 text-[11px] uppercase tracking-[0.16em] text-oxide underline decoration-oxide/40 underline-offset-4"
          >
            Clear filters
          </button>
        ) : null}
      </section>

      <section aria-label="Place listings" className="mx-auto mt-10 w-full max-w-6xl px-5 pb-8 md:px-8">
        {matched.length === 0 ? (
          <EmptyList href="/list#submit-place" cta="List a place">
            Nothing matches this browse. Clear filters or try another city or category.
          </EmptyList>
        ) : (
          <>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
              {matched.length} {matched.length === 1 ? "place" : "places"}
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {pageRows.map((place) => (
                <PlaceCard key={place.slug} place={place} />
              ))}
            </div>
            <LoadMoreBar
              shown={visibleCount}
              total={matched.length}
              hasMore={matched.length > visibleCount}
              onMore={() => setVisibleCount((count) => count + pageSize)}
            />
          </>
        )}
      </section>
    </div>
  );
}
