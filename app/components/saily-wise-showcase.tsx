"use client";

import Image from "next/image";
import Link from "next/link";
import { goHref } from "../affiliate-partners";
import { PartnerLangSwitch, usePartnerLang, type PartnerLang } from "./partner-lang";
import { SailyWordmark } from "./saily-wordmark";
import { PartnerLink } from "./tracked-link";

const copy = {
  en: {
    kicker: "Partner links",
    heading: "Data and money before you land",
    lede: "Set up a travel eSIM and a multi-currency card before the flight. Plans, rates, and signup stay on Saily and Wise, not here.",
    sailyTitle: "Saily eSIM",
    sailyCopy:
      "Travel eSIM data for Nigeria, Ghana, and West Africa. Skip the airport SIM queue and land with a working connection.",
    sailyCta: "Get Saily",
    lagosSupport: "Lagos arrival notes",
    devices: "Saily on your device",
    ios: "iOS",
    android: "Android",
    generic: "Generic / All Devices",
    wiseTitle: "Wise",
    wiseCopy:
      "Send money internationally to NGN and hold USD, GBP, or EUR for travel, with a Wise card where available. Wise shows live exchange rates and fees on its own site before you send.",
    wiseCta: "Open Wise",
    wiseSupport: "Lagos evenings",
    disclosureEarn: "Affiliate link: we may earn a commission if you use these links",
    disclosurePlain: "Partner links · leaves this site",
    disclosureLink: "How links are labelled",
  },
  fr: {
    kicker: "Liens partenaires",
    heading: "Données et argent avant l’atterrissage",
    lede: "Préparez une eSIM de voyage et une carte multi-devises avant le vol. Forfaits, taux et inscription restent sur Saily et Wise, pas ici.",
    sailyTitle: "Saily eSIM",
    sailyCopy:
      "Données eSIM pour le Nigeria, le Ghana et l’Afrique de l’Ouest. Évitez la file SIM à l’aéroport et arrivez déjà connecté.",
    sailyCta: "Obtenez Saily",
    lagosSupport: "Notes d’arrivée à Lagos",
    devices: "Saily sur votre appareil",
    ios: "iOS",
    android: "Android",
    generic: "Tous appareils",
    wiseTitle: "Wise",
    wiseCopy:
      "Envoyez de l’argent à l’international vers le NGN et détenez USD, GBP ou EUR pour voyager, avec une carte Wise selon disponibilité. Wise affiche les taux et frais en direct sur son site avant l’envoi.",
    wiseCta: "Ouvrir Wise",
    wiseSupport: "Soirées à Lagos",
    disclosureEarn: "Lien affilié : nous pouvons percevoir une commission si vous utilisez ces liens",
    disclosurePlain: "Liens partenaires · quitte ce site",
    disclosureLink: "Comment les liens sont libellés",
  },
} as const;

const sailyBanners = {
  en: {
    wide: "/images/partners/saily-banners-affordable-esim-1500x300.png",
    card: "/images/partners/saily-banners-affordable-esim-1200x628.png",
    wideAlt: "Saily affordable eSIM data plans",
    cardAlt: "Saily: always connected, always on course. Affordable eSIM data plans.",
  },
  fr: {
    wide: "/images/partners/saily-banners-affordable-esim-1500x300-fr.png",
    card: "/images/partners/saily-banners-affordable-esim-1200x628-fr.png",
    wideAlt: "Saily forfaits eSIM data abordables",
    cardAlt: "Saily : toujours connecté, toujours en mouvement. Forfaits eSIM data abordables.",
  },
} as const;

const wiseBanners = {
  en: [
    {
      src: "/images/partners/wise_1101l164982.png",
      alt: "Wise: real fast, real fair. Mid-market exchange rate and fair fees.",
      width: 1200,
      height: 628,
    },
    {
      src: "/images/partners/wise_1011l165373.png",
      alt: "Wise: max ease, min fees. The smarter way to send money internationally.",
      width: 1200,
      height: 628,
    },
  ],
  fr: [
    {
      src: "/images/partners/wise_1011l171315.png",
      alt: "Wise : rapide, juste. Taux de change moyen du marché et faibles frais.",
      width: 1200,
      height: 628,
    },
    {
      src: "/images/partners/wise_1101l170887.png",
      alt: "Wise : frais minis, facilité max. La solution intelligente pour envoyer de l’argent à l’étranger.",
      width: 1200,
      height: 628,
    },
  ],
} as const;

