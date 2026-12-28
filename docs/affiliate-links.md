# Affiliate links, paid placements, and click logging

## Partner links (`/go/<partner>`)

| Slug | Partner | IDs needed to earn | Where it appears |
| --- | --- | --- | --- |
| `tripcom-hotels` | Trip.com hotels | Defaults in `affiliate-config.ts` (Allianceid `11268503`, SID `335386234`, site "Oxbreed Management Ltd"). `TRIPCOM_ALLIANCE_ID` and `TRIPCOM_SID` override if set. | Stays modules |
| `agoda` | Agoda | `AGODA_CID` | Stays modules, only when `AGODA_CID` is set. Hidden on Accra, Abuja, Lagos and other stay hubs until then. |
| `booking` | Booking.com MEA via CJ | Defaults in `affiliate-config.ts` (CJ website PID `101934385`, text-link ID `15734197`). `BOOKING_CJ_PID` and `BOOKING_CJ_LINK_ID` override if set; set either to empty to blank the default. When a hotel name is passed, `/go/booking` wraps a first-party `searchresults.html?ss=<Hotel Name>, <City>, <Country>` search in the CJ click `101934385-15734197`. Lagos city and neighbourhood CTAs without a hotel name still use the verified MEA deep links (Lagos city, Victoria Island, Lekki, Ikoyi, or Lagos beach resorts) and append `sid=<from, max 64>`. Other cities without a hotel name still wrap a first-party city search. If CJ IDs are blanked, `BOOKING_AID` is the direct-aid fallback on booking.com. | Stays modules |
| `expedia` | Expedia Group hotels | Verified Travel Creator Hub URLs in `affiliate-config.ts` (`camref` `1110lTANM`). `/go/expedia` redirects to the matching verified URL verbatim: Lagos city, Victoria Island, Lekki, Ikoyi, Accra, or Abuja. Mainland and other Lagos CTAs use the Lagos city link. Other cities keep a plain Expedia hotel search with `earning = false`. | Stays modules, Lagos neighbourhood hubs, Accra and Abuja hubs |
| `tripcom-flights` | Trip.com flights | Same Trip.com defaults / env overrides as hotels | `/flights#book` |
| `expedia-flights` | Expedia Group flights to Lagos | Verified Travel Creator Hub flights-to-Lagos (LOS) URL in `affiliate-config.ts`. `/go/expedia-flights` redirects to that URL verbatim. | `/flights#book`, Lagos hub, budget calculator, Plan your trip |
| `viator` | Viator | Defaults in `affiliate-config.ts` (`pid` `P00333160`, `mcid` `66722`). `VIATOR_PID` and `VIATOR_MCID` override if set. Redirects append `pid`, `mcid`, and `medium=link` on the Viator search URL, which is Viator's documented deep-link format. | `/guide#on`, event pages, Lagos stay guide |
| `saily` | Saily eSIM | Verified affiliate URL in `affiliate-config.ts` (`offer_id` `101`, `aff_id` `18924`). `/go/saily` redirects to that URL verbatim. | Plan your trip, `/guide#arrive`, `/flights`, `/lagos`, `/accra`, `/abuja`, budget calculator, `/visa` |
| `wise` | Wise | Verified affiliate URL in `affiliate-config.ts` (`camref` `1110l3wJZG`). `/go/wise` redirects to that URL verbatim. | Plan your trip, `/guide#arrive`, `/flights`, `/lagos`, `/accra`, `/abuja`, budget calculator, `/visa` |

