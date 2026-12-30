import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs } from "../components/breadcrumbs";
import { JsonLd } from "../components/json-ld";
import { liveEvents, livePlacesOnFile } from "../live-directory";
import { breadcrumbJsonLd } from "../jsonld";
import { kindLabel, searchDirectory } from "../search";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: "Search",
  description: "Search confirmed events, organiser places, and season guide pages already on file at dirtydecember.info.",
  path: "/search",
  robots: { index: false, follow: true },
});

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <main id="top" className="mx-auto w-full max-w-6xl px-5 pb-28 pt-28 md:px-8 md:pt-36 lg:pb-16">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Search", path: "/search" }])} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Search" }]} />
      <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-lagoon">Directory search</p>
      <h1 className="mt-3 font-display text-5xl leading-none tracking-tight md:text-7xl">Search</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">Matches confirmed events, organiser places, and guide pages already on file.</p>
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Loading search…</p>}>
        <SearchPageBody searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SearchPageBody({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const [events, places] = query ? await Promise.all([liveEvents(), livePlacesOnFile()]) : [[], []];
  const results = query ? searchDirectory(query, 24, events, places) : [];

  return (
    <>
      <form role="search" action="/search" method="get" className="mt-8 max-w-xl">
        <label htmlFor="search-page-q" className="sr-only">Search query</label>
        <div className="flex gap-2">
          <input
            id="search-page-q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Event, place, city, or guide"
            className="ledger-input flex-1"
          />
          <button type="submit" className="shrink-0 bg-oxide px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-chart">Search</button>
        </div>
      </form>
      {query ? (
        results.length > 0 ? (
          <ul className="mt-8 grid gap-3">
            {results.map((hit) => (
              <li key={hit.href} className="border border-ink/15 bg-chart px-5 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lagoon">{kindLabel(hit.kind)}</p>
                <Link href={hit.href} className="mt-1 block font-display text-2xl tracking-tight hover:text-oxide">
                  {hit.title}
                </Link>
                <p className="mt-1 text-sm text-muted">{hit.subtitle}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-sm text-muted">No confirmed event, place, or guide page on file matches that.</p>
        )
      ) : null}
    </>
  );
}
