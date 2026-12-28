import "server-only";
import { partners, type GoQuery, type PartnerSlug } from "./affiliate-partners";

/**
 * Server-only partner destinations. Affiliate IDs come from env vars, with
 * in-code defaults for Trip.com, Viator, Booking.com CJ, Expedia Group, Saily,
 * and Wise (public deep-link params). With no ID and no default, the redirect opens the
 * partner's normal public page and the click is logged as not earning — the
 * site never claims a commission it is not set up to receive.
 *
 * Env vars (all optional, names only in .env.example):
 * - TRIPCOM_ALLIANCE_ID + TRIPCOM_SID — override the Trip.com defaults below
 * - AGODA_CID — Agoda Partners site id
 * - BOOKING_CJ_PID + BOOKING_CJ_LINK_ID — override the Booking.com CJ defaults
 *   below. Set either var to empty to blank the default and fall back to
 *   BOOKING_AID if that is set.
 * - BOOKING_AID — Booking.com direct affiliate id (used only when CJ IDs are
 *   not present)
 * - VIATOR_PID + VIATOR_MCID — override the Viator defaults below
 * - Expedia Group Travel Creator Hub links are the verified defaults below.
 *   `/go/expedia` and `/go/expedia-flights` redirect to those URLs verbatim.
 * - Saily eSIM and Wise use the verified affiliate URLs below.
 *   `/go/saily` and `/go/wise` redirect to those URLs verbatim.
 */

/** Public Trip.com params for the Oxbreed Management Ltd site. Env vars override. */
const TRIPCOM_ALLIANCE_DEFAULT = "11268503";
const TRIPCOM_SID_DEFAULT = "335386234";

/** Public Viator Partner Program params. Env vars override. */
const VIATOR_PID_DEFAULT = "P00333160";
const VIATOR_MCID_DEFAULT = "66722";

/**
 * Public CJ deep-link params for Booking.com MEA: website PID 101934385
 * (Dirty December, Active) and text-link 15734197. Env vars override; an
 * explicitly empty env var blanks the default.
 *
 * Lagos stay CTAs use the verified MEA deep links below. Other cities keep a
 * first-party-built Booking.com search wrapped in the same CJ click IDs.
 */
const BOOKING_CJ_PID_DEFAULT = "101934385";
const BOOKING_CJ_LINK_ID_DEFAULT = "15734197";

/** Exact verified CJ Booking.com MEA Lagos deep links (PID 101934385, link 15734197). */
const BOOKING_LAGOS_DEEP_LINKS = {
  lagos:
    "https://www.kqzyfj.com/click-101934385-15734197?url=https%3A%2F%2Fwww.booking.com%2Fcity%2Fng%2Flagos.html",
  victoriaIsland:
    "https://www.anrdoezrs.net/click-101934385-15734197?url=https%3A%2F%2Fwww.booking.com%2Fsearchresults.html%3Fss%3DVictoria%2BIsland%252C%2BLagos%252C%2BNigeria",
  lekki:
    "https://www.dpbolvw.net/click-101934385-15734197?url=https%3A%2F%2Fwww.booking.com%2Fsearchresults.html%3Fss%3DLekki%252C%2BLagos%252C%2BNigeria",
  ikoyi:
    "https://www.jdoqocy.com/click-101934385-15734197?url=https%3A%2F%2Fwww.booking.com%2Fsearchresults.html%3Fss%3DIkoyi%252C%2BLagos%252C%2BNigeria",
  beach:
    "https://www.dpbolvw.net/click-101934385-15734197?url=https%3A%2F%2Fwww.booking.com%2Fsearchresults.html%3Fss%3DLagos%2BBeach%2BResort%252C%2BNigeria",
} as const;

/**
 * Exact verified Expedia Group Travel Creator Hub affiliate URLs.
 * Do not alter camref, creativeref, or adref, and do not append extra params.
 */
