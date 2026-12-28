import { JsonLd } from "../components/json-ld";
import { CityDiscoveryHub } from "../components/city-discovery-hub";
import { HeritageItinerary } from "../components/heritage-itinerary";
import { accraHubCopy } from "../city-hub-copy";
import { heritageItineraryFor } from "../city-itineraries";
import { breadcrumbJsonLd, webPageJsonLd } from "../jsonld";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: "Accra city hub: stays, food and events",
  description:
    "Accra, Ghana: hotels, restaurants, nightlife and confirmed events, plus the December city guide, heritage stops and labelled stay searches for visitors.",
  path: "/accra",
});

export default function AccraHubPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/accra",
          name: "Accra",
          description: "Accra stays, dining, nightlife and confirmed events, with a December city guide.",
        })}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Accra", path: "/accra" }])} />
      <CityDiscoveryHub
        city="Accra"
        country="Ghana"
        path="/accra"
        kicker="Accra · Ghana"
        title="Accra — Detty December & Year-Round Guide"
        lede="Hotels, restaurants, clubs and confirmed events for Accra, with a December guide and heritage stops. Open each organiser page for current details."
        image={{
          src: "/landmarks/black-star-gate-accra.jpg",
          alt: "Black Star Gate, Accra",
          caption: "Black Star Gate, Accra — a city photograph already on this site.",
        }}
        guideHref="/guides/accra-ghana-2026"
        guideLabel="Accra December guide"
        editorial={accraHubCopy}
      />
      {heritageItineraryFor("accra") ? (
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
          <HeritageItinerary itinerary={heritageItineraryFor("accra")!} />
        </div>
      ) : null}
    </>
  );
}
