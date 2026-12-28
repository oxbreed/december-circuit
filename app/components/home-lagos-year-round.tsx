import Image from "next/image";
import Link from "next/link";
import { lagosCalculatorPath, lagosGuideIndex, lagosHubPath } from "../lagos-guides";
import { homeCard, HomeSection } from "./home-section";

export function HomeLagosYearRound() {
  return (
    <HomeSection
      id="lagos-year-round"
      number="03"
      kicker="Year-round Lagos"
      title="Eat, beach, hang out, budget"
      titleId="lagos-year-round-heading"
      lede="Guides for any month in Lagos, plus a weekend and Detty December budget calculator. December events stay in Featured this season."
      action={{ href: lagosHubPath, label: "Lagos guides" }}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
        <Link href={lagosCalculatorPath} className={`motion-lift overflow-hidden ${homeCard} hover:border-oxide/40`}>
          <span className="relative block aspect-[16/10] overflow-hidden bg-ink">
            <Image
              src="/hubs/la-campagne-tropicana-card.webp"
              alt="Palms, a lagoon jetty and the beach at La Campagne Tropicana in Lagos"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="motion-zoom object-cover object-center"
            />
          </span>
          <span className="block px-4 py-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">Calculator</span>
            <span className="mt-1.5 block font-display text-3xl leading-none tracking-tight">
              Lagos weekend budget
            </span>
            <span className="mt-2 block text-sm leading-6 text-muted">
              Trip length, Mainland or Island, vibe and activities — naira, pounds and dollars.
            </span>
            <span className="mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">
              Open calculator →
            </span>
          </span>
        </Link>
        <ul className="grid gap-3 sm:grid-cols-3">
          {lagosGuideIndex
            .filter((guide) => guide.path !== lagosCalculatorPath)
            .map((guide) => (
              <li key={guide.path}>
                <Link
                  href={guide.path}
                  className={`motion-lift flex h-full flex-col ${homeCard} px-4 py-5 hover:border-oxide/40`}
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-lagoon">{guide.kicker}</span>
                  <span className="mt-2 font-display text-2xl leading-none tracking-tight">{guide.title}</span>
                  <span className="mt-3 flex-1 text-sm leading-6 text-muted">{guide.blurb}</span>
                  <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">Read →</span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </HomeSection>
  );
}
