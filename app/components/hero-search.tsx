"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

type SearchKind = "event" | "place" | "guide";

type SearchHit = {
  kind: SearchKind;
  title: string;
  subtitle: string;
  href: string;
};

type SearchResponse = {
  q: string;
  results: SearchHit[];
  empty: boolean;
  message?: string;
};

function kindLabel(kind: SearchKind) {
  if (kind === "event") return "Event";
  if (kind === "place") return "Place";
  return "Guide";
}

export function HeroSearch() {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [payload, setPayload] = useState<SearchResponse | null>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError(false);
      fetch(`/api/search?q=${encodeURIComponent(trimmed)}&limit=8`, { signal: controller.signal })
        .then(async (response) => {
          if (!response.ok) throw new Error(String(response.status));
          return (await response.json()) as SearchResponse;
        })
        .then((data) => {
          if (controller.signal.aborted) return;
          setPayload(data);
          setLoading(false);
          setActive(-1);
        })
        .catch(() => {
          if (controller.signal.aborted) return;
          setPayload(null);
          setLoading(false);
          setError(true);
        });
    }, 180);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  function goSearchPage(value = query) {
    const trimmed = value.trim();
    if (!trimmed) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (active >= 0 && payload?.results[active]) {
      setOpen(false);
      router.push(payload.results[active].href);
      return;
    }
    goSearchPage();
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const results = payload?.results ?? [];
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!open || results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (value + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => (value <= 0 ? results.length - 1 : value - 1));
    }
  }

  const showPanel = open && (loading || error || payload !== null);
  const results = payload?.results ?? [];

  return (
    <div ref={rootRef} className="relative mt-4 w-full max-w-2xl md:mt-6">
      <form role="search" onSubmit={onSubmit}>
        <label htmlFor="hero-global-search" className="sr-only">
          Search places, stays, neighbourhoods, events and guides
        </label>
        <div className="flex items-stretch gap-2">
          <input
            id="hero-global-search"
            type="search"
            role="combobox"
            name="q"
            value={query}
            autoComplete="off"
            spellCheck={false}
            placeholder="Search places or events"
            enterKeyHint="search"
            aria-autocomplete="list"
            aria-controls={listId}
            aria-expanded={showPanel}
            aria-activedescendant={showPanel && active >= 0 ? `${listId}-option-${active}` : undefined}
            onChange={(event) => {
              const value = event.target.value;
              setQuery(value);
              setActive(-1);
              setPayload(null);
              setError(false);
              setLoading(Boolean(value.trim()));
              setOpen(Boolean(value.trim()));
            }}
            onFocus={() => {
              if (query.trim()) setOpen(true);
            }}
            onKeyDown={onKeyDown}
            className="min-h-14 min-w-0 w-full border border-ink/15 bg-chart px-4 text-base text-ink placeholder:text-muted focus:border-oxide focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-14 shrink-0 items-center justify-center bg-oxide px-4 sm:px-6 text-sm font-semibold text-chart"
          >
            Search
          </button>
        </div>
      </form>
      {showPanel ? (
        <div
          id={listId}
          role="listbox"
          aria-label="Search results"
          className="relative mt-2 max-h-[min(36dvh,18rem)] overflow-y-auto overscroll-contain md:absolute md:left-0 md:right-0 md:top-[calc(100%+0.4rem)] md:z-20 md:mt-0 md:max-h-[min(70vh,22rem)] border border-ink/15 bg-paper shadow-[0_12px_40px_rgba(26,20,16,0.12)]"
        >
          {loading ? <p className="px-4 py-3 text-sm text-muted" role="status">Searching…</p> : null}
          {!loading && error ? (
            <p className="px-4 py-3 text-sm text-oxide" role="alert">
              Search could not load. Try again.
            </p>
          ) : null}
          {!loading && !error && payload?.empty ? (
            <p className="px-4 py-3 text-sm text-muted">{payload.message ?? "No matches on file."}</p>
          ) : null}
          {!loading && !error && results.length > 0 ? (
            <ul className="py-1">
              {results.map((hit, index) => (
                <li key={hit.href} id={`${listId}-option-${index}`} role="option" aria-selected={index === active}>
                  <Link
                    href={hit.href}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-2.5 hover:bg-paper-deep ${index === active ? "bg-paper-deep" : ""}`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-lagoon">
                      {kindLabel(hit.kind)}
                    </span>
                    <span className="mt-0.5 block text-sm text-ink">{hit.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted">{hit.subtitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
