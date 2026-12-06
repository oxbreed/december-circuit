import { homeHeroSlides } from "../../../home-hero-slides";

import { cacheLife } from "next/cache";
import { liveEvents } from "../../../live-directory";

async function activeSlides() {
  "use cache";
  cacheLife({ stale: 0, revalidate: 60, expire: 300 });
  return homeHeroSlides(await liveEvents()).slice(1);
}

export async function GET() {
  return Response.json(await activeSlides(), {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
  });
}
