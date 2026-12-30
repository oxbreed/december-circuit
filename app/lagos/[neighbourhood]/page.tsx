import { Suspense } from "react";
import { LandmarkPhotoInformation } from "../../components/landmark-photo-information";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { partnerEarning } from "../../affiliate-config";
import { goHref } from "../../affiliate-partners";
import { HubEditorial, HubFaqList } from "../../components/hub-editorial";
import { JsonLd } from "../../components/json-ld";
import { LagosGuideShell, lagosLink } from "../../components/lagos-guide-chrome";
import { PartnerLink } from "../../components/tracked-link";
import {
  breadcrumbJsonLd,
  faqPageJsonLdFor,
  listedPlacesItemListJsonLd,
  touristDestinationJsonLd,
  webPageJsonLd,
} from "../../jsonld";
import {
  lagosCalculatorPath,
  lagosGuideIndex,
  lagosHubPath,
} from "../../lagos-guides";
import {
  lagosNeighbourhoodBySlug,
  lagosNeighbourhoodIds,
  placesInLagosNeighbourhood,
} from "../../lagos-neighbourhoods";
import { livePlacesOnFile } from "../../live-directory";
import { pageMetadata } from "../../site";

export function generateStaticParams() {
  return lagosNeighbourhoodIds.map((neighbourhood) => ({ neighbourhood }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ neighbourhood: string }>;
}) {
  const { neighbourhood } = await params;
  const hood = lagosNeighbourhoodBySlug(neighbourhood);
  if (!hood) return { title: "Lagos neighbourhood not found", robots: { index: false, follow: false }, alternates: { canonical: null } };
  return pageMetadata({
    title: `${hood.name} Lagos: stays, food and nights`,
    description: `${hood.name}, Lagos: ${hood.overview}`,
    path: hood.path,
  });
}

export default function LagosNeighbourhoodPage({ params }: { params: Promise<{ neighbourhood: string }> }) {
  return <Suspense fallback={<main id="top" className="mx-auto max-w-6xl px-5 pt-28">Loading directory…</main>}><LagosNeighbourhoodBody params={params} /></Suspense>;
}

async function LagosNeighbourhoodBody({ params }: { params: Promise<{ neighbourhood: string }> }) {
  await connection();
  const { neighbourhood } = await params;
  const hood = lagosNeighbourhoodBySlug(neighbourhood);
  if (!hood) notFound();

  const places = placesInLagosNeighbourhood(await livePlacesOnFile(), hood.id);
  const stayQuery = {
    city: "Lagos",
    country: "Nigeria",
    area: hood.bookingArea === "Lagos" ? undefined : hood.bookingArea,
    placement: `lagos-${hood.id}`,
  };
  const bookingHref = goHref("booking", stayQuery);
  const expediaHref = goHref("expedia", stayQuery);
  const itemList = listedPlacesItemListJsonLd({
    name: `Listed places in ${hood.name}, Lagos`,
    places,
  });

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: hood.path,
          name: `${hood.name}, Lagos`,
          description: hood.overview,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lagos", path: lagosHubPath },
          { name: hood.name, path: hood.path },
        ])}
      />
      <JsonLd
        data={touristDestinationJsonLd({
          path: hood.path,
          name: `${hood.name}, Lagos`,
          description: hood.overview,
          locality: hood.name === "Mainland" ? "Lagos" : hood.name,
          country: "Nigeria",
        })}
      />
      {itemList ? <JsonLd data={itemList} /> : null}
      <JsonLd data={faqPageJsonLdFor(hood.path, hood.faqs)} />
      <LagosGuideShell
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Lagos", href: lagosHubPath },
          { name: hood.name },
        ]}
        kicker={hood.kicker}
        title={
          <>
            {hood.name} <span className="italic text-oxide">Lagos</span>
          </>
        }
        lede={hood.overview}
        currentPath={hood.path}
      >
        <figure className="relative mt-10 max-w-4xl">
          <Image
            src={hood.image.src}
            alt={hood.image.alt}
            width={1600}
            height={1000}
            className="h-auto w-full object-cover"
            priority
          />
          <LandmarkPhotoInformation src={hood.image.src} label={hood.image.alt} />
        </figure>

        <HubEditorial copy={hood} />

        <p className="mt-8 flex flex-wrap gap-3">
          <PartnerLink
            href={bookingHref}
            partner="booking"
            placement={`lagos-${hood.id}`}
            event="stay_click"
            earning={partnerEarning("booking")}
            className="inline-flex bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-chart"
          >
            Search stays in {hood.name}
          </PartnerLink>
          <PartnerLink
            href={expediaHref}
            partner="expedia"
            placement={`lagos-${hood.id}`}
            event="stay_click"
            earning={partnerEarning("expedia")}
            className="inline-flex border border-ink/25 px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide"
          >
            Expedia stays in {hood.name}
          </PartnerLink>
        </p>

        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight">Venues on file</h2>
          {places.length === 0 ? (
            <p className="mt-4 text-sm leading-7 text-muted">
              No listing on file currently names {hood.name} in its area line. Browse the full
              Lagos directory instead.
            </p>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {places.map((place) => (
                <li key={place.slug} className="border border-ink/15 bg-chart px-5 py-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">{place.category}</p>
                  <Link href={`/place/${place.slug}`} className="mt-2 block font-display text-2xl tracking-tight hover:text-oxide">
                    {place.name}
                  </Link>
                  {place.area ? <p className="mt-2 text-sm text-muted">{place.area}</p> : null}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12 border-t border-ink/10 pt-8">
          <h2 className="font-display text-3xl tracking-tight">Lagos guides</h2>
          <p className="mt-3 text-sm leading-7">
            {lagosGuideIndex.map((guide, index) => (
              <span key={guide.path}>
                {index > 0 ? " · " : null}
                <Link href={guide.path} className={lagosLink}>
                  {guide.title}
                </Link>
              </span>
            ))}
            {" · "}
            <Link href={lagosCalculatorPath} className={lagosLink}>
              Budget calculator
            </Link>
          </p>
        </section>

        <HubFaqList items={hood.faqs} />
      </LagosGuideShell>
    </>
  );
}
