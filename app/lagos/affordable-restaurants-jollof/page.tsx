import Link from "next/link";
import { JsonLd } from "../../components/json-ld";
import {
  ComparisonTable,
  LagosFaqList,
  LagosGuideShell,
  lagosLink,
  PriceBandNote,
} from "../../components/lagos-guide-chrome";
import { LagosRestaurantFilter } from "../../components/lagos-restaurant-filter";
import { ConciergeCta, FeatureVenueCta } from "../../components/lagos-monetization";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLdFor,
} from "../../jsonld";
import {
  lagosFoodAreas,
  lagosRestaurantsPath,
  listedLagosFoodSpots,
  restaurantFaqs,
} from "../../lagos-guides";
import { placeIsThin } from "../../place-seo";
import type { PlaceRecord } from "../../place-catalog";
import { livePlacesOnFile } from "../../live-directory";
import { pageMetadata } from "../../site";

export const metadata = pageMetadata({
  title: "Affordable restaurants and jollof in Lagos",
  description:
    "Affordable restaurants and jollof spots in Lagos by neighbourhood: Victoria Island, Lekki, Ikeja, Yaba and Surulere, with naira bands and listed venues.",
  path: lagosRestaurantsPath,
  type: "article",
});

function listedSpots(catalog: readonly PlaceRecord[]) {
  return listedLagosFoodSpots.flatMap((spot) => {
    const place = catalog.find(
      (item) => item.city === "Lagos" && item.name === spot.name,
    );
    if (!place) return [];
    const thin = placeIsThin(place);
    return [
      {
        ...spot,
        href: thin ? place.url : `/place/${place.slug}`,
        outbound: thin,
      },
    ];
  });
}

export default async function LagosRestaurantsPage() {
  const catalog = await livePlacesOnFile();
  const spots = listedSpots(catalog);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lagos", path: "/lagos" },
          { name: "Affordable restaurants and jollof", path: lagosRestaurantsPath },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          path: lagosRestaurantsPath,
          headline: "Best affordable restaurants and jollof spots in Lagos",
          description:
            "Neighbourhood guide to affordable Lagos restaurants and jollof, with planning price bands.",
          image: "/hubs/lekki-link-bridge-card.webp",
          datePublished: "2026-12-27",
        })}
      />
      <JsonLd data={faqPageJsonLdFor(lagosRestaurantsPath, restaurantFaqs)} />
      <LagosGuideShell
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Lagos", href: "/lagos" },
          { name: "Restaurants and jollof" },
        ]}
        kicker="Lagos · food · year-round"
        title={
          <>
            Affordable restaurants and <span className="italic text-oxide">jollof spots</span>
          </>
        }
        lede={
          <>
            Filter Victoria Island, Lekki, Ikeja, Yaba and Surulere. Named rooms are restaurants
            already listed on this directory.
          </>
        }
        currentPath={lagosRestaurantsPath}
      >
        <PriceBandNote />

        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">Neighbourhood filter</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            A casual jollof plate is the everyday Lagos meal. Mainland bands run lower; Island
            sit-down rooms run higher. Yellow Chilli is listed with Victoria Island and Ikeja
            GRA addresses on its own site.
          </p>
          <LagosRestaurantFilter spots={spots} />
        </section>

        <ComparisonTable
          caption="Jollof and sit-down planning bands by area"
          headers={["Area", "Side", "Casual jollof plate", "Sit-down meal"]}
          rows={lagosFoodAreas.map((area) => [
            area.name,
            area.side,
            area.jollofBand,
            area.sitDownBand,
          ])}
        />

        <section className="mt-14 border-t border-ink/10 pt-10">
          <h2 className="font-display text-3xl tracking-tight">How to use the bands</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7">
            <li>Ask for the plate price with protein before you sit down at a buka or canteen.</li>
            <li>Island traffic can cost more time than the meal; stay in one area for lunch and dinner.</li>
            <li>
              Browse every Lagos restaurant already on file in{" "}
              <Link href="/places" className={lagosLink}>
                Places
              </Link>
              , or open the{" "}
              <Link href="/guides/lagos-december-2026" className={lagosLink}>
                Lagos December 2026 guide
              </Link>
              .
            </li>
          </ul>
        </section>

        <FeatureVenueCta
          placement="lagos-restaurants-feature"
          heading="Feature your restaurant"
        />
        <ConciergeCta placement="lagos-restaurants-concierge" heading="Ask about a table" />
        <LagosFaqList items={restaurantFaqs} />
      </LagosGuideShell>
    </>
  );
}
