import Link from "next/link";
import { disclaimer } from "../brand";
import { Breadcrumbs } from "../components/breadcrumbs";
import { JsonLd } from "../components/json-ld";
import {
  GuidesSeasonLoadMore,
  VisaNationalityLoadMore,
} from "../components/guides-hub-load-more";
import { SeasonGuideNav } from "../components/season-guide-chrome";
import { breadcrumbJsonLd } from "../jsonld";
import {
  guidesHubPath,
  seasonGuideIndex,
  SEASON_YEAR,
  visaCheck,
} from "../season-guides";
import { pageMetadata } from "../site";

export const metadata = pageMetadata({
  title: `West Africa travel guides and Detty December ${SEASON_YEAR}`,
  description: `Plan West Africa travel year-round and browse Detty December ${SEASON_YEAR} season guides on dirtydecember.info: Flytime Fest lineup tracker, Carnival Calabar programme, Lagos December, Accra and Ghana from the GTA programme, and US / UK / Canada visa pages with check dates. Sourced records only.`,
  path: guidesHubPath,
});

export default function GuidesHubPage() {
  const visas = visaCheck();

  return (
    <main
      id="top"
      className="mx-auto w-full max-w-6xl px-5 pb-28 pt-28 md:px-8 md:pt-36 lg:pb-16"
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: guidesHubPath },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Guides" },
        ]}
      />
      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-lagoon">
        December {SEASON_YEAR}
      </p>
      <h1 className="mt-3 font-display text-5xl leading-none tracking-tight md:text-7xl">
        Travel <span className="italic text-oxide">guides</span>
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
        Permanent year URLs for diaspora planning — Flytime lineup, Carnival Calabar,
        Lagos, Accra and Ghana, plus visa pages with check dates. Every fact comes from a
        record or official page already on file. {disclaimer}
      </p>
      <SeasonGuideNav currentPath={guidesHubPath} />

      <section aria-labelledby="lagos-year-round" className="mt-12 border-y border-ink/15 py-6">
        <h2 id="lagos-year-round" className="font-display text-3xl tracking-tight">Lagos year-round</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Affordable restaurants and jollof, beach resorts, birthday hangouts, and a weekend budget calculator.
        </p>
        <Link href="/lagos" className="mt-3 inline-block text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Open the Lagos year-round hub
        </Link>
      </section>

      <section aria-labelledby="africa-december-fr" className="mt-12 border-y border-ink/15 py-6">
        <h2 id="africa-december-fr" className="font-display text-3xl tracking-tight">
          Africa December, eSIM and travel money
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Abidjan December guides in English and French, pan-African December planning, and labelled
          Saily eSIM and Wise travel-money notes. Wise: hold USD, GBP and EUR, send money to NGN,
          and spend abroad where Wise cards are available.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link href="/guides/abidjan-december-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Abidjan December 2026
          </Link>
          <Link href="/guides/abidjan-decembre-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide" hrefLang="fr">
            Abidjan décembre 2026
          </Link>
          <Link href="/guides/africa-december-travel-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Africa December travel
          </Link>
          <Link href="/guides/voyage-afrique-decembre-2026" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide" hrefLang="fr">
            Voyage Afrique décembre
          </Link>
          <Link href="/guides/best-esim-nigeria-ghana-africa-december" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Best eSIM for Africa December
          </Link>
          <Link href="/guides/spend-gbp-usd-eur-lagos-accra" className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Spend GBP, USD or EUR
          </Link>
        </p>
      </section>

      <section aria-labelledby="west-africa-year-round" className="mt-12 border-y border-ink/15 py-6">
        <h2 id="west-africa-year-round" className="font-display text-3xl tracking-tight">West Africa Year-Round</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Explore covered countries, city itineraries and places to visit outside the December season.
        </p>
        <Link href="/west-africa" className="mt-3 inline-block text-sm underline decoration-ink/30 underline-offset-4 hover:text-oxide">
          Browse West Africa Year-Round
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl tracking-tight">{SEASON_YEAR} guides</h2>
        <GuidesSeasonLoadMore guides={seasonGuideIndex} />
      </section>

      <section className="mt-14 border-t border-ink/10 pt-10">
        <h2 className="font-display text-3xl tracking-tight">Visa by passport</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Extends the visa guide (DD-13). Requirements repeat official Nigeria and Ghana
          immigration pages only. Check date: {visas.checkedAtLabel}.
        </p>
        <p className="mt-5 text-sm">
          <Link
            href="/visa"
            className="underline decoration-ink/30 underline-offset-4 hover:text-oxide"
          >
            Visa and entry hub
          </Link>
        </p>
        <VisaNationalityLoadMore pages={visas.nationalityPages} />
      </section>

      <section className="mt-14 border-t border-ink/10 pt-10">
        <h2 className="font-display text-3xl tracking-tight">Year-roll</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          These {SEASON_YEAR} URLs stay live. When {SEASON_YEAR + 1} opens, add matching{" "}
          <code className="text-ink">…-{SEASON_YEAR + 1}</code> paths so authority compounds —
          do not replace or redirect away the {SEASON_YEAR} pages. Full playbook: season guide
          docs in the project store.
        </p>
      </section>
    </main>
  );
}
