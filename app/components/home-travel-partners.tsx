import Link from "next/link";
import { partnerEarning } from "../affiliate-config";
import { goHref, type PartnerSlug } from "../affiliate-partners";
import { homeCard, HomeSection } from "./home-section";
import { PartnerLink } from "./tracked-link";

const lagos = { city: "Lagos", country: "Nigeria" } as const;

const partners: {
  slug: PartnerSlug;
  name: string;
  role: string;
  blurb: string;
  cta: string;
  event: "stay_click" | "outbound_go";
  query: { city?: string; country?: string; placement: string };
}[] = [
  {
    slug: "expedia",
    name: "Expedia",
    role: "Hotels and flights",
    blurb: "Search Lagos hotels on Expedia. Prices and booking stay on Expedia.",
    cta: "Open Expedia",
    event: "stay_click",
    query: { ...lagos, placement: "home-travel-partners" },
  },
  {
    slug: "booking",
    name: "Booking.com",
    role: "Stays",
    blurb: "Search Lagos hotels and short stays on Booking.com.",
    cta: "Open Booking.com",
    event: "stay_click",
    query: { ...lagos, placement: "home-travel-partners" },
  },
  {
    slug: "wise",
    name: "Wise",
    role: "International money and travel card",
    blurb: "Hold and spend USD, GBP, EUR, and NGN with the real exchange rate.",
    cta: "Open Wise",
    event: "outbound_go",
    query: { placement: "home-travel-partners" },
  },
  {
    slug: "saily",
    name: "Saily",
    role: "Travel eSIM data",
    blurb: "Get data for Nigeria, Ghana, and West Africa before you land.",
    cta: "Open Saily",
    event: "outbound_go",
    query: { placement: "home-travel-partners" },
  },
];

/** Front-page credibility strip for the four verified affiliate partners. */
export function HomeTravelPartners() {
  return (
    <HomeSection
      id="travel-partners"
      number="09"
      kicker="Travel Partners"
      title="Book and plan with these partners"
      titleId="travel-partners-heading"
      lede="Stays, flights, travel money, and eSIM data open on each partner’s own site. This directory does not take bookings or payments."
    >
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {partners.map((partner) => {
          const earning = partnerEarning(partner.slug);
          return (
            <li key={partner.slug}>
              <article className={`flex h-full flex-col ${homeCard} px-5 py-6`}>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">
                  {partner.role}
                </p>
                <h3 className="mt-3 font-display text-3xl leading-none tracking-tight">{partner.name}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-muted">{partner.blurb}</p>
                <PartnerLink
                  href={goHref(partner.slug, partner.query)}
                  partner={partner.slug}
                  placement={partner.query.placement}
                  event={partner.event}
                  earning={earning}
                  className="mt-5 inline-flex min-h-11 items-center self-start border border-ink/20 bg-paper px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:border-oxide hover:text-oxide"
                >
                  {partner.cta}
                </PartnerLink>
              </article>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 max-w-3xl text-[11px] leading-5 uppercase tracking-[0.12em] text-muted">
        Affiliate partners: we may earn a commission on qualifying bookings at no extra cost to you ·{" "}
        <Link href="/disclosure" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          How links are labelled
        </Link>
      </p>
    </HomeSection>
  );
}
