import Link from "next/link";
import { partnerEarning } from "../affiliate-config";
import { goHref } from "../affiliate-partners";
import { homeCard } from "./home-section";
import { PartnerLink } from "./tracked-link";

const tripTools = [
  ["Visa and entry", "/visa"],
  ["Find flights", "/flights"],
  ["Explore the map", "/map"],
] as const;

const hubs = [
  {
    href: "/detty-december",
    kicker: "Season focus",
    title: "Detty December events and dates",
    blurb: "Plan your December homecoming with confirmed events in Lagos, Accra and other cities.",
  },
  {
    href: "/west-africa",
    kicker: "Year-round",
    title: "West Africa travel guides",
    blurb: "Explore city guides, heritage, hotels and things to do any time of year.",
  },
] as const;

/** Guide links for the merged Plan your trip section (no section wrapper of its own). */
export function QuickHubs() {
  return (
    <div id="hubs" className="min-w-0 scroll-mt-36">
      <h3 className="font-display text-2xl leading-none tracking-tight">Travel guides</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {hubs.map((hub) => (
          <li key={hub.href}>
            <Link
              href={hub.href}
              className={`motion-lift flex h-full flex-col ${homeCard} px-5 py-6 hover:border-oxide/40`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">{hub.kicker}</p>
              <p className="mt-3 font-display text-3xl leading-none tracking-tight">{hub.title}</p>
              <p className="mt-4 flex-1 text-sm leading-7 text-muted">{hub.blurb}</p>
              <span className="mt-5 text-[11px] uppercase tracking-[0.18em] text-oxide">Read guide</span>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Travel tools" className="mt-4 flex flex-wrap gap-2">
        {tripTools.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="inline-flex min-h-11 items-center border border-ink/15 bg-chart px-4 text-sm font-medium hover:text-oxide"
          >
            {label}
          </Link>
        ))}
        <PartnerLink
          href={goHref("expedia-flights", { city: "Lagos", country: "Nigeria", placement: "plan-your-trip" })}
          partner="expedia-flights"
          placement="plan-your-trip"
          event="outbound_go"
          earning={partnerEarning("expedia-flights")}
          className="inline-flex min-h-11 items-center border border-ink/15 bg-chart px-4 text-sm font-medium hover:text-oxide"
        >
          Flights to Lagos on Expedia
        </PartnerLink>
        <PartnerLink
          href={goHref("saily", { placement: "plan-your-trip" })}
          partner="saily"
          placement="plan-your-trip"
          event="outbound_go"
          earning={partnerEarning("saily")}
          className="inline-flex min-h-11 items-center border border-ink/15 bg-chart px-4 text-sm font-medium hover:text-oxide"
        >
          Saily eSIM
        </PartnerLink>
        <PartnerLink
          href={goHref("wise", { placement: "plan-your-trip" })}
          partner="wise"
          placement="plan-your-trip"
          event="outbound_go"
          earning={partnerEarning("wise")}
          className="inline-flex min-h-11 items-center border border-ink/15 bg-chart px-4 text-sm font-medium hover:text-oxide"
        >
          Wise travel card
        </PartnerLink>
      </nav>
    </div>
  );
}
