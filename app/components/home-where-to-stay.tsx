import Link from "next/link";
import { partnerEarning } from "../affiliate-config";
import { goHref } from "../affiliate-partners";
import { homeCard, HomeSection } from "./home-section";
import { PartnerDisclosure } from "./partner-modules";
import { PartnerLink } from "./tracked-link";

const lagosStay = { city: "Lagos", country: "Nigeria", placement: "home-where-to-stay" } as const;

const neighbourhoodStays = [
  { label: "Victoria Island stays", area: "Victoria Island" },
  { label: "Ikoyi stays", area: "Ikoyi" },
  { label: "Lekki stays", area: "Lekki" },
] as const;

export function HomeWhereToStay() {
  const bookingEarning = partnerEarning("booking");
  const expediaEarning = partnerEarning("expedia");
  const earning = bookingEarning || expediaEarning;

  return (
    <HomeSection
      id="where-to-stay"
      number="05"
      kicker="Hotels"
      title="Where to stay"
      titleId="where-to-stay-heading"
      lede="Search Lagos hotels on Booking.com or Expedia. Prices and booking stay on those sites."
      action={{ href: "/guides/where-to-stay-lagos-december", label: "Lagos stay guide" }}
    >
      <div className={`${homeCard} px-5 py-6 md:px-6`}>
        <div className="flex flex-wrap gap-3">
          <PartnerLink
            href={goHref("booking", lagosStay)}
            partner="booking"
            placement={lagosStay.placement}
            event="stay_click"
            earning={bookingEarning}
            className="inline-flex min-h-11 items-center bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-chart"
          >
            Lagos stays on Booking.com
          </PartnerLink>
          <PartnerLink
            href={goHref("expedia", lagosStay)}
            partner="expedia"
            placement={lagosStay.placement}
            event="stay_click"
            earning={expediaEarning}
            className="inline-flex min-h-11 items-center border border-ink/25 bg-paper px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide"
          >
            Lagos stays on Expedia
          </PartnerLink>
        </div>
        <nav aria-label="Lagos neighbourhood stay searches" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {neighbourhoodStays.map((item) => (
            <span key={item.area} className="inline-flex flex-wrap items-center gap-x-2">
              <PartnerLink
                href={goHref("booking", { ...lagosStay, area: item.area, placement: `home-stay-${item.area.toLowerCase().replace(/\s+/g, "-")}` })}
                partner="booking"
                placement={`home-stay-${item.area.toLowerCase().replace(/\s+/g, "-")}`}
                event="stay_click"
                earning={bookingEarning}
                className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
              >
                {item.label} on Booking.com
              </PartnerLink>
              <span className="text-muted">·</span>
              <PartnerLink
                href={goHref("expedia", { ...lagosStay, area: item.area, placement: `home-stay-${item.area.toLowerCase().replace(/\s+/g, "-")}` })}
                partner="expedia"
                placement={`home-stay-${item.area.toLowerCase().replace(/\s+/g, "-")}`}
                event="stay_click"
                earning={expediaEarning}
                className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
              >
                Expedia
              </PartnerLink>
            </span>
          ))}
        </nav>
        <p className="mt-4 text-sm leading-7 text-muted">
          Prefer a neighbourhood guide first? Open{" "}
          <Link href="/lagos/victoria-island" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Victoria Island
          </Link>
          {", "}
          <Link href="/lagos/ikoyi" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Ikoyi
          </Link>
          {" or "}
          <Link href="/lagos/lekki" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Lekki
          </Link>
          .
        </p>
        <PartnerDisclosure earning={earning} />
      </div>
    </HomeSection>
  );
}
