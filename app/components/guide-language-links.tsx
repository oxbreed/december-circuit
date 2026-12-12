import Link from "next/link";
import { guidePath, type GuideLang, type bilingualGuides } from "../bilingual-travel-guides";

type Pair = (typeof bilingualGuides)[number];

export function GuideLanguageLinks({ pair, current }: { pair: Pair; current?: GuideLang }) {
  return (
    <nav aria-label={current === "fr" ? "Langue du guide" : "Guide language"} className="my-5 flex flex-wrap gap-2">
      {(["en", "fr"] as const).map((lang) => {
        const name = lang === "en" ? "English" : "Français";
        const style = "inline-flex min-h-11 items-center rounded-full border border-ink/25 px-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-2";
        return lang === current
          ? <span key={lang} lang={lang} aria-current="page" className={`${style} bg-ink text-cream`}>{name}</span>
          : <Link key={lang} lang={lang} hrefLang={lang} href={guidePath(pair, lang)} className={style}>{name}</Link>;
      })}
    </nav>
  );
}
