"use client";

import Image from "next/image";
import Link from "next/link";
import { goHref, type PartnerSlug } from "../affiliate-partners";
import { homeCard } from "./home-section";
import { PartnerLangSwitch, usePartnerLang } from "./partner-lang";
import { SailyWordmark } from "./saily-wordmark";
import { PartnerLink } from "./tracked-link";

const lagos = { city: "Lagos", country: "Nigeria" } as const;

const copy = {
  en: {
    kicker: "Travel Partners",
    title: "Book and plan with these partners",
    lede: "Stays, flights, travel money, and eSIM data open on each partner’s own site. This directory does not take bookings or payments.",
    disclosure:
      "We may earn a commission if you book or sign up through these links.",
    labelled: "Disclosure",
    plain: "Bookings and sign-ups take place on partner sites.",
    partners: {
      expedia: {
        role: "Hotels and flights",
        blurb: "Search Lagos hotels on Expedia. Prices and booking stay on Expedia.",
        cta: "Open Expedia",
      },
      booking: {
        role: "Stays",
        blurb: "Search Lagos hotels and short stays on Booking.com.",
        cta: "Open Booking.com",
      },
      wise: {
        role: "International money and travel card",
        blurb: "Hold USD, GBP, and EUR, send money to NGN, and spend abroad where Wise cards are available. Live rates and fees are shown on Wise.",
        cta: "Open Wise",
      },
      saily: {
        role: "Travel eSIM data",
        blurb: "Get data for Nigeria, Ghana, and West Africa before you land.",
        cta: "Open Saily",
      },
    },
  },
  fr: {
    kicker: "Partenaires voyage",
    title: "Réservez et préparez le voyage avec ces partenaires",
    lede: "Séjours, vols, argent de voyage et données eSIM s’ouvrent sur le site de chaque partenaire. Cet annuaire ne prend ni réservation ni paiement.",
    disclosure:
      "Nous pouvons percevoir une commission si vous réservez ou vous inscrivez via ces liens.",
    labelled: "Divulgation",
    plain: "Les réservations et inscriptions se font sur les sites partenaires.",
    partners: {
      expedia: {
        role: "Hôtels et vols",
        blurb: "Cherchez des hôtels à Lagos sur Expedia. Prix et réservation restent sur Expedia.",
        cta: "Ouvrir Expedia",
      },
      booking: {
        role: "Séjours",
        blurb: "Cherchez des hôtels et courts séjours à Lagos sur Booking.com.",
        cta: "Ouvrir Booking.com",
      },
      wise: {
        role: "Argent international et carte de voyage",
        blurb: "Détenez USD, GBP et EUR, envoyez vers le NGN et dépensez à l’étranger selon la disponibilité de la carte Wise. Taux et frais en direct sur Wise.",
        cta: "Ouvrir Wise",
      },
      saily: {
        role: "Données eSIM de voyage",
        blurb: "Obtenez des données pour le Nigeria, le Ghana et l’Afrique de l’Ouest avant d’atterrir.",
        cta: "Ouvrir Saily",
      },
    },
  },
} as const;

const cards: {
  slug: PartnerSlug;
  name: string;
  event: "stay_click" | "outbound_go";
  query: { city?: string; country?: string; placement: string };
}[] = [
  {
    slug: "expedia",
    name: "Expedia",
    event: "stay_click",
    query: { ...lagos, placement: "home-travel-partners" },
  },
  {
    slug: "booking",
    name: "Booking.com",
    event: "stay_click",
    query: { ...lagos, placement: "home-travel-partners" },
  },
  {
    slug: "wise",
    name: "Wise",
    event: "outbound_go",
    query: { placement: "home-travel-partners" },
  },
  {
    slug: "saily",
    name: "Saily",
    event: "outbound_go",
    query: { placement: "home-travel-partners" },
  },
];

export function HomeTravelPartnersView({
  earning,
}: {
  earning: Record<"expedia" | "booking" | "wise" | "saily", boolean>;
}) {
  const { lang, setLang } = usePartnerLang();
  const text = copy[lang];

  return (
    <section id="travel-partners" aria-labelledby="travel-partners-heading" className="scroll-mt-36" lang={lang}>
      <div className="mx-auto w-full min-w-0 max-w-6xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pb-14 lg:pt-14">
        <div className="border-t border-ink pt-4">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">
                <span>09</span> — {text.kicker}
              </p>
              <h2
                id="travel-partners-heading"
                className="mt-3 text-balance font-display text-3xl leading-none tracking-tight sm:text-4xl md:text-5xl"
              >
                {text.title}
              </h2>
            </div>
            <PartnerLangSwitch lang={lang} onChange={setLang} />
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{text.lede}</p>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:mt-8">
          {cards.map((partner) => {
            const details = text.partners[partner.slug as keyof typeof text.partners];
            const banner =
              partner.slug === "wise"
                ? lang === "fr"
                  ? {
                      src: "/images/partners/wise_1011l171315.png",
                      alt: "Wise : rapide, juste. Taux de change moyen du marché et faibles frais.",
                    }
                  : {
                      src: "/images/partners/wise_1101l164982.png",
                      alt: "Wise: real fast, real fair. Mid-market exchange rate and fair fees.",
                    }
                : partner.slug === "saily"
                  ? lang === "fr"
                    ? {
                        src: "/images/partners/saily-banners-affordable-esim-1200x628-fr.png",
                        alt: "Saily : toujours connecté, toujours en mouvement. Forfaits eSIM data abordables.",
                      }
                    : {
                        src: "/images/partners/saily-banners-affordable-esim-1200x628.png",
                        alt: "Saily: always connected, always on course. Affordable eSIM data plans.",
                      }
                  : null;
            return (
              <li key={partner.slug}>
                <article className={`flex h-full flex-col overflow-hidden ${homeCard}`}>
                  {banner ? (
                    <PartnerLink
                      href={goHref(partner.slug, partner.query)}
                      partner={partner.slug}
                      placement={partner.query.placement}
                      event={partner.event}
                      earning={earning[partner.slug as keyof typeof earning]}
                      className="block overflow-hidden"
                    >
                      <Image
                        src={banner.src}
                        alt={banner.alt}
                        width={1200}
                        height={628}
                        className="block h-auto w-full"
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 280px"
                      />
                    </PartnerLink>
                  ) : null}
                  <div className="flex flex-1 flex-col px-5 py-6">
                    {partner.slug === "saily" ? (
                      <SailyWordmark tone="black" className="h-10 w-auto" />
                    ) : (
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">
                        {details.role}
                      </p>
                    )}
                    {partner.slug === "saily" ? (
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">
                        {details.role}
                      </p>
                    ) : null}
                    <h3 className="mt-3 font-display text-3xl leading-none tracking-tight">{partner.name}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-muted">{details.blurb}</p>
                    <PartnerLink
                      href={goHref(partner.slug, partner.query)}
                      partner={partner.slug}
                      placement={partner.query.placement}
                      event={partner.event}
                      earning={earning[partner.slug as keyof typeof earning]}
                      className="mt-5 inline-flex min-h-11 items-center self-start border border-ink/20 bg-paper px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:border-oxide hover:text-oxide"
                    >
                      {details.cta}
                    </PartnerLink>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 max-w-3xl text-xs leading-5 text-muted">
          {Object.values(earning).some(Boolean) ? text.disclosure : text.plain}{" "}
          <Link href="/disclosure" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            {text.labelled}
          </Link>
        </p>
      </div>
    </section>
  );
}
