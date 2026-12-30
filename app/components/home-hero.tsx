import Image from "next/image";
import Link from "next/link";
import { HeroSearch } from "./hero-search";

const actionClass =
  "inline-flex min-h-11 items-center justify-center px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

export function HomeHero() {
  return (
    <section className="relative border-b border-ink/10 pt-[4.5rem] md:pt-[4.75rem]" aria-labelledby="home-hero-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-8 pt-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8 md:px-8 md:py-11 lg:gap-12 lg:py-14">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-oxide">
            Independent Lagos and West Africa guide
          </p>
          <h1 id="home-hero-heading" className="mt-4 max-w-2xl font-display text-[2.5rem] leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-[3.75rem]">
            Find the room, the table, <span className="italic text-oxide">and the night</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">
            Find a place to stay, a good meal or your next night out. Explore Lagos, Accra, Abuja and more of West Africa, in December and beyond.
          </p>
          <HeroSearch />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link href="/lagos" className={`${actionClass} border border-ink/25 bg-chart text-ink hover:text-oxide`}>
              Explore Lagos
            </Link>
            <Link href="/places" className={`${actionClass} text-ink underline decoration-ink/30 underline-offset-4 hover:text-oxide`}>
              Browse places <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
          <nav aria-label="Popular destinations" className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink/15 pt-3 text-sm">
            <span className="text-muted">Popular:</span>
            <Link href="/lagos" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Lagos</Link>
            <Link href="/accra" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Accra</Link>
            <Link href="/abuja" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Abuja</Link>
            <Link href="/cities/abidjan" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">Abidjan</Link>
          </nav>
        </div>
        <figure className="min-w-0">
          <div className="relative aspect-[5/3] overflow-hidden bg-ink md:aspect-[4/5] lg:aspect-[5/6]">
            <Image src="/landmarks/victoria-island-night.jpg" alt="Victoria Island, Lagos, lit up at night" fill priority sizes="(max-width: 767px) 100vw, 45vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-1 text-xs leading-5 text-muted">
            <span>Victoria Island, Lagos</span>
            <span><a href="https://commons.wikimedia.org/wiki/File:Night_Scene_Monument_In_Victoria_Island,_Lagos_(1).jpg" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Diadem Imagery</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">CC BY-SA 4.0</a> · cropped for display</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
