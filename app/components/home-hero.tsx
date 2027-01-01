import Link from "next/link";
import { HeroSearch } from "./hero-search";
import { HomeHeroVisual } from "./home-hero-visual";

const actionClass =
  "inline-flex min-h-11 items-center justify-center px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

export function HomeHero() {
  return (
    <section className="relative border-b border-ink/10 pt-[4.5rem] md:pt-[4.75rem]" aria-labelledby="home-hero-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-5 px-5 pb-6 pt-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8 md:px-8 md:py-11 lg:gap-12 lg:py-14">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-oxide">
            Independent Lagos and West Africa guide
          </p>
          <h1 id="home-hero-heading" className="mt-3 max-w-2xl font-display text-[clamp(2rem,9.2vw,2.5rem)] md:mt-4 leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-[3.75rem]">
            Find the room, the table, <span className="italic text-oxide">and the night</span>
          </h1>
          <p className="mt-3 max-w-md text-base leading-6 md:mt-5 md:leading-7 text-muted">
            Find a place to stay, a good meal or your next night out. Explore Lagos, Accra, Abuja, Abidjan and West Africa, during Detty December and beyond.
          </p>
          <HeroSearch />
          <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-4 md:gap-3">
            <Link href="/lagos" className={`${actionClass} border border-ink/25 bg-chart text-ink hover:text-oxide`}>
              Explore Lagos
            </Link>
            <Link href="/places" className={`${actionClass} text-ink underline decoration-ink/30 underline-offset-4 hover:text-oxide`}>
              Browse places <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
          <nav aria-label="Popular destinations" className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ink/15 pt-2 md:mt-5 md:gap-x-4 md:pt-3 text-sm">
            <span className="text-muted">Popular:</span>
            <Link href="/lagos" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Lagos</Link>
            <Link href="/accra" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Accra</Link>
            <Link href="/abuja" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Abuja</Link>
            <Link href="/cities/abidjan" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Abidjan</Link>
          </nav>
        </div>
        <HomeHeroVisual />
      </div>
    </section>
  );
}
