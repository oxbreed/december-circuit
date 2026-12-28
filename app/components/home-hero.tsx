import Image from "next/image";
import Link from "next/link";
import { HeroSearch } from "./hero-search";

const actionClass =
  "inline-flex min-h-11 items-center justify-center px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

/**
 * Full-width editorial homepage hero. Uses Lagos photography already on this
 * site. Search sits in the hero so visitors can find places, stays, events and guides.
 */
export function HomeHero() {
  return (
    <section
      className="relative isolate min-h-[34rem] overflow-hidden pt-[4.5rem] lg:min-h-[40rem] lg:pt-[8.25rem]"
      aria-labelledby="home-hero-heading"
    >
      <Image
        src="/landmarks/victoria-island-night.jpg"
        alt="Night scene of a monument in Victoria Island, Lagos"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-paper/90 via-paper/80 to-paper/70 md:bg-gradient-to-r md:from-paper md:via-paper/80 md:to-paper/25" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-end px-5 pb-14 pt-16 md:px-8 md:pb-20 md:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-oxide">
          Independent Lagos and West Africa guide
        </p>
        <h1
          id="home-hero-heading"
          className="mt-3 max-w-3xl text-balance font-display text-[2.5rem] leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          Find the room, the table, <span className="italic text-oxide">and the night</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          Search sourced hotels, restaurants, beaches, neighbourhoods, events and guides for
          Lagos, Accra, Abuja and the wider circuit.
        </p>
        <HeroSearch />
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/lagos" className={`${actionClass} bg-oxide text-chart`}>
            Lagos hubs
          </Link>
          <Link href="/places" className={`${actionClass} border border-ink/25 bg-chart text-ink hover:text-oxide`}>
            Browse places
          </Link>
        </div>
        <nav aria-label="Discovery shortcuts" className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink">
          <Link href="/places?category=Hotels" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Stays
          </Link>
          <Link href="/places?category=Restaurants" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Restaurants
          </Link>
          <Link href="/places?category=Beach%20resorts" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Beach resorts
          </Link>
          <Link href="/events" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Nightlife & events
          </Link>
          <Link href="/guides" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Guides
          </Link>
        </nav>
        <nav aria-label="City and neighbourhood hubs" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink">
          <Link href="/lagos" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Lagos
          </Link>
          <Link href="/lagos/victoria-island" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Victoria Island
          </Link>
          <Link href="/lagos/ikoyi" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Ikoyi
          </Link>
          <Link href="/lagos/lekki" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Lekki
          </Link>
          <Link href="/lagos/mainland" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Mainland
          </Link>
          <Link href="/accra" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Accra
          </Link>
          <Link href="/abuja" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Abuja
          </Link>
          <Link href="/cities/abidjan" className="inline-flex min-h-10 items-center underline decoration-ink/30 underline-offset-4 hover:text-oxide">
            Abidjan
          </Link>
        </nav>
      </div>
    </section>
  );
}
