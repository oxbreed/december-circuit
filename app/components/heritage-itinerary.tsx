import type { heritageItineraryFor } from "../city-itineraries";

export function HeritageItinerary({
  itinerary,
}: {
  itinerary: NonNullable<ReturnType<typeof heritageItineraryFor>>;
}) {
  return (
    <section
      id="heritage-itinerary"
      aria-labelledby="heritage-itinerary-title"
      className="mt-10 scroll-mt-28 border border-ink/15 bg-chart px-5 py-6 md:px-6"
    >
      <h2 id="heritage-itinerary-title" className="font-display text-3xl tracking-tight">
        {itinerary.title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{itinerary.summary}</p>
      <ol className="mt-5 grid gap-6 md:grid-cols-2">
        {itinerary.stops.map((stop) => (
          <li key={stop.name} className="border-t border-ink/15 pt-4">
            <h3 className="font-display text-xl">{stop.name}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{stop.advice}</p>
            <a
              href={stop.source}
              className="mt-2 inline-block text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide"
            >
              {stop.sourceLabel}
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">{itinerary.beforeYouGo}</p>
      <p className="mt-2 text-sm text-muted">
        Official sources reviewed <time dateTime={itinerary.checked}>12 December 2026</time>.
      </p>
    </section>
  );
}
