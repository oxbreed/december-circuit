import { visitorCategoryEntries } from "../visitor-categories";
import { HomeCategoryStrip } from "./home-category-strip";
import { HomeSection } from "./home-section";

const homePlaceCategories = new Set(["Hotels", "Restaurants", "Clubs", "Short-stay", "Beach resorts", "Recreation centres"]);

export function HomeStartNav() {
  const categories = visitorCategoryEntries().filter((row) => homePlaceCategories.has(row.category));

  return (
    <HomeSection
      id="explore-places"
      number="06"
      kicker="Where to go"
      title="Explore places"
      titleId="explore-places-heading"
      lede="Choose a category and explore the directory."
      action={{ href: "/places", label: "Browse all places" }}
    >
      <HomeCategoryStrip entries={categories} />
    </HomeSection>
  );
}
