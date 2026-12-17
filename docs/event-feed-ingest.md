# Regional event feed ingest

Automated Tier-1 ingest for DirtyDecember (`oxbreed/december-circuit`). Extends `app/events.ts` / `GET /api/events` — no CMS.

## Hard rules

- Never invent events, prices, fares, dates, or booking URLs.
- Fetch only the allowlist in `app/event-feeds.ts` (organiser / official / named reports already used on the directory).
- Entertainment RSS in `app/news-feeds.ts` feeds the news ticker only — it does **not** publish events.
- Incomplete or ambiguous items go to `data/event-ingest/held.json` (unpublished / for review).
- Outbound booking links only. Ticket pages confirm that a collection opens; prices are never stored.
- UGC stays pended. Google Places hotels stay optional and untouched.

## Cadence

Align with directory prefs: **recheck every 3 days**.

```bash
npm run ingest:events
```

Writes:

| File | Role |
| --- | --- |
| `data/event-ingest/published.json` | Complete rows merged into the public list |
| `data/event-ingest/held.json` | Held for review |
| `data/event-ingest/last-run.json` | Full run report |

`app/events.ts` merges **seed** + **published.json**. A failed fetch never deletes a seed row. Home, `/events`, city pages, and `GET /api/events` all read that merged list. Explore links to the same Events directory. Status: `GET /api/events/ingest`.

Merge identity is `region` + `when` + `summary` so same-day Carnival schedule nights stay separate on the public list.

## Sources wired

| Id | URL | Auto vs held |
| --- | --- | --- |
| `oriade-residency` | https://www.dmwhq.com/residency | **Auto** when Dec 17–19 + National Theatre + Oriadé are present. Davido only if the page HTML states it. |
| `detty-december-fest` | https://dettydecfest.com/ | **Auto** 18–30 December Lagos window + named nights when present. |
| `detty-december-tickets` | https://tix.dot360.co/org/livespot/detty-december | **Auto** attaches outbound `ticketsUrl` only (no fares). |
| `rhythm-unplugged-stylerave` | Style Rave Rhythm Unplugged 2026 | **Auto** when 21 Dec + Eko + Lil Baby + Kehlani are all stated. |
| `flytime-house-rb-essence` | Essence Brandy / House of R&B | **Auto** only when the article fetches and states House of R&B + Brandy + 20 Dec. HTTP 403 → **held**; seed row kept. Not a source for Fest/Circle. |
| `flytime-fest-home` | https://www.flytimefest.com/lineup | **Seed.** The lineup page names Fest on 22, 23 and 24 December 2026. The homepage probe stays held and does not replace that seed row. Circle is still unannounced. |
| `carnival-calabar` | https://www.carnival.crossriverstate.gov.ng/ (+ schedule JS chunk) | **Auto** peak rollup 26–30 Dec when Cultural / Junior / Parade / Bikers / Nyoro (and theme when present) are on the official schedule. **Individual schedule rows with date + title also auto-publish** (sourced from the official schedule JS). |
| `december-in-ghana-myjoy` | MyJoyOnline GTA calendar | **Auto** season dates 1 Dec 2026 – 3 Jan 2027 when stated. |
| `december-in-ghana-official` | https://decemberingh.com/ | **Probe / held** until the official page states 2026 dates. |
| `ghana-tourism-black-star` | https://ghana.travel/black-star-experience | **Probe / held** (often HTTP 403; dates not published from this URL alone). |
| `future-fest-pulse` | Pulse Nigeria, Asake / Future Fest '26 | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `iconiq-fest` | https://www.iconiqfest.com/ | **Probe / held.** Seed rows for Lagos 19–23 Dec and Abuja 16 Dec (added 20 Nov 2026). |
| `adekunle-gold-showman-jetron` | https://www.jetronticket.com/ag-2026 | **Probe / held.** Official ticket page for The Greatest Showman. Seed row (updated 20 Nov 2026). |
| `afrojazz-fest` | https://afrojazzfest.org/ | **Probe / held.** Official festival page for AfroJazz Fest 2026, To the Roots. Seed row (added 20 Nov 2026). |
| `afrofuture-residency` | https://www.afrofuture.com/ | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `zaama-disco-dailypost` | https://www.zaamadisco.com/ | **Seed.** Official page says Sunday 20 December 2026. An earlier Daily Post roundup said Monday 21 December; the listing follows the organiser. |
| `bhim-festival` | https://bhimfestival.com/ | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `victony-bonfire-abuja` | Mainland Block Party, Capital BlockParty / The Bonfire Experience | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `moelogo-abuja-tix` | https://tix.africa/discover/moelogo-live-in-abuja | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `johnny-room-live-8` | https://johnnydrille.tix.to/jrl8 | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `ejanla-fest-tix` | https://tix.africa/discover/ejanlafest | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `lol-music-fest` | https://www.lolmusicfest.com/ | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `alo-once-upon-a-song` | https://tix.dot360.co/event/a-lo-once-upon-a-song | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `apitainment-seyi-apitix` | https://www.apitix.com/product/seyi-vibez-live-in-abuja/ | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `victony-bonfire-lagos` | Mainland Block Party, Island BlockParty / The Bonfire Experience | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `abujakulture-december-roundup` | https://www.instagram.com/abujaevents/reel/DfUulaPsbqS/ (@abujakulture, posted 4 Nov 2026) | **Probe / held.** Shared sourceId for seed rows that only appear in this roundup: Cibusa x The Believers (5 Dec), Rise of the Machine (19 Dec), Season Fest (24 Dec), Mr P Live (24 Dec). Added 20 Nov 2026. |
| `dj-tunez-blackout-visitabuja` | https://www.visitabuja.org/event/dj-tunez-blackout-abuja/ | **Probe / held.** Seed row only (added 20 Nov 2026). |
| `cavy-fest-woya` | Woya Local, Cavy Fest / The Cavemen | **Probe / held.** Seed row only (added 20 Nov 2026). |

Provider APIs (Ticketmaster, Merpi/Syticks, JamBase, GetYourGuide) stay disconnected — see `docs/api-sources.md` in-repo notes / project `api-sources.md`.

## What is auto vs held

**Auto-publish** — required fields present in the source: region, `when`, summary facts only as stated, source URL + label, optional `ticketsUrl` when the collection page opens. Each published row gets `sourceId`.

**Held** — fetch failures; probe-only pages; Flytime Fest / Circle without an organiser page that names that night; any extractor miss. Incomplete rows stay held — never invent dates, headliners, or booking URLs.

## Latest snapshot (25 Oct 2026)

- **Published (ingest):** 61 — Oriade, Detty Fest (+ tickets URL), Rhythm Unplugged, Carnival peak rollup + **56 Carnival schedule nights**, December in Ghana (MyJoyOnline).
- **Held:** 6 — Essence House of R&B refresh (HTTP 403), flytimefest.com probe, decemberingh.com / ghana.travel probes, Flytime Fest + Circle (DD-2; seed rows kept).
- **Public merge (`GET /api/events`):** 64 = 8 seed + 56 new Carnival schedule rows (peak already on seed).
- Seed keeps House of R&B, Flytime Fest, and Flytime Circle on the public list until a stronger source replaces them — ingest does not invent replacements.
