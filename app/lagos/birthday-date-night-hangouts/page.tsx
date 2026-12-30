import Link from "next/link";
import { JsonLd } from "../../components/json-ld";
import {
  ComparisonTable,
  LagosFaqList,
  LagosGuideShell,
  lagosLink,
  PriceBandNote,
} from "../../components/lagos-guide-chrome";
import { ConciergeCta, FeatureVenueCta } from "../../components/lagos-monetization";
import { ExperiencePartners } from "../../components/partner-modules";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLdFor,
} from "../../jsonld";
import { hangoutFaqs, lagosHangoutsPath } from "../../lagos-guides";
import { placeIsThin } from "../../place-seo";
import type { PlaceRecord } from "../../place-catalog";
import { livePlacesOnFile } from "../../live-directory";
import { pageMetadata } from "../../site";

export const metadata = pageMetadata({
  title: "Lagos birthday, date night and hangout guide",
  description:
    "Plan a Lagos birthday, date night or group hangout with listed restaurants, clubs, cinemas and beaches, plus naira planning bands for two or a group.",
  path: lagosHangoutsPath,
  type: "article",
});

const lagos = { city: "Lagos", country: "Nigeria" } as const;

const groups = [
  {
    title: "Sit-down birthday or date",
    names: ["Terra Kulture", "NOK by Alara", "Yellow Chilli", "RSVP Lagos", "Kiki Lagos"],
  },
  {
    title: "Group night",
    names: ["Quilox", "Vaniti Lagos", "Loud Lagos", "SILK LAGOS", "Ciel Lagos", "Bature Brewery"],
  },
  {
    title: "Daytime hangout",
    names: [
      "Elegushi Beach",
      "Lekki Leisure Lake",
      "Filmhouse IMAX Lekki",
      "EbonyLife Cinemas",
      "La Campagne Tropicana Beach Resort",
    ],
  },
];

function listed(names: string[], catalog: readonly PlaceRecord[]) {
  return names.flatMap((name) => {
    const place = catalog.find((item) => item.city === "Lagos" && item.name === name);
    if (!place) return [];
    const thin = placeIsThin(place);
    return [{ ...place, href: thin ? place.url : `/place/${place.slug}`, outbound: thin }];
  });
}

export default async function LagosHangoutsPage() {
  const catalog = await livePlacesOnFile();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lagos", path: "/lagos" },
          { name: "Birthday, date night and hangouts", path: lagosHangoutsPath },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          path: lagosHangoutsPath,
          headline: "Lagos birthday, date night and group hangout guide",
          description:
            "Lagos birthday, date night and group hangout planning with listed venues and naira bands.",
          image: "/hubs/lekki-link-bridge-card.webp",
          datePublished: "2026-12-27",
        })}
      />
      <JsonLd data={faqPageJsonLdFor(lagosHangoutsPath, hangoutFaqs)} />
      <LagosGuideShell
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Lagos", href: "/lagos" },
          { name: "Birthdays and hangouts" },
        ]}
        kicker="Lagos · nights out · year-round"
        title={
          <>
            Birthdays, date nights and <span className="italic text-oxide">group hangouts</span>
          </>
        }
        lede={
          <>
            Pick the area, then the room. Venues named here are already listed on this
            directory.
          </>
        }
        currentPath={lagosHangoutsPath}
      >
        <PriceBandNote />

        {groups.map((group) => (
          <section key={group.title} className="mt-12">
            <h2 className="font-display text-3xl tracking-tight">{group.title}</h2>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {listed(group.names, catalog).map((place) => (
                <li key={place.slug}>
                  {place.outbound ? (
                    <a href={place.href} target="_blank" rel="noopener noreferrer" className={lagosLink}>
                      {place.name}
                    </a>
                  ) : (
                    <Link href={place.href} className={lagosLink}>
                      {place.name}
                    </Link>
                  )}
                  <span className="text-sm text-muted"> · {place.category}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <ComparisonTable
          caption="Hangout planning bands"
          headers={["Plan", "Party", "Planning band", "Note"]}
          rows={[
            ["Casual birthday lunch", "4–6 people", "₦20,000–₦60,000", "Mainland jollof or a casual Island plate"],
            ["Sit-down date night", "2 people", "₦25,000–₦60,000", "Island dinner plus a ride home"],
            ["Beach day", "Group", "₦8,000–₦40,000+", "Public gate vs resort daycation; boat extra for Tarkwa Bay or Ilashe"],
            ["Club night", "Group", "₦15,000–₦80,000+", "Cover and table minimums vary; confirm on the night"],
          ]}
        />

        <section className="mt-14 border-t border-ink/10 pt-10">
          <h2 className="font-display text-3xl tracking-tight">Keep the night in one area</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Victoria Island holds several listed clubs and restaurants. Lekki is closer to
            Filmhouse IMAX and Elegushi. For December concerts, use the season guides rather
            than treating a club night as the whole trip.
          </p>
          <p className="mt-4 text-sm leading-7">
            <Link href="/guides/lagos-club-nightlife-guide-2026" className={lagosLink}>
              Lagos club and nightlife guide
            </Link>
            {" · "}
            <Link href="/lagos/affordable-restaurants-jollof" className={lagosLink}>
              Affordable restaurants
            </Link>
            {" · "}
            <Link href="/lagos/beach-resorts-weekend-getaways" className={lagosLink}>
              Beach resorts
            </Link>
            {" · "}
            <Link href="/events?city=Lagos" className={lagosLink}>
              Lagos events
            </Link>
          </p>
          <ExperiencePartners
            cities={[lagos]}
            placement="lagos-hangouts-tours"
            heading="Lagos experiences"
          />
        </section>

        <FeatureVenueCta placement="lagos-hangouts-feature" heading="Feature your venue" />
        <ConciergeCta placement="lagos-hangouts-concierge" />
        <LagosFaqList items={hangoutFaqs} />
      </LagosGuideShell>
    </>
  );
}
