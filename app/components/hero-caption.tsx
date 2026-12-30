import Link from "next/link";
import type { HeroStagePoster } from "../home-hero-slides";
import { PhotoInformation } from "./photo-information";

/**
 * Date, place, title and credit for one slide. Sits beside (or under) the poster on the
 * paper backdrop, never over the artwork. Ink, lagoon and muted so the type stays above
 * WCAG AA (4.5:1) on paper and chart.
 */
export function HeroCaption({ poster }: { poster: HeroStagePoster }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-center lg:flex-none lg:pt-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon">
        {poster.date} · {poster.place}
      </p>
      <p className="mt-1.5 font-display text-lg leading-tight tracking-tight text-ink lg:text-xl">
        <Link href={poster.href} prefetch={false} className="hover:text-oxide">
          {poster.title}
        </Link>
      </p>
      <PhotoInformation inline label={poster.title} credit={poster.credit ?? "Event poster"} creditUrl={poster.creditUrl} />
    </div>
  );
}