const EXPEDIA_VERIFIED_LINKS = {
  lagos:
    "https://expedia.com/affiliate?siteid=1&landingPage=https%3A%2F%2Fwww.expedia.com%2FLagos-Hotels.d2115.Travel-Guide-Hotels&camref=1110lTANM&creativeref=1100l68075&adref=PZXnRdXdg1",
  victoriaIsland:
    "https://expedia.com/affiliate?siteid=1&landingPage=https%3A%2F%2Fwww.expedia.com%2FVictoria-Island-Hotels.d6354406.Travel-Guide-Hotels&camref=1110lTANM&creativeref=1100l68075&adref=PZue9RliJ5",
  lekki:
    "https://expedia.com/affiliate?siteid=1&landingPage=https%3A%2F%2Fwww.expedia.com%2FLekki-Hotels.d6354403.Travel-Guide-Hotels&camref=1110lTANM&creativeref=1100l68075&adref=PZdByxoQm_",
  ikoyi:
    "https://expedia.com/affiliate?siteid=1&landingPage=https%3A%2F%2Fwww.expedia.com%2FIkoyi-Lagos-Hotels.0-n6354407-0.Travel-Guide-Filter-Hotels&camref=1110lTANM&creativeref=1100l68075&adref=PZz2P2e2cv",
  flightsLos:
    "https://expedia.com/affiliate?siteid=1&landingPage=https%3A%2F%2Fwww.expedia.com%2FCheap-Flights-To-Lagos.d2115.Travel-Guide-Flights&camref=1110lTANM&creativeref=1100l68075&adref=PZou0XwteM",
  accra:
    "https://expedia.com/affiliate?siteid=1&landingPage=https%3A%2F%2Fwww.expedia.com%2FAccra-Hotels.d280.Travel-Guide-Hotels&camref=1110lTANM&creativeref=1100l68075&adref=PZaPDwpnbP",
  abuja:
    "https://expedia.com/affiliate?siteid=1&landingPage=https%3A%2F%2Fwww.expedia.com%2FAbuja-Hotels.d275.Travel-Guide-Hotels&camref=1110lTANM&creativeref=1100l68075&adref=PZJrJXGGel",
} as const;

/**
 * Exact verified Saily eSIM and Wise affiliate URLs.
 * Do not alter offer_id, aff_id, or camref, and do not append extra params.
 */
const SAILY_VERIFIED_LINK =
  "https://go.saily.site/aff_c?offer_id=101&aff_id=18924";
const WISE_VERIFIED_LINK = "https://wise.prf.hn/click/camref:1110l3wJZG";

function env(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

/**
 * Unset → fallback. Explicitly present but empty (or whitespace) → blanked
 * (null), so a default can be turned off in the server environment.
 */
function envOrDefault(name: string, fallback: string) {
  if (Object.prototype.hasOwnProperty.call(process.env, name)) {
    const value = process.env[name]?.trim() ?? "";
    return value ? value : null;
  }
  return fallback;
}

function clip(value: string | null | undefined, max = 80) {
  if (!value) return null;
  const trimmed = value.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  if (!trimmed) return null;
  return trimmed.length > max ? trimmed.slice(0, max) : trimmed;
}

function hotelSearchText(query: GoQuery) {
  const name = clip(query.name, 120);
  const city = clip(query.city);
  const country = clip(query.country);
  return [name, city, country].filter(Boolean).join(", ");
}

function searchText(query: GoQuery) {
  const name = clip(query.name);
  const city = clip(query.city);
  const country = clip(query.country);
  return [name, city, country].filter(Boolean).join(", ");
}

/** CJ PID / link IDs are digits only, so a bad env value cannot change the host. */
function cjNumericId(value: string | null) {
  if (!value) return null;
  return /^\d+$/.test(value) ? value : null;
}

/** CJ `sid` from /go/?from= — control chars stripped, then safe slug, max 64. */
function cjSid(value: string | null | undefined) {
  if (!value) return null;
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  if (!cleaned) return null;
  const sid = cleaned
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 64);
  return sid || null;
}

type Built = { url: URL; earning: boolean };

