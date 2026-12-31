"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { goHref } from "../affiliate-partners";
import { sailyJanuaryOfferActive } from "../saily-january-offer";
import type { PartnerLang } from "./partner-lang";
import { PartnerLink } from "./tracked-link";

const copy = {
  en: {
    label: "Partner offer · 4–28 January 2027",
    title: "20% off selected Saily data plans",
    eligible: "Thailand, Vietnam, Sri Lanka, Egypt, Morocco, Mexico, the Caribbean, Kenya, South Africa and Costa Rica.",
    terms: "Unlimited plans excluded. The discount applies automatically to existing vouchers; check final eligibility and price on Saily.",
    cta: "Check eligible plans",
    disclosure: "We may earn a commission on qualifying referrals.",
    disclosureLink: "Disclosure",
  },
  fr: {
    label: "Offre partenaire · 4–28 janvier 2027",
    title: "20 % de réduction sur certains forfaits Saily",
    eligible: "Thaïlande, Vietnam, Sri Lanka, Égypte, Maroc, Mexique, Caraïbes, Kenya, Afrique du Sud et Costa Rica.",
    terms: "Forfaits illimités exclus. La réduction s’applique automatiquement aux bons existants ; vérifiez votre éligibilité et le prix final sur Saily.",
    cta: "Voir les forfaits éligibles",
    disclosure: "Nous pouvons percevoir une commission sur les transactions éligibles.",
    disclosureLink: "Divulgation",
  },
} as const;

// The normal server and first client render remain unchanged, avoiding stale
// prerendered campaign copy and hydration mismatches. Open tabs recheck too.
export function SailyJanuaryOffer({ lang, placement, earning }: {
  lang: PartnerLang;
  placement: string;
  earning: boolean;
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const refresh = () => setActive(sailyJanuaryOfferActive());
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  if (!active) return null;
  return <SailyJanuaryOfferContent lang={lang} placement={placement} earning={earning} />;
}

// Export presentation separately for deterministic render tests, no public override.
export function SailyJanuaryOfferContent({ lang, placement, earning }: {
  lang: PartnerLang;
  placement: string;
  earning: boolean;
}) {
  const text = copy[lang];
  const campaignPlacement = `${placement}-saily-january-2027`;
  const details = (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.10em] text-lagoon">{text.label}</p>
      <p className="mt-2 font-display text-xl leading-tight tracking-tight text-ink">{text.title}</p>
      <p className="mt-2 text-sm leading-6 text-ink">{text.eligible}</p>
      <p className="mt-2 text-xs leading-5 text-muted">{text.terms}</p>
      {earning ? <p className="mt-3 text-xs leading-5 text-muted">{text.disclosure}{" "}
        <Link href="/disclosure" className="underline underline-offset-4">{text.disclosureLink}</Link>
      </p> : null}
      <PartnerLink
        href={goHref("saily", { placement: campaignPlacement })}
        partner="saily"
        placement={campaignPlacement}
        event="outbound_go"
        earning={earning}
        className="mt-3 inline-flex min-h-11 items-center border border-ink/20 bg-chart px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-ink hover:border-oxide hover:text-oxide"
      >{text.cta}</PartnerLink>
    </div>
  );
  return (
    <aside aria-label={text.title} className="border-t border-ink/10 bg-chart/30 px-5 py-5 md:px-6">
      {lang === "fr" ? details : (
        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          {details}
          <PartnerLink
            href={goHref("saily", { placement: campaignPlacement + "-banner" })}
            partner="saily"
            placement={campaignPlacement + "-banner"}
            event="outbound_go"
            earning={earning}
            className="block border border-ink/10"
          >
            <Image src="/images/partners/saily-sunny-escapes-2027.webp"
              alt="Saily: 20% off plans for selected destinations. Get the deal."
              width={1200} height={628} sizes="(max-width: 768px) 100vw, 480px"
              className="block h-auto w-full" />
          </PartnerLink>
        </div>
      )}
    </aside>
  );
}
