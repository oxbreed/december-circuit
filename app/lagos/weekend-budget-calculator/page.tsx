import Link from "next/link";
import { JsonLd } from "../../components/json-ld";
import { LagosBudgetCalculator } from "../../components/lagos-budget-calculator";
import {
  LagosFaqList,
  LagosGuideShell,
  lagosLink,
} from "../../components/lagos-guide-chrome";
import {
  CalculatorSponsorSlot,
  ConciergeCta,
  FeatureVenueCta,
} from "../../components/lagos-monetization";
import { FlightPartners, StayPartners, TravelEssentials } from "../../components/partner-modules";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLdFor,
} from "../../jsonld";
import { BUDGET_FX } from "../../lagos-budget";
import { calculatorFaqs, lagosCalculatorPath } from "../../lagos-guides";
import { pageMetadata } from "../../site";

export const metadata = pageMetadata({
  title: "Lagos weekend and Detty December budget calculator",
  description:
    "Estimate a Lagos weekend or Detty December trip in naira, pounds and dollars. Pick days, Mainland or Island, vibe and activities, then share the total.",
  path: lagosCalculatorPath,
  type: "article",
});

const lagos = { city: "Lagos", country: "Nigeria" } as const;

export default function LagosBudgetCalculatorPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Lagos", path: "/lagos" },
          { name: "Budget calculator", path: lagosCalculatorPath },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          path: lagosCalculatorPath,
          headline: "Lagos Weekend and Detty December Budget Calculator",
          description:
            "Interactive Lagos trip budget calculator with naira, pound and dollar planning totals.",
          image: "/hubs/la-campagne-tropicana-card.webp",
          datePublished: "2026-12-27",
        })}
      />
      <JsonLd data={faqPageJsonLdFor(lagosCalculatorPath, calculatorFaqs)} />
      <LagosGuideShell
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Lagos", href: "/lagos" },
          { name: "Budget calculator" },
        ]}
        kicker="Lagos · budget · year-round"
        title={
          <>
            Weekend and Detty December <span className="italic text-oxide">budget calculator</span>
          </>
        }
        lede={
          <>
            Choose 1–14 days, Mainland, Island or both, a vibe tier, and the activities you
            actually want. The total is a planning estimate in naira, pounds and dollars.
          </>
        }
        currentPath={lagosCalculatorPath}
      >
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
          FX planning rates checked {BUDGET_FX.checked}: ₦{BUDGET_FX.ngnPerUsd.toLocaleString("en-NG")}{" "}
          to $1 and ₦{BUDGET_FX.ngnPerGbp.toLocaleString("en-NG")} to £1 ({BUDGET_FX.source}).
          Flights into Lagos are not included.{" "}
          <Link href="/flights" className={lagosLink}>
            Search flights
          </Link>
          .
        </p>

        <LagosBudgetCalculator />
        <CalculatorSponsorSlot />
        <FlightPartners placement="lagos-calculator-flights" />
        <TravelEssentials
          placement="lagos-calculator-essentials"
          heading="Cover data and FX for this budget"
        />
        <StayPartners
          cities={[lagos]}
          placement="lagos-calculator-stay"
          heading="Search Lagos hotels for these dates"
        />
        <FeatureVenueCta placement="lagos-calculator-feature" />
        <ConciergeCta placement="lagos-calculator-concierge" />
        <LagosFaqList items={calculatorFaqs} />
      </LagosGuideShell>
    </>
  );
}