function tripCom(base: string, query: GoQuery, keyword: boolean): Built {
  const url = new URL(base);
  const text = searchText(query);
  if (keyword && text) url.searchParams.set("keyword", text);
  const alliance = env("TRIPCOM_ALLIANCE_ID") ?? TRIPCOM_ALLIANCE_DEFAULT;
  const sid = env("TRIPCOM_SID") ?? TRIPCOM_SID_DEFAULT;
  const earning = Boolean(alliance && sid);
  if (alliance && sid) {
    url.searchParams.set("Allianceid", alliance);
    url.searchParams.set("SID", sid);
  }
  return { url, earning };
}

function bookingSearch(query: GoQuery) {
  const url = new URL("https://www.booking.com/searchresults.html");
  const text = hotelSearchText(query);
  if (text) url.searchParams.set("ss", text);
  return url;
}

function bookingContext(query: GoQuery) {
  return [query.placement, query.category, query.name, query.area, query.city, query.country]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function lagosNeighbourhoodExpediaLink(context: string) {
  const victoriaIsland = /\bvictoria island\b|\bvictoria-island\b/.test(context);
  const lekki = /\blekki\b/.test(context);
  const ikoyi = /\bikoyi\b/.test(context);
  const neighborhoodHits = Number(victoriaIsland) + Number(lekki) + Number(ikoyi);
  if (neighborhoodHits === 1) {
    if (victoriaIsland) return EXPEDIA_VERIFIED_LINKS.victoriaIsland;
    if (lekki) return EXPEDIA_VERIFIED_LINKS.lekki;
    return EXPEDIA_VERIFIED_LINKS.ikoyi;
  }
  return EXPEDIA_VERIFIED_LINKS.lagos;
}

/** Pick a verified Expedia hotel deep link from city, area, stay name, or placement. */
function expediaStayDeepLink(query: GoQuery) {
  const city = (query.city ?? "").trim().toLowerCase();
  const context = bookingContext(query);

  if (city === "accra") return EXPEDIA_VERIFIED_LINKS.accra;
  if (city === "abuja") return EXPEDIA_VERIFIED_LINKS.abuja;
  if (city === "lagos") return lagosNeighbourhoodExpediaLink(context);
  if (city) return null;

  if (/\baccra\b/.test(context) && !/\blagos\b/.test(context)) {
    return EXPEDIA_VERIFIED_LINKS.accra;
  }
  if (/\babuja\b/.test(context) && !/\blagos\b/.test(context)) {
    return EXPEDIA_VERIFIED_LINKS.abuja;
  }
  return lagosNeighbourhoodExpediaLink(context);
}

function isLagosBookingQuery(query: GoQuery, context: string) {
  const city = (query.city ?? "").trim().toLowerCase();
  if (city && city !== "lagos") return false;
  if (city === "lagos") return true;
  return !context || /\blagos\b/.test(context);
}

/** Pick a verified Lagos MEA deep link from placement, stay name, area, or city. */
function lagosBookingDeepLink(query: GoQuery) {
  // A named hotel always uses a targeted Booking.com search, not the city page.
  if (clip(query.name, 120)) return null;
  const context = bookingContext(query);
  if (!isLagosBookingQuery(query, context)) return null;

  const placement = (query.placement ?? "").toLowerCase();
  const category = (query.category ?? "").toLowerCase();
  if (
    placement.includes("lagos-resorts") ||
    category.includes("beach resort") ||
    /\bbeach resorts?\b/.test(context)
  ) {
    return BOOKING_LAGOS_DEEP_LINKS.beach;
  }

  const victoriaIsland = /\bvictoria island\b/.test(context);
  const lekki = /\blekki\b/.test(context);
  const ikoyi = /\bikoyi\b/.test(context);
  const neighborhoodHits = Number(victoriaIsland) + Number(lekki) + Number(ikoyi);
  if (neighborhoodHits === 1) {
    if (victoriaIsland) return BOOKING_LAGOS_DEEP_LINKS.victoriaIsland;
    if (lekki) return BOOKING_LAGOS_DEEP_LINKS.lekki;
    return BOOKING_LAGOS_DEEP_LINKS.ikoyi;
  }

  return BOOKING_LAGOS_DEEP_LINKS.lagos;
}

function bookingCjClick(pid: string, linkId: string, query: GoQuery) {
  const verified = lagosBookingDeepLink(query);
  let click: URL;
  if (verified) {
    click = new URL(verified);
    if (pid !== BOOKING_CJ_PID_DEFAULT || linkId !== BOOKING_CJ_LINK_ID_DEFAULT) {
      click.pathname = `/click-${pid}-${linkId}`;
    }
  } else {
    const dest = bookingSearch(query);
    click = new URL(`https://www.dpbolvw.net/click-${pid}-${linkId}`);
    click.searchParams.set("url", dest.toString());
  }
  const sid = cjSid(query.placement);
  if (sid) click.searchParams.set("sid", sid);
  return click;
}

function bookingAidDestination(query: GoQuery) {
  const verified = lagosBookingDeepLink(query);
  if (!verified) return bookingSearch(query);
  const dest = new URL(verified).searchParams.get("url");
  return dest ? new URL(dest) : bookingSearch(query);
}

const builders: Record<PartnerSlug, (query: GoQuery) => Built> = {
  "tripcom-hotels": (query) => tripCom("https://www.trip.com/hotels/list", query, true),
  "tripcom-flights": (query) => tripCom("https://www.trip.com/flights/", query, false),
  agoda: (query) => {
    const url = new URL("https://www.agoda.com/partners/partnersearch.aspx");
    const text = searchText(query);
    if (text) url.searchParams.set("textToSearch", text);
    const cid = env("AGODA_CID");
    if (cid) url.searchParams.set("cid", cid);
    return { url, earning: Boolean(cid) };
  },
  booking: (query) => {
    const pid = cjNumericId(envOrDefault("BOOKING_CJ_PID", BOOKING_CJ_PID_DEFAULT));
    const linkId = cjNumericId(envOrDefault("BOOKING_CJ_LINK_ID", BOOKING_CJ_LINK_ID_DEFAULT));
    if (pid && linkId) {
      return { url: bookingCjClick(pid, linkId, query), earning: true };
    }
    const dest = bookingAidDestination(query);
    const aid = env("BOOKING_AID");
    if (aid) dest.searchParams.set("aid", aid);
    return { url: dest, earning: Boolean(aid) };
  },
  expedia: (query) => {
    const verified = expediaStayDeepLink(query);
    if (verified) return { url: new URL(verified), earning: true };
    const url = new URL("https://www.expedia.com/Hotel-Search");
    const text = hotelSearchText(query);
    if (text) url.searchParams.set("destination", text);
    return { url, earning: false };
  },
  "expedia-flights": () => ({
    url: new URL(EXPEDIA_VERIFIED_LINKS.flightsLos),
    earning: true,
  }),
  // No GetYourGuide partner ID yet: a plain, unsponsored city search.
  getyourguide: (query) => {
    const url = new URL("https://www.getyourguide.com/s/");
    const text = searchText({ city: query.city, country: query.country });
    if (text) url.searchParams.set("q", text);
    return { url, earning: false };
  },
  viator: (query) => {
    const url = new URL("https://www.viator.com/searchResults/all");
    const text = searchText({ city: query.city, country: query.country });
    if (text) url.searchParams.set("text", text);
    const pid = env("VIATOR_PID") ?? VIATOR_PID_DEFAULT;
    const mcid = env("VIATOR_MCID") ?? VIATOR_MCID_DEFAULT;
    const earning = Boolean(pid && mcid);
    if (pid && mcid) {
      url.searchParams.set("pid", pid);
      url.searchParams.set("mcid", mcid);
      url.searchParams.set("medium", "link");
    }
    return { url, earning };
  },
  saily: () => ({
    url: new URL(SAILY_VERIFIED_LINK),
    earning: true,
  }),
  wise: () => ({
    url: new URL(WISE_VERIFIED_LINK),
    earning: true,
  }),
};

export function partnerDestination(slug: PartnerSlug, query: GoQuery): Built {
  return builders[slug](query);
}

/** True when the partner's affiliate IDs are set (or defaulted) in this deployment. */
export function partnerEarning(slug: PartnerSlug) {
  return builders[slug]({}).earning;
}

export function partnerName(slug: PartnerSlug) {
  return partners[slug].name;
}
