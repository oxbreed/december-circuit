import Link from "next/link";
import { destinationDirectoryLinks } from "../destination-directory-links";
import type { Place } from "../places";

export function DestinationDirectoryLinks({ places, country, city }: {
  places: readonly Place[];
  country: string;
  city?: string;
}) {
  const links = destinationDirectoryLinks(places, { country, city });
  if (!links.length) return null;
  return (
    <section aria-labelledby="plan-by-category" className="mt-9 border-y border-ink/15 py-5">
      <h2 id="plan-by-category" className="font-display text-2xl tracking-tight">Plan your visit</h2>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} className="underline decoration-ink/30 underline-offset-4 hover:text-oxide">{label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
