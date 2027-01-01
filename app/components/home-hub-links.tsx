import Link from "next/link";
import { lagosHubPath } from "../lagos-guides";
import { lagosNeighbourhoods } from "../lagos-neighbourhoods";
import { homeCard, HomeSection } from "./home-section";

const neighbourhoodBlurbs: Record<string, string> = {
  "victoria-island": "Hotels, restaurants and nightlife in one Island district.",
  ikoyi: "Quieter Island stays and restaurants beside Victoria Island.",
  lekki: "Phase 1 dining, beaches and weekend stays on the axis.",
  mainland: "Ikeja, Yaba and Surulere, including airport-side stays.",
};

const cityHubs = [
  {
    href: lagosHubPath,
    kicker: "Lagos",
    title: "Lagos",
    blurb: "Year-round neighbourhoods, food, beaches and a weekend budget.",
  },
  ...lagosNeighbourhoods.map((hood) => ({
    href: hood.path,
    kicker: hood.kicker,
    title: hood.name,
    blurb: neighbourhoodBlurbs[hood.id],
  })),
  {
    href: "/accra",
    kicker: "Accra · Ghana",
    title: "Accra",
    blurb: "Stays, dining, nightlife and confirmed events in Ghana’s capital.",
  },
  {
    href: "/abuja",
    kicker: "Abuja · Nigeria",
    title: "Abuja",
    blurb: "Stays, dining and nightlife around Nigeria’s capital.",
  },
  {
    href: "/cities/abidjan",
    kicker: "Abidjan · Côte d’Ivoire",
    title: "Abidjan",
    blurb: "Year-round places, upcoming events and French city guides.",
  },
] as const;

export function HomeHubLinks() {
  return (
    <HomeSection
      id="city-hubs"
      number="02"
      kicker="City hubs"
      title="Explore by destination"
      titleId="city-hubs-heading"
      lede="Get to know a city or find the neighbourhood that fits your plans."
      action={{ href: "/west-africa", label: "West Africa guides" }}
    >
      <nav aria-label="City and neighbourhood hubs">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cityHubs.map((hub) => (
            <li key={hub.href}>
              <Link
                href={hub.href}
                className={`motion-lift flex h-full flex-col ${homeCard} px-4 py-5 hover:border-oxide/40`}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">{hub.kicker}</span>
                <span className="mt-2 font-display text-2xl leading-none tracking-tight">{hub.title}</span>
                <span className="mt-3 flex-1 text-sm leading-6 text-muted">{hub.blurb}</span>
                <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">Open hub →</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </HomeSection>
  );
}
