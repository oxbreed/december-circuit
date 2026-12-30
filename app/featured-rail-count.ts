/** One desktop row. Phones swipe the same first set. */
export const FEATURED_RAIL_PAGE = 4;

export type RailCard = {
  id: string;
  artist: string;
  title: string;
  date: string;
  region: string;
  href: string;
  tripId: string;
  poster?: {
    src: string;
    alt: string;
    name: string;
    city: string;
    credit?: string;
    creditUrl?: string;
  };
};

export function initialRailCount(topCount: number, total: number, page = FEATURED_RAIL_PAGE) {
  if (topCount > 0) return Math.min(page, topCount);
  return Math.min(page, total);
}

/** Next visible count. Finishes the top ten before any extras are added. */
export function nextRailCount(shown: number, topCount: number, total: number, page = FEATURED_RAIL_PAGE) {
  if (shown >= total) return initialRailCount(topCount, total, page);
  if (shown < topCount) return Math.min(topCount, shown + page);
  return Math.min(total, shown + page);
}

/** Owner-selected editorial highlight. Leave all other cards in date order.
 * Only moves an event already present in the unexpired primary rail.
 */
export function prioritizeFeaturedCards(top: readonly RailCard[], more: readonly RailCard[]): RailCard[] {
  const priorityIds = ["daybreeze-all-white", "itoro-musical", "ijgb-masquerade", "supercar-spectacle-ii"];
  const highlights = priorityIds.flatMap(id => top.filter(card => card.id === id));
  return [...highlights, ...top.filter(card => !priorityIds.includes(card.id)), ...more];
}
