import { JsonLd } from "../components/json-ld";
import { CityDiscoveryHub } from "../components/city-discovery-hub";
import { HeritageItinerary } from "../components/heritage-itinerary";
import { heritageItineraryFor } from "../city-itineraries";
import { breadcrumbJsonLd, webPageJsonLd } from "../jsonld";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: "Accra city hub: stays, food and events",
  description:
    "Accra on dirtydecember.info: sourced hotels, restaurants, nightlife and confirmed events already on file, with the Accra December guide.",
  path: "/accra",
});

export default function AccraHubPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/accra", name: "Accra", description: "Accra stays, food, nightlife and events on file." })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Accra", path: "/accra" }])} />
      <CityDiscoveryHub
        city="Accra"
        country="Ghana"
        kicker="Accra · Ghana"
        title="Accra, from the listings on file"
        lede="Hotels, restaurants, clubs and confirmed events already listed for Accra. Nothing here is invented; open each organiser page for current details."
        image={{
          src: "/landmarks/black-star-gate-accra.jpg",
          alt: "Black Star Gate, Accra",
          caption: "Black Star Gate, Accra — a city photograph already on this site.",
        }}
        guideHref="/guides/accra-ghana-2026"
        guideLabel="Accra December guide"
      />
      {heritageItineraryFor("accra") ? (
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
          <HeritageItinerary itinerary={heritageItineraryFor("accra")!} />
        </div>
      ) : null}
    </>
  );
}