- Code: `app/affiliate-partners.ts` (slugs, `goHref`), `app/affiliate-config.ts` (server-only destinations + IDs), `app/go/[partner]/route.ts`, `app/components/partner-modules.tsx`.
- Trip.com, Viator, Booking.com CJ, Expedia Group, Saily, and Wise links earn with the in-code defaults even when the env vars are unset. The Trip.com deep-link creator also offers an optional `trip_sub3` param; `/go/` does not add it. Viator links use `pid`, `mcid`, and `medium=link` on `https://www.viator.com/searchResults/all` (optional `campaign` is not added). Booking.com uses a CJ deep link; Lagos CTAs use the verified MEA destinations in `affiliate-config.ts`, and other cities use a first-party-built `www.booking.com/searchresults.html` address (plus `ss` when a search was passed). Expedia uses the verified Creator Hub URLs verbatim and does not append extra query params. Saily and Wise use their verified affiliate URLs verbatim and do not append extra query params. The `url` param is never a visitor-supplied URL.
- No ID and no default → the redirect opens the partner's normal public search, that partner's link stays unsponsored, and the click row has `earning = false`.
- ID present (from env, or a Trip.com, Viator, Booking.com CJ, Expedia Group, Saily, or Wise default) → the ID is appended server-side, that partner's link gets `rel="sponsored noopener noreferrer"`, and a module that lists an earning partner shows "We may earn a commission". Other partners in the same module stay unsponsored until their own IDs are set.
- Labels are decided at build time. Redeploy after adding or changing an ID or a default.
- If a partner gives you a different deep-link format after approval, change only the builder for that slug in `app/affiliate-config.ts`.
- Never paste an affiliate ID into a template, and never invent one. Public Trip.com, Viator, Booking.com CJ, Expedia Group, Saily, and Wise defaults belong only in `app/affiliate-config.ts`.
- Airbnb links stay plain links (its open Associates programme closed in 2021).

## Placements

- `/guide#stay` — stays module for Lagos, Accra, Calabar (above the Airbnb block).
- `/guide#on` — Viator tours for Lagos, Accra, Calabar.
- `/places` — stays module in the hub.
- `/place/<slug>` — for Hotels and Short-stay: partner searches for that stay's name.
- `/guide#arrive` — bilingual Saily eSIM and Wise showcase after the airport searches, using the official partner banners and Saily device images.
- `/flights#book` — Trip.com and Expedia flights next to the Google Flights board, then Saily and Wise, then a stays module.
- Plan your trip on `/` — Expedia flights plus Saily and Wise pills, then the travel essentials cards.
- Travel Partners strip on `/` — Expedia, Booking.com, Wise, and Saily cards after Plan your trip, with the official Saily wordmark and an English | Français switcher.
- `/visa` — Saily and Wise after the visa notes.
- `/events/<slug>` — for Lagos, Accra, Calabar events: hotels and tours in that city.
- `/guides/where-to-stay-lagos-december` — new guide page.
- `/lagos`, `/lagos/beach-resorts-weekend-getaways`, `/lagos/weekend-budget-calculator` — year-round Lagos stays and tour modules. `/lagos` and the budget calculator also show Saily and Wise.
- `/lagos/victoria-island`, `/lagos/lekki`, `/lagos/ikoyi`, `/lagos/mainland` — neighbourhood stay CTAs on Booking.com and Expedia.
- `/accra`, `/abuja` — city stay modules, including the verified Expedia hotel links, plus Saily and Wise.

## Paid placements

- Add an entry to `app/sponsors.ts` only after an agreement and payment. `eventSlug` badges that event "Featured · Paid placement" on cards and its page; the first entry shows in the featured slot on `/events`.
- Remove the entry when the paid period ends (no automatic expiry).
- `/get-featured` explains the offer with no prices. Pay buttons appear only when `PAYSTACK_PAYMENT_URL` / `FLUTTERWAVE_PAYMENT_URL` are set (https on paystack.com / paystack.shop / flutterwave.com only).

## Click log

- Table `public.outbound_clicks` (migration `supabase/migrations/20261119120000_outbound_clicks.sql`). Service role only. Needs `SUPABASE_SERVICE_ROLE_KEY`. `SITE_PAGEVIEWS_ENABLED=false` turns it off.
- Columns: kind (`partner` / `ticket` / `sponsor`), partner, target, destination_host, placement, from_path, referrer_host, country, earning, ts. No IP.
- Clicks per partner and placement, last 30 days:

```sql
select partner, placement, count(*) as clicks
from public.outbound_clicks
where ts > now() - interval '30 days'
group by 1, 2
order by clicks desc;
```

## Analytics events (Vercel Web Analytics custom events, and GA if enabled)

`stay_click`, `outbound_go`, `ticket_click`, `sponsor_click`, `featured_enquiry`.
