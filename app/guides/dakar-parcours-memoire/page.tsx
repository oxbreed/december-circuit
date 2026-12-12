import { guideBySlug, guideLanguageLinks } from "../../bilingual-travel-guides";
import { GuideLanguageLinks } from "../../components/guide-language-links";
import Link from "next/link";
import { dakarHeritageGuide as guide } from "../../city-itineraries";
import { JsonLd } from "../../components/json-ld";
import { absoluteUrl, pageMetadata, siteUrl } from "../../site";

const page = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.path,
  type: "article",
});

const pair = guideBySlug("dakar-parcours-memoire")!.pair;

export const metadata = {
  ...page,
  alternates: { ...page.alternates, languages: guideLanguageLinks(pair) },
  openGraph: { ...page.openGraph, locale: "fr_SN" },
};

const linkClass = "underline decoration-ink/30 underline-offset-4 hover:text-oxide";

export default function DakarParcoursMemoirePage() {
  return (
    <main id="top" lang="fr" className="mx-auto w-full max-w-3xl px-5 pt-28 pb-28 md:px-8 md:pt-36 lg:pb-16">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": absoluteUrl(guide.path),
        url: absoluteUrl(guide.path),
        name: guide.title,
        description: guide.description,
        inLanguage: "fr",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@type": "City", name: "Dakar" },
      }} />
      <nav aria-label="Fil d’Ariane" className="text-sm leading-6 text-muted">
        <Link href="/west-africa" className={linkClass}>Afrique de l’Ouest</Link>
        {" / "}
        <Link href={guide.cityPath} className={linkClass}>Dakar</Link>
      </nav>
      <GuideLanguageLinks pair={pair} current="fr" />
      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-lagoon">Dakar · guide à l’année</p>
      <h1 className="mt-3 font-display text-5xl leading-none tracking-tight md:text-6xl">{guide.title}</h1>
      <p className="mt-5 text-base leading-7 text-muted">{guide.description}</p>
      <p className="mt-4 text-sm leading-7 text-muted">
        Si vous revenez au Sénégal pour voir vos proches, ou si vous découvrez Dakar avec eux, gardez ces deux visites pour une même journée. Le musée donne un cadre historique ; la Place du Souvenir permet de prolonger la réflexion sur les liens entre le continent et les diasporas.
      </p>
      <ol className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
        {guide.stops.map((stop) => (
          <li key={stop.name} className="py-6">
            <h2 className="font-display text-2xl tracking-tight">{stop.name}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{stop.advice}</p>
            <a className={`mt-2 inline-block text-sm ${linkClass}`} href={stop.source}>{stop.sourceLabel}</a>
          </li>
        ))}
      </ol>
      <h2 className="mt-8 font-display text-2xl tracking-tight">Avant de partir</h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        Vérifiez les horaires, les tarifs et les conditions d’accès auprès de chaque lieu. Ne réservez pas les deux visites à la suite sans garder de marge pour le déplacement. Si vous ne disposez que d’une demi-journée, privilégiez le musée pour les collections ou la Place du Souvenir si une rencontre vous intéresse.
      </p>
      <p className="mt-3 text-sm leading-7 text-muted">
        Sources publiques sénégalaises consultées le <time dateTime={guide.checked}>12 décembre 2026</time>.
      </p>
    </main>
  );
}
