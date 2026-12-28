import { JsonLd } from "../components/json-ld";
import { CityDiscoveryHub } from "../components/city-discovery-hub";
import { abujaHubCopy } from "../city-hub-copy";
import { breadcrumbJsonLd, webPageJsonLd } from "../jsonld";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: "Abuja city hub: stays, food and events",
  description:
    "Abuja, Nigeria: hotels, restaurants, nightlife and confirmed events around the capital, with listed venues, stay searches and practical city notes.",
  path: "/abuja",
});

export default function AbujaHubPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/abuja",
          name: "Abuja",
          description: "Abuja stays, dining, nightlife and confirmed events around Nigeria’s capital.",
        })}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Abuja", path: "/abuja" }])} />
      <CityDiscoveryHub
        city="Abuja"
        country="Nigeria"
        path="/abuja"
        kicker="Abuja · Nigeria"
        title="Abuja — Stays, Dining & Nightlife Guide"
        lede="Hotels, restaurants, clubs and confirmed events for Abuja. Open each organiser page for current details."
        image={{
          src: "/landmarks/aso-rock-abuja.jpg",
          alt: "Aso Rock, Abuja",
          caption: "Aso Rock, Abuja — a city photograph already on this site.",
        }}
        guideHref="/events?city=Abuja"
        guideLabel="Abuja events"
        editorial={abujaHubCopy}
      />
    </>
  );
}
