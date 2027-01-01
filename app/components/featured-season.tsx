import { connection } from "next/server";
import { selectAutoFeatured } from "../auto-featured";
import { liveEvents } from "../live-directory";
import { featuredRailFrom } from "../featured-rail";
import { FeaturedSeasonGrid } from "./featured-season-grid";
import { HomeSection } from "./home-section";

const lede = "Discover headline concerts and festivals, then save your favourites to My trip.";

export async function FeaturedSeason() {
  await connection();
  const events = await liveEvents();
  const { top, more } = featuredRailFrom(events);
  const automatic = selectAutoFeatured(events, [...top, ...more].map((card) => card.href));

  return (
    <HomeSection
      id="featured"
      number="03"
      kicker="Upcoming events"
      title="Featured this season"
      titleId="featured-heading"
      lede={lede}
      action={{ href: "/events", label: "All events" }}
    >
      {top.length === 0 && more.length === 0 && automatic.length === 0 ? (
        <p className="text-sm leading-7 text-muted">
          No featured events are listed yet.{" "}
          <a href="/list" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            List an event
          </a>{" "}
          for review.
        </p>
      ) : (
        <>
          {top.length || more.length ? <FeaturedSeasonGrid top={top} more={more} /> : null}
          {automatic.length ? (
            <section aria-labelledby="auto-featured-heading" className="mt-8">
              <h3 id="auto-featured-heading" className="mb-3 text-base font-semibold">More verified shows</h3>
              <FeaturedSeasonGrid top={automatic} more={[]} gridId="automatic-featured-events-grid" />
            </section>
          ) : null}
        </>
      )}
    </HomeSection>
  );
}

export function FeaturedSeasonFallback() {
  return (
    <HomeSection
      id="featured"
      number="03"
      kicker="Upcoming events"
      title="Featured this season"
      titleId="featured-heading"
      lede="Loading featured events…"
    />
  );
}
