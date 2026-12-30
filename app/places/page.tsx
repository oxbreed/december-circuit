import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Breadcrumbs } from "../components/breadcrumbs";
import { JsonLd } from "../components/json-ld";
import { StayPartners } from "../components/partner-modules";
import { PlacesDirectory } from "../components/places-directory";
import { CarHireVisitorBlock, EventsVisitorEntry } from "../components/visitor-category-entry";
import { LoadingLines } from "../components/states";
import { breadcrumbJsonLd } from "../jsonld";
import { livePlacesOnFile } from "../live-directory";
import { quietDisclosure } from "../quiet-disclosure";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: "Places & organiser pages",
  description:
    "Organiser and business pages across West Africa — Lagos, Accra, Calabar, and cities on file — by country, city, and category. Outbound links only; list a missing place for review.",
  path: "/places",
});

export default function PlacesPage() {
  return (
    <Suspense
      fallback={
        <main id="top" className="pb-28 lg:pb-0">
          <div className="mx-auto max-w-6xl px-5 pt-28 md:px-8 md:pt-36">
            <LoadingLines />
          </div>
        </main>
      }
    >
      <PlacesPageBody />
    </Suspense>
  );
}

async function PlacesPageBody() {
  await connection();
  const crawlPlaces = await livePlacesOnFile();

  return (
    <main id="top" className="pb-28 lg:pb-0">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Places", path: "/places" },
        ])}
      />
      <div className="mx-auto w-full max-w-6xl px-5 pt-28 md:px-8 md:pt-36">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Places" },
          ]}
        />
      </div>

      <section aria-label="Organiser pages on file" className="mx-auto w-full max-w-6xl px-5 pb-2 md:px-8">
        <h1 className="sr-only">Hotels, restaurants, clubs and places in Lagos, Accra, Abuja, Abidjan and West Africa</h1>
        <ul className="sr-only">
          {crawlPlaces.map((place) => (
            <li key={place.slug}>
              <Link href={`/place/${place.slug}`}>{place.name}</Link>
              <span>
                {" "}
                — {place.city}, {place.country}, {place.category}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-5 pt-8">
            <LoadingLines label="Loading places" />
          </div>
        }
      >
        <PlacesDirectory places={crawlPlaces} />
      </Suspense>

      <div className="mx-auto w-full max-w-6xl space-y-8 px-5 pb-16 md:px-8">
        <StayPartners placement="places-hub" />
        <CarHireVisitorBlock />
        <EventsVisitorEntry />
        <p className="max-w-xl text-sm leading-7 text-muted">
          {quietDisclosure}{" "}
          <Link href="/disclosure" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Disclosure
          </Link>
        </p>
      </div>
    </main>
  );
}
