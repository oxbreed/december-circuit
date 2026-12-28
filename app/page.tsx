import { Suspense } from "react";
import { FeaturedSeason, FeaturedSeasonFallback } from "./components/featured-season";
import { HomeDirectory } from "./components/home-directory";
import { HomeHero } from "./components/home-hero";
import { HomeLagosYearRound } from "./components/home-lagos-year-round";
import { HomeNewsCard, HomeNewsFallback } from "./components/home-news-card";
import { HomeStartNav } from "./components/home-start-nav";
import { PlanYourTrip } from "./components/plan-your-trip";
import { UpcomingHome } from "./components/upcoming-home";
import { pageMetadata } from "./site";

export const metadata = pageMetadata({
  title: "Detty December & West Africa directory",
  description:
    "Independent directory for Detty December and West Africa — sourced events, places, and trip planning. Browse confirmed events, explore places, or open the tourist guide. Outbound booking only.",
  path: "/",
});

export default function Home() {
  return (
    <main id="top">
      <HomeHero />
      <HomeDirectory />
      <Suspense fallback={<FeaturedSeasonFallback />}>
        <FeaturedSeason />
      </Suspense>
      <HomeLagosYearRound />
      <HomeStartNav />
      <UpcomingHome />
      <PlanYourTrip />
      <Suspense fallback={<HomeNewsFallback />}>
        <HomeNewsCard />
      </Suspense>
    </main>
  );
}
