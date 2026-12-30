"use client";

import Link from "next/link";
import Image from "next/image";
import { placePhotoFor } from "../place-photos";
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
  "mt-2 min-h-11 min-w-0 w-full border border-ink/15 bg-chart px-3 text-sm text-ink focus:border-oxide focus:outline-none";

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
  const photo = placePhotoFor(place.slug);
  const neighbourhood = hoods[0] ? lagosNeighbourhoods.find((item) => item.id === hoods[0])?.name : null;

  return (
    <article className="flex min-w-0 flex-col border border-ink/15 bg-chart p-4 sm:p-5">
      <div className="flex min-w-0 items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-lagoon">{place.category}</p>
          <h3 className="mt-2 break-words font-display text-2xl leading-tight tracking-tight text-ink">
            <Link href={`/place/${place.slug}`} className="hover:text-oxide">{place.name}</Link>
          </h3>
          <p className="mt-2 text-sm leading-5 text-muted">
            {neighbourhood ? `${neighbourhood}, ` : ""}{place.city}, {place.country}{budget ? ` · ${budget.tier}` : ""}
          </p>
        </div>
        {photo && <figure className="w-24 shrink-0 sm:w-20 lg:w-24">
          <div className="relative aspect-square w-full overflow-hidden bg-paper-deep">
            <Image src={photo.src} alt={photo.alt} fill sizes="96px" className="object-cover" />
          </div>
          <figcaption className="mt-1 text-[10px] leading-4 text-muted">
            {photo.creditUrl ? <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer" className="underline">{photo.credit}</a> : photo.credit}{photo.licenseUrl && <> · <a className="underline" href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></>}{photo.changes && <> · {photo.changes}</>}
          </figcaption>
        </figure>}
      </div>
      {place.area && <p className="mt-3 text-xs leading-5 text-muted">{place.area}</p>}
      {place.detail && <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink">{place.detail}</p>}
      {place.checked && <p className="mt-3 text-xs text-muted">Source checked {place.checked}</p>}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        <Link href={`/place/${place.slug}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-oxide hover:underline">
          View place <span aria-hidden="true" className="ml-1">→</span>
        </Link>
        <SaveTripButton kind="place" id={placeTripId(place)} label={place.city === "Lagos" ? "Save to My Lagos Trip" : "Save to My Trip"} shortLabel="Save" appearance="outline" />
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
          Find hotels, restaurants, beaches and things to do across West Africa. Open a place for visitor information and its source website.
        </p>
      </section>

      <section aria-label="Filter places" className="mx-auto mt-8 w-full max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 border border-ink/15 bg-chart p-4 sm:gap-4 lg:grid-cols-4 lg:p-5">
          <label className="block min-w-0 col-span-2 lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Find a place</span>
            <input
              type="search"
              ref={queryInput}
              defaultValue={vibe}
              placeholder="Search by name, area or category"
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
          <label className="block min-w-0">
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
          <label className="block min-w-0">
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
          <label className="block min-w-0">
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
          <label className="block min-w-0">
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
          <label className="block min-w-0">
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
        </div>
        {filtersOn ? (
          <button
            type="button"
            onClick={() => {
              if (queryInput.current) queryInput.current.value = "";
              window.history.replaceState(null, "", pathname);
              setVisibleCount(pageSize);
            }}
            className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-oxide underline underline-offset-4"
          >
            Clear filters
          </button>
        ) : null}
      </section>

      <section aria-label="Place listings" className="mx-auto mt-10 w-full max-w-6xl px-5 pb-8 md:px-8">
        {matched.length === 0 ? (
          <EmptyList href="/list#submit-place" cta="List a place">
            No places match these filters. Try a different name, city or category.
          </EmptyList>
        ) : (
          <>
            <p role="status" className="text-sm font-medium text-muted">
              {matched.length} {matched.length === 1 ? "place" : "places"}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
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
