import Image from "next/image";
import { LandmarkPhotoInformation } from "./landmark-photo-information";
import Link from "next/link";
import type { ReactNode } from "react";
import type { AfricaSeoGuide } from "../africa-seo-guides";
import { africaGuideLanguages } from "../africa-seo-guides";
import { liveEvents } from "../live-directory";
import { JsonLd } from "./json-ld";
import { EventLoadMoreCards } from "./event-load-more";
import { SeasonGuideShell } from "./season-guide-chrome";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLdFor,
} from "../jsonld";
import { pageMetadata } from "../site";

const linkClass =
  "underline decoration-ink/30 underline-offset-4 hover:text-oxide";

export function africaGuideMetadata(guide: AfricaSeoGuide) {
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: guide.path,
    type: "article",
    locale: guide.locale,
    languages: africaGuideLanguages(guide),
    image: {
      url: guide.image.src,
      alt: guide.image.alt,
      width: guide.image.width,
      height: guide.image.height,
    },
  });
}

function isInternalHref(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const label = match[1];
    const href = match[2];
    if (isInternalHref(href)) {
      nodes.push(
        <Link key={`l-${index}`} href={href} className={linkClass}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a
          key={`l-${index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {label}
        </a>,
      );
    }
    index += 1;
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export async function AfricaGuidePage({ guide }: { guide: AfricaSeoGuide }) {
  const fr = guide.lang === "fr";
  const events =
    guide.liveEvents === "abidjan"
      ? (await liveEvents()).filter((event) => event.region === "Abidjan")
      : [];

  return (
    <div lang={guide.lang}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: fr ? "Accueil" : "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.heading, path: guide.path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          path: guide.path,
          headline: guide.title,
          description: guide.description,
          image: guide.image.src,
          datePublished: guide.published,
          inLanguage: guide.lang,
        })}
      />
      <JsonLd data={faqPageJsonLdFor(guide.path, guide.faqs)} />
      <SeasonGuideShell
        breadcrumbs={[
          { name: fr ? "Accueil" : "Home", href: "/" },
          { name: "Guides", href: "/guides" },
          { name: guide.heading },
        ]}
        kicker={guide.kicker}
        title={guide.heading}
        lede={guide.lede}
        currentPath={guide.path}
      >
        {guide.pairPath ? (
          <p className="mt-4 text-sm">
            <Link href={guide.pairPath} className={linkClass} hrefLang={fr ? "en" : "fr"}>
              {fr ? "Read this guide in English" : "Lire ce guide en français"}
            </Link>
          </p>
        ) : null}
        <figure className="relative mt-10 max-w-3xl">
          <Image
            src={guide.image.src}
            alt={guide.image.alt}
            width={guide.image.width}
            height={guide.image.height}
            className="h-auto w-full object-cover"
            priority
          />
          <LandmarkPhotoInformation src={guide.image.src} label={guide.image.alt} caption={guide.image.caption} />
        </figure>
        {guide.liveEvents === "abidjan" ? (
          <section className="mt-12">
            <h2 className="font-display text-3xl tracking-tight">
              {fr ? "Concerts à Abidjan déjà inscrits" : "Abidjan concerts already on file"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              {fr
                ? "Uniquement les dates confirmées encore à venir. Ouvrez chaque fiche pour la source et le lien billetterie."
                : "Only confirmed upcoming dates. Open each card for the source and ticket link on file."}
            </p>
            {events.length === 0 ? (
              <p className="mt-6 text-sm leading-7 text-muted">
                {fr
                  ? "Aucun concert à Abidjan n’est confirmé pour les dates à venir."
                  : "No upcoming Abidjan concerts are confirmed on file."}
              </p>
            ) : (
              <div className="mt-6">
                <EventLoadMoreCards events={events} as="h3" gridClassName="grid gap-5 md:grid-cols-2" />
              </div>
            )}
          </section>
        ) : null}
        <article className="mt-2 max-w-3xl">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mt-14 border-t border-ink/10 pt-10 font-display text-3xl tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-base leading-7">
                  {renderInline(paragraph)}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{renderInline(bullet)}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <h2 id="faq" className="mt-14 border-t border-ink/10 pt-10 font-display text-3xl tracking-tight">
            FAQ
          </h2>
          {guide.faqs.map((item) => (
            <section key={item.question}>
              <h3 className="mt-8 font-display text-2xl tracking-tight">{item.question}</h3>
              <p className="mt-3 text-base leading-7">{renderInline(item.answer)}</p>
            </section>
          ))}
        </article>
      </SeasonGuideShell>
    </div>
  );
}
