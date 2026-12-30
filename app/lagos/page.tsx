import Image from "next/image";
import { Suspense } from "react";
import { LagosExploreActivities } from "../components/lagos-explore-activities";
import Link from "next/link";
import { JsonLd } from "../components/json-ld";
import {
  ComparisonTable,
  LagosFaqList,
  LagosGuideShell,
  lagosLink,
} from "../components/lagos-guide-chrome";
import { ConciergeCta, FeatureVenueCta } from "../components/lagos-monetization";
import { FlightPartners, StayPartners, TravelEssentials } from "../components/partner-modules";
import {
  breadcrumbJsonLd,
  faqPageJsonLdFor,
  webPageJsonLd,
} from "../jsonld";
import {
  hubFaqs,
  lagosCalculatorPath,
  lagosGuideIndex,
  lagosHubPath,
} from "../lagos-guides";
import { lagosNeighbourhoods } from "../lagos-neighbourhoods";
import { HeritageItinerary } from "../components/heritage-itinerary";
import { heritageItineraryFor } from "../city-itineraries";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: "Lagos year-round guides",
  description:
    "Year-round Lagos guides for affordable jollof, beach resorts, birthday hangouts and a weekend budget calculator in naira, pounds and dollars.",
  path: lagosHubPath,
});

const lagos = { city: "Lagos", country: "Nigeria" } as const;

export default function LagosYearRoundHubPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: lagosHubPath,
          name: "Lagos year-round guides",
          description:
            "Year-round Lagos guides for food, beaches, hangouts and trip budgets on dirtydecember.info.",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lagos", path: lagosHubPath },
        ])}
      />
      <JsonLd data={faqPageJsonLdFor(lagosHubPath, hubFaqs)} />
      <LagosGuideShell
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Lagos" },
        ]}
        kicker="Lagos · year-round"
        title={
          <>
            Things to do in Lagos <span className="italic text-oxide">all year</span>
          </>
        }
        lede={
          <>
            Beach days, sports, food, family outings and birthday hangouts, with a shareable
            trip budget. December concerts stay on the season pages.
          </>
        }
        currentPath={lagosHubPath}
      >
        <figure className="mt-8 max-w-5xl">
          <Image
            src="/hubs/ikoyi-lagos-aerial-card.webp"
            alt="Aerial view of Ikoyi and the Lagos lagoon"
            width={1600}
            height={1000}
            className="aspect-[16/9] h-auto w-full object-cover"
            priority
          />
          <figcaption className="mt-2 text-xs leading-5 text-muted">
            Ikoyi and the lagoon — photo supplied for this site.
          </figcaption>
        </figure>

        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">Choose your neighbourhood</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {lagosNeighbourhoods.map((hood) => (
              <li key={hood.id}>
                <Link
                  href={hood.path}
                  className="flex h-full flex-col border border-ink/15 bg-chart px-5 py-6 hover:border-oxide/40"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">{hood.kicker}</span>
                  <span className="mt-2 font-display text-3xl leading-none tracking-tight">{hood.name}</span>
                  <span className="mt-3 flex-1 text-sm leading-7 text-muted">{hood.overview}</span>
                  <span className="mt-4 text-[11px] uppercase tracking-[0.16em] text-oxide">Explore →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {heritageItineraryFor("lagos") ? <HeritageItinerary itinerary={heritageItineraryFor("lagos")!} /> : null}

        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">Plan your days</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {lagosGuideIndex.map((guide) => (
              <li key={guide.path}>
                <Link
                  href={guide.path}
                  className="flex h-full flex-col border border-ink/15 bg-chart px-5 py-6 hover:border-oxide/40"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">{guide.kicker}</span>
                  <span className="mt-2 font-display text-3xl leading-none tracking-tight">{guide.title}</span>
                  <span className="mt-3 flex-1 text-sm leading-7 text-muted">{guide.blurb}</span>
                  <span className="mt-4 text-[11px] uppercase tracking-[0.16em] text-oxide">Open →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Suspense fallback={null}>
          <LagosExploreActivities />
        </Suspense>

        <section className="mt-14 border-t border-ink/10 pt-10">
          <h2 className="font-display text-3xl tracking-tight">December stays on the season pages</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Confirmed concerts, the calendar and Featured this season are unchanged. Use those
            pages for dates, then come back here for food, beaches and a trip budget.
          </p>
          <p className="mt-4 text-sm leading-7">
            <Link href="/guides/things-to-do-in-lagos-in-december-2026" className={lagosLink}>
              Things to do in Lagos in December 2026
            </Link>
            {" · "}
            <Link href="/guides/where-to-stay-lagos-december" className={lagosLink}>
              Where to stay
            </Link>
            {" · "}
            <Link href="/detty-december/calendar" className={lagosLink}>
              Detty December calendar
            </Link>
            {" · "}
            <Link href={lagosCalculatorPath} className={lagosLink}>
              Budget calculator
            </Link>
          </p>
        </section>

        <ComparisonTable
          caption="Year-round Lagos planning snapshot"
          headers={["Need", "Start here", "Planning note"]}
          rows={[
            ["Casual jollof", "Restaurants guide", "Mainland plates usually sit in a lower naira band than VI or Lekki"],
            ["Beach day", "Resorts guide", "Public gates are cheaper than resort daycations; Ilashe needs a boat"],
            ["Birthday or date", "Hangouts guide", "Pick the area first, then confirm cake corkage or a table minimum"],
            ["Whole weekend", "Budget calculator", "Stay, food, beach, nightlife and rides in ₦, £ and $"],
          ]}
        />

        <FeatureVenueCta placement="lagos-hub-feature" />
        <ConciergeCta placement="lagos-hub-concierge" />
        <FlightPartners placement="lagos-hub-flights" />
        <TravelEssentials placement="lagos-hub-essentials" heading="Lagos data and travel money" />
        <StayPartners cities={[lagos]} placement="lagos-hub-stay" heading="Search Lagos hotels" />
        <LagosFaqList items={hubFaqs} />
      </LagosGuideShell>
    </>
  );
}