const devices = [
  {
    id: "ios",
    src: "/images/partners/Saily-iphone-6.jpg",
    alt: "iPhone showing the Saily eSIM screen on a suitcase with a passport",
  },
  {
    id: "android",
    src: "/images/partners/Saily-android-2.jpg",
    alt: "Android phone showing the Saily eSIM screen above a city skyline",
  },
  {
    id: "generic",
    src: "/images/partners/lifestyle-image-1280x720-2.jpg",
    alt: "Traveller holding a phone, Saily eSIM for all devices",
  },
] as const;

export function SailyWiseShowcase({
  placement,
  heading,
  sailyEarning,
  wiseEarning,
  earning,
}: {
  placement: string;
  heading?: string;
  sailyEarning: boolean;
  wiseEarning: boolean;
  earning: boolean;
}) {
  const { lang, setLang } = usePartnerLang();
  const text = copy[lang];
  const saily = sailyBanners[lang];
  const wise = wiseBanners[lang];

  return (
    <div lang={lang}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">{text.kicker}</p>
          <h3 className="mt-2 font-display text-2xl leading-none tracking-tight md:text-3xl">
            {heading && lang === "en" ? heading : text.heading}
          </h3>
        </div>
        <PartnerLangSwitch lang={lang} onChange={setLang} />
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{text.lede}</p>

      <section className="mt-6 border border-ink/15 bg-paper" aria-labelledby={`${placement}-saily`}>
        <div className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-4">
          <SailyWordmark tone="yellow" className="h-12 w-auto" />
          <p className="text-[10px] uppercase tracking-[0.16em] text-chart">Travel eSIM</p>
        </div>
        <PartnerLink
          href={goHref("saily", { placement: `${placement}-saily-wide` })}
          partner="saily"
          placement={`${placement}-saily-wide`}
          event="outbound_go"
          earning={sailyEarning}
          className="block"
        >
          <Image
            src={saily.wide}
            alt={saily.wideAlt}
            width={1500}
            height={300}
            className="block h-auto w-full"
            sizes="(max-width: 768px) 100vw, 1100px"
          />
        </PartnerLink>
        <div className="grid gap-5 px-5 py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-6">
          <div>
            <h4 id={`${placement}-saily`} className="font-display text-2xl leading-none tracking-tight">
              {text.sailyTitle}
            </h4>
            <p className="mt-3 text-sm leading-7 text-muted">{text.sailyCopy}</p>
            <PartnerLink
              href={goHref("saily", { placement })}
              partner="saily"
              placement={placement}
              event="outbound_go"
              earning={sailyEarning}
              className="mt-5 inline-flex min-h-11 items-center border border-ink/20 bg-chart px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:border-oxide hover:text-oxide"
            >
              {text.sailyCta}
            </PartnerLink>
          </div>
          <PartnerLink
            href={goHref("saily", { placement: `${placement}-saily-card` })}
            partner="saily"
            placement={`${placement}-saily-card`}
            event="outbound_go"
            earning={sailyEarning}
            className="block overflow-hidden border border-ink/10"
          >
            <Image
              src={saily.card}
              alt={saily.cardAlt}
              width={1200}
              height={628}
              className="block h-auto w-full"
              sizes="(max-width: 768px) 100vw, 480px"
            />
          </PartnerLink>
        </div>
        <div className="border-t border-ink/10 px-5 py-5 md:px-6">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{text.lagosSupport}</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            <li className="relative aspect-[16/9] overflow-hidden bg-ink">
              <Image
                src="/images/partners/saily-lagos-waterfront.jpg"
                alt="Traveller on a Lagos waterfront balcony holding a phone"
                fill
                sizes="(max-width: 640px) 100vw, 480px"
                className="object-cover object-center"
              />
            </li>
            <li className="relative aspect-[16/9] overflow-hidden bg-ink">
              <Image
                src="/images/partners/saily-lagos-arrivals.jpg"
                alt="Traveller leaving Lagos airport arrivals with a suitcase and phone"
                fill
                sizes="(max-width: 640px) 100vw, 480px"
                className="object-cover object-center"
              />
            </li>
          </ul>
        </div>
        <div className="border-t border-ink/10 px-5 py-5 md:px-6">
          <p className="text-[11px] uppercase tracking-[0.16em] text-lagoon">{text.devices}</p>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {devices.map((device) => (
              <li key={device.id}>
                <PartnerLink
                  href={goHref("saily", { placement: `${placement}-saily-${device.id}` })}
                  partner="saily"
                  placement={`${placement}-saily-${device.id}`}
                  event="outbound_go"
                  earning={sailyEarning}
                  className="flex h-full flex-col border border-ink/15 bg-chart"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden bg-ink">
                    <Image
                      src={device.src}
                      alt={device.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover object-center"
                    />
                  </span>
                  <span className="px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink">
                    {deviceLabel(lang, device.id)}
                  </span>
                </PartnerLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-6 overflow-hidden border border-ink/15 bg-paper" aria-labelledby={`${placement}-wise`}>
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#163300] px-5 py-4">
          <p className="font-display text-3xl leading-none tracking-tight text-[#9fe870]">Wise</p>
          <p className="text-[10px] uppercase tracking-[0.16em] text-chart">
            {lang === "fr" ? "Argent de voyage" : "Travel money"}
          </p>
        </div>
        <ul className="grid gap-4 px-5 py-5 md:grid-cols-2 md:px-6">
          {wise.map((banner) => (
            <li key={banner.src}>
              <PartnerLink
                href={goHref("wise", { placement: `${placement}-wise` })}
                partner="wise"
                placement={`${placement}-wise`}
                event="outbound_go"
                earning={wiseEarning}
                className="block overflow-hidden border border-ink/10 bg-chart"
              >
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  width={banner.width}
                  height={banner.height}
                  className="block h-auto w-full"
                  sizes="(max-width: 768px) 100vw, 520px"
                />
              </PartnerLink>
            </li>
          ))}
        </ul>
        <div className="border-t border-ink/10 px-5 py-5 md:px-6">
          <h4 id={`${placement}-wise`} className="font-display text-2xl leading-none tracking-tight">
            {text.wiseTitle}
          </h4>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{text.wiseCopy}</p>
          <figure className="mt-4">
            <ul className="grid gap-3 sm:grid-cols-2">
              <li className="relative aspect-[16/9] overflow-hidden bg-ink">
                <Image
                  src="/images/partners/wise-lagos-couple.jpg"
                  alt="Couple at a Lagos waterfront table looking at a phone and a green travel card"
                  fill
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="object-cover object-center"
                />
              </li>
              <li className="relative aspect-[16/9] overflow-hidden bg-ink">
                <Image
                  src="/images/partners/wise-lagos-rooftop.jpg"
                  alt="Friends at a Victoria Island rooftop table at night"
                  fill
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="object-cover object-center"
                />
              </li>
            </ul>
            <figcaption className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted">
              {text.wiseSupport}
            </figcaption>
          </figure>
          <PartnerLink
            href={goHref("wise", { placement })}
            partner="wise"
            placement={placement}
            event="outbound_go"
            earning={wiseEarning}
            className="mt-5 inline-flex min-h-11 items-center border border-ink/20 bg-chart px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:border-oxide hover:text-oxide"
          >
            {text.wiseCta}
          </PartnerLink>
        </div>
      </section>
      <p className="mt-4 text-[11px] leading-5 uppercase tracking-[0.12em] text-muted">
        {earning ? `${text.disclosureEarn} · ` : `${text.disclosurePlain} · `}
        <Link href="/disclosure" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          {text.disclosureLink}
        </Link>
      </p>
    </div>
  );
}

function deviceLabel(lang: PartnerLang, id: (typeof devices)[number]["id"]) {
  if (id === "ios") return copy[lang].ios;
  if (id === "android") return copy[lang].android;
  return copy[lang].generic;
}
