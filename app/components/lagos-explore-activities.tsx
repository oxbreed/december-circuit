import Link from "next/link";
import { connection } from "next/server";
import { livePlacesOnFile } from "../live-directory";
import { lagosLink } from "./lagos-guide-chrome";

const groups = [
  {
    title: "A day by the sea",
    intro: "Plan a day pass or overnight stay separately. Ask what is included, how you get there and what happens if weather changes your plans.",
    slugs: ["jara-beach-resort-lagos", "ziba-beach-resort-lagos", "atican-beach-resort-lagos"],
    guide: "/lagos/beach-resorts-weekend-getaways",
    guideLabel: "Compare beaches and resorts",
  },
  {
    title: "Family outings and active afternoons",
    intro: "Choose the activity before paying: check booking slots, age or height restrictions, equipment and the operator’s safety instructions.",
    slugs: ["giwa-gardens-water-park-lagos", "the-padel-club-lagos", "laygos-watercrafts-lagos"],
    guide: "/places?city=Lagos&category=Recreation%20centres",
    guideLabel: "Explore recreation centres",
  },
  {
    title: "Dessert, coffee and quieter dates",
    intro: "Give yourself time for a relaxed stop on the Mainland. Both of these branches are on Isaac John Street in Ikeja GRA.",
    slugs: ["hans-rene-ikeja-gra-lagos", "the-flowershop-cafe-ikeja-lagos"],
    guide: "/lagos/birthday-date-night-hangouts",
    guideLabel: "Plan a date or group outing",
  },
] as const;

export async function LagosExploreActivities() {
  await connection();
  const catalog = await livePlacesOnFile();
  const bySlug = new Map(catalog.filter(p => p.city === "Lagos").map(p => [p.slug, p]));
  if (!groups.some(group => group.slugs.some(slug => bySlug.has(slug)))) return null;
  return <section className="mt-14 border-t border-ink/10 pt-10" aria-labelledby="lagos-explore">
    <h2 id="lagos-explore" className="font-display text-3xl tracking-tight">Explore Lagos by experience</h2>
    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">Start with the sort of day you want, then choose a neighbourhood. These suggestions use listed venues and their own information rather than paid rankings; confirm details with the operator.</p>
    <div className="mt-6 grid gap-5 md:grid-cols-3">
      {groups.map(group => {
        const places = group.slugs.flatMap(slug => { const place = bySlug.get(slug); return place ? [place] : []; });
        if (!places.length) return null;
        return <article key={group.title} className="border border-ink/15 bg-chart p-5">
          <h3 className="font-display text-2xl tracking-tight">{group.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{group.intro}</p>
          <ul className="mt-4 space-y-4">{places.map(place => <li key={place.slug}>
            <Link href={`/place/${place.slug}`} className={lagosLink}>{place.name}</Link>
            {place.area && <p className="mt-1 text-xs text-muted">{place.area}</p>}
            {place.detail && <p className="mt-1 text-sm leading-6">{place.detail}</p>}
          </li>)}</ul>
          <Link href={group.guide} className={`mt-5 inline-block text-sm ${lagosLink}`}>{group.guideLabel} →</Link>
        </article>;
      })}
    </div>
  </section>;
}
