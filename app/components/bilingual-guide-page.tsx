import Link from "next/link";
import { guideBySlug, guideLanguageLinks, guidePath } from "../bilingual-travel-guides";
import { GuideLanguageLinks } from "./guide-language-links";
import { JsonLd } from "./json-ld";
import { absoluteUrl, pageMetadata } from "../site";

export function bilingualPageMetadata(slug: string) {
  const guide = guideBySlug(slug);
  if (!guide) throw new Error("Missing configured bilingual guide: " + slug);
  const { pair, lang } = guide;
  const copy = pair.copy[lang];
  const base = pageMetadata({ title: copy.title, description: copy.description, path: guidePath(pair, lang), type: "article" });
  return { ...base, alternates: { ...base.alternates, languages: guideLanguageLinks(pair) },
    openGraph: { ...base.openGraph, locale: lang === "fr" ? pair.locale : "en_GB" } };
}

export function LocalizedGuide({ slug }: { slug: string }) {
  const guide = guideBySlug(slug);
  if (!guide) throw new Error("Missing configured bilingual guide: " + slug);
  const { pair, lang } = guide;
  const copy = pair.copy[lang];
  const fr = lang === "fr";
  const style = "underline decoration-ink/30 underline-offset-4 hover:text-oxide";
  return (
    <main id="top" lang={lang} className="mx-auto w-full max-w-3xl px-5 pt-28 pb-28 md:px-8 md:pt-36 lg:pb-16">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", url: absoluteUrl(guidePath(pair, lang)),
        name: copy.title, description: copy.description, inLanguage: lang, about: { "@type": "City", name: pair.city } }} />
      <Link href="/west-africa" className={style}>{fr ? "Afrique de l’Ouest" : "West Africa Year-Round"}</Link>
      <GuideLanguageLinks pair={pair} current={lang} />
      <h1 className="mt-3 font-display text-5xl leading-none tracking-tight md:text-6xl">{copy.title}</h1>
      <p className="mt-5 text-base leading-7 text-muted">{copy.description}</p>
      {pair.advisory ? <aside aria-label={fr ? "Conseils aux voyageurs" : "Travel advice"} className="my-5 border border-ink/25 p-4 text-sm">
        <p>{pair.advisory[lang]}</p>
        <a className={style} href={pair.advisory.url}>{fr ? "Conseils officiels du Royaume-Uni" : "Official UK travel advice"}</a>
      </aside> : null}
      <ol className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
        {copy.stops.map((stop, i) => <li key={stop.title} className="py-6">
          <h2 className="font-display text-2xl tracking-tight">{stop.title}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{stop.text}</p>
          <a className={`mt-2 inline-block text-sm ${style}`} href={pair.sources[i].url}>{pair.sources[i].label}</a>
        </li>)}
      </ol>
      <h2 className="mt-8 font-display text-2xl tracking-tight">{pair.advisory?.withholdTripLinks ? (fr ? "Découvrir le patrimoine" : "Explore the heritage") : (fr ? "Préparer votre visite" : "Plan your visit")}</h2>
      <p className="mt-3 text-sm leading-7 text-muted">{copy.plan}</p>
      {pair.citySlug && !pair.advisory?.withholdTripLinks ? <Link href={`/cities/${pair.citySlug}`} className={`mt-4 inline-block text-sm ${style}`}>
        {fr ? `Explorer les lieux répertoriés à ${pair.city} (en anglais)` : `Browse listings for ${pair.city}`}
      </Link> : null}
    </main>
  );
}
