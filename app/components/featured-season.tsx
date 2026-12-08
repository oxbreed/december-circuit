import { liveEventBySlug, liveHomeFeatures } from "../live-directory";
import { presentEvent } from "../event-view";
import { eventTripId } from "../trip";
import { FeaturedSeasonGrid } from "./featured-season-grid";
import { HomeSection } from "./home-section";

const lede = "Discover headline concerts and festivals, then save your favourites to My trip.";

export async function FeaturedSeason() {
  const [existing, match] = await Promise.all([
    liveHomeFeatures(),
    liveEventBySlug("lojay-the-odyssey-lagos-2026"),
  ]);
  const lojay = match?.event;
  const featured = [...existing];
  if (lojay?.poster && !featured.some((feature) => feature.id === lojay.slug)) {
    const view = presentEvent(lojay);
    featured.push({
      id: "lojay-the-odyssey-lagos-2026",
      artist: "Lojay",
      title: "The Odyssey, Terra Kulture",
      date: lojay.when,
      region: view.region,
      href: view.href,
      tripId: eventTripId(lojay),
      poster: { ...lojay.poster, name: "Lojay: The Odyssey", city: view.region },
    });
  }

  return (
    <HomeSection
      id="featured"
      number="02"
      kicker="December 2026"
      title="Featured this season"
      titleId="featured-heading"
      lede={lede}
      action={{ href: "/events", label: "All events" }}
    >
      {featured.length === 0 ? (
        <p className="text-sm leading-7 text-muted">
          No featured events are listed yet.{" "}
          <a href="/list" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            List an event
          </a>{" "}
          for review.
        </p>
      ) : (
        <FeaturedSeasonGrid featured={featured} />
      )}
    </HomeSection>
  );
}

export function FeaturedSeasonFallback() {
  return (
    <HomeSection
      id="featured"
      number="02"
      kicker="December 2026"
      title="Featured this season"
      titleId="featured-heading"
      lede="Loading featured events…"
    />
  );
}
