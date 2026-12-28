import { JsonLd } from "../components/json-ld";
import { CityDiscoveryHub } from "../components/city-discovery-hub";
import { breadcrumbJsonLd, webPageJsonLd } from "../jsonld";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: "Abuja city hub: stays, food and events",
  description:
    "Abuja on dirtydecember.info: sourced hotels, restaurants, nightlife and confirmed events already on file.",
  path: "/abuja",
});

export default function AbujaHubPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/abuja", name: "Abuja", description: "Abuja stays, food, nightlife and events on file." })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Abuja", path: "/abuja" }])} />
      <CityDiscoveryHub
        city="Abuja"
        country="Nigeria"
        kicker="Abuja · Nigeria"
        title="Abuja, from the listings on file"
        lede="Hotels, restaurants, clubs and confirmed events already listed for Abuja. Open each organiser page for current details."
        image={{
          src: "/landmarks/aso-rock-abuja.jpg",
          alt: "Aso Rock, Abuja",
          caption: "Aso Rock, Abuja — a city photograph already on this site.",
        }}
        guideHref="/events?city=Abuja"
        guideLabel="Abuja events"
      />
    </>
  );
}
