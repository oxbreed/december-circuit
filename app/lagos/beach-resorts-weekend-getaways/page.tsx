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
import { ExperiencePartners, StayPartners } from "../../components/partner-modules";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLdFor,
} from "../../jsonld";
import { lagosResortsPath, resortFaqs } from "../../lagos-guides";
import { placeIsThin } from "../../place-seo";
import type { PlaceRecord } from "../../place-catalog";
import { livePlacesOnFile } from "../../live-directory";
import { pageMetadata } from "../../site";

export const metadata = pageMetadata({
  title: "Lagos beach resorts and weekend getaways",
  description:
    "Lagos beach resorts and weekend getaways with day-pass price bands, listed Ilashe and Lekki stays, and labelled hotel searches on partner sites.",
  path: lagosResortsPath,
  type: "article",
});

const lagos = { city: "Lagos", country: "Nigeria" } as const;

const resortNames = [
  "La Cream Beach Resort",
  "La Manga Luxury Beach Villas",
  "Sencillo Beach House",
  "Lekki Leisure Lake",
  "La Campagne Tropicana Beach Resort",
  "Jara Beach Resort",
  "Ziba Beach Resort",
  "Atican Beach Resort",
];

const beachNames = ["Elegushi Beach", "Eleko Beach", "Tarkwa Bay Beach"];

function listed(names: string[], catalog: readonly PlaceRecord[]) {
  return names.flatMap((name) => {
    const place = catalog.find((item) => item.city === "Lagos" && item.name === name);
    if (!place) return [];
    const thin = placeIsThin(place);
    return [{ ...place, href: thin ? place.url : `/place/${place.slug}`, outbound: thin }];
  });
}

export default async function LagosResortsPage() {
  const catalog = await livePlacesOnFile();
  const resorts = listed(resortNames, catalog);
  const beaches = listed(beachNames, catalog);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lagos", path: "/lagos" },
          { name: "Beach resorts and weekend getaways", path: lagosResortsPath },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          path: lagosResortsPath,
          headline: "Top Lagos beach resorts and weekend getaways",
          description:
            "Lagos beach resorts, public beaches and day-pass planning bands, with partner hotel searches.",
          image: "/hubs/la-campagne-tropicana-card.webp",
          datePublished: "2026-12-27",
        })}
      />
      <JsonLd data={faqPageJsonLdFor(lagosResortsPath, resortFaqs)} />
      <LagosGuideShell
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Lagos", href: "/lagos" },
          { name: "Beach resorts" },
        ]}
        kicker="Lagos · beaches · year-round"
        title={
          <>
            Beach resorts and <span className="italic text-oxide">weekend getaways</span>
          </>
        }
        lede={
          <>
            Listed Lagos beaches and resorts, day-pass planning bands, and labelled hotel
            searches. Landmark Beach is closed and is not offered as a day out.
          </>
        }
        currentPath={lagosResortsPath}
      >
        <PriceBandNote />

        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">Resorts and beach houses on file</h2>
          <ul className="mt-5 grid gap-3">
            {resorts.map((place) => (
              <li key={place.slug} className="border border-ink/15 bg-chart px-5 py-4">
                <p className="font-display text-2xl leading-tight tracking-tight">
                  {place.outbound ? (
                    <a href={place.href} target="_blank" rel="noopener noreferrer" className={lagosLink}>
                      {place.name}
                    </a>
                  ) : (
                    <Link href={place.href} className={lagosLink}>
                      {place.name}
                    </Link>
                  )}
                </p>
                <p className="mt-1 text-sm leading-7 text-muted">
                  {place.area ? `${place.area} · ` : ""}
                  {place.category}
                  {place.name === "La Campagne Tropicana Beach Resort"
                    ? " · Daycation ₦15,000 per adult on the resort’s own page, checked 27 December 2026"
                    : ""}
                </p>
                {place.detail && place.checked && <p className="mt-2 text-sm leading-6 text-muted">{place.detail}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-ink/10 pt-10">
          <h2 className="font-display text-3xl tracking-tight">Public beaches on file</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {beaches.map((place) => (
              <li key={place.slug} className="border border-ink/15 bg-paper px-5 py-4">
                {place.outbound ? (
                  <a href={place.href} target="_blank" rel="noopener noreferrer" className={lagosLink}>
                    {place.name}
                  </a>
                ) : (
                  <Link href={place.href} className={lagosLink}>
                    {place.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
            Tarkwa Bay is a boat beach from Falomo or CMS. Agree the boat fare before you leave
            the jetty. Elegushi and Eleko are road beaches on the Lekki–Epe axis.
          </p>
        </section>

        <ComparisonTable
          caption="Day-pass planning bands"
          headers={["Place", "Type", "Planning band", "Note"]}
          rows={[
            ["Elegushi Beach", "Public beach", "₦1,000–₦3,000 gate", "Lounges and cabanas extra; confirm at the gate"],
            ["Tarkwa Bay Beach", "Boat beach", "₦1,000–₦3,000 entry", "Boat fare is negotiated; not included"],
            ["Eleko Beach", "Public beach", "₦1,000–₦3,000 gate", "Further along the Lekki–Epe Expressway"],
            ["La Campagne Tropicana", "Resort daycation", "₦15,000 adult", "Official daycation page; kids ₦5,000"],
            ["Ilashe beach houses", "Private island", "Group / boat pricing", "La Cream, La Manga and Sencillo are listed; confirm a boat"],
          ]}
        />

        <section className="mt-14 border-t border-ink/10 pt-10">
          <h2 className="font-display text-3xl tracking-tight">Stay near the beach</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Hotel searches open Trip.com, Agoda, Booking.com and Expedia through this site’s labelled
            partner links. No affiliate ID is pasted into the page.
          </p>
          <StayPartners cities={[lagos]} placement="lagos-resorts-stay" heading="Lagos hotel search" />
          <ExperiencePartners
            cities={[lagos]}
            placement="lagos-resorts-tours"
            heading="Lagos tours and experiences"
          />
        </section>

        <FeatureVenueCta placement="lagos-resorts-feature" heading="Feature your resort" />
        <ConciergeCta placement="lagos-resorts-concierge" heading="Ask about a day pass" />
        <LagosFaqList items={resortFaqs} />
      </LagosGuideShell>
    </>
  );
}
