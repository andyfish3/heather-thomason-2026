# Handoff v2: Heather Thomason for Santa Monica Rent Control Board — Campaign Site

**This supersedes the v1 handoff** (`design_handoff_campaign_site/`). Same information architecture and copy; a new visual language. Build from **v2**. v1 is kept only as history — if the two disagree, v2 wins.

## What changed from v1
v1 was derived literally from Heather's print flyer: olive/gold/cream, Source Serif headlines, square corners, uppercase letterspaced labels, full-bleed alternating section bands. It read traditional-political.

v2 keeps the flyer's warmth but moves to a contemporary California campaign look:
- **Palette**: pine green + poppy orange + sand/blush on warm paper (was olive + gold + cream).
- **Type**: Bricolage Grotesque display (tight negative tracking) + Instrument Sans body. No serif, no uppercase-letterspaced eyebrows — labels are now 13px sentence-case in darkened poppy.
- **Shape language**: everything is a rounded container. Sections are inset **cards** (28–34px radius) floating on paper rather than full-bleed bands; buttons and pills are fully rounded (999px).
- **Header**: translucent blurred paper bar with a circular HT monogram, sentence-case nav pills — not a solid dark bar with uppercase nav.
- **Footer**: an inset dark rounded card, not a full-bleed band.
- **Hero**: dark pine card with a soft poppy radial glow, portrait with 26px radius and a floating "Vote November 3, 2026" pill. The v1 separate cream portrait frame + gold date tab and the full-width uppercase election bar are **gone**.
- **Brand page**: still present in the design but `showBrandTab` now defaults to **false** — treat the Brand page as internal reference, do not ship it.

## Overview
Campaign site for Heather Thomason, candidate for the Santa Monica Rent Control Board. Election **November 3, 2026**.

Pages: **Home**, **Meet Heather**, **Priorities**, **Endorsements**, **Get Involved**, **Donate** — plus an internal **Brand** reference view (unlisted / excluded from build).

Job of the site: establish credibility (SMRR + Santa Monica Democratic Club), tell the renter-to-homeowner story, state the platform, convert to endorsers / volunteers / donors.

## About the design file
`Heather Thomason Site v2.dc.html` is a **design reference in HTML**, not production code. It uses a custom single-file streaming runtime (`<sc-for>`, `<sc-if>`, `{{ }}` holes, `class Component extends DCLogic`). **Do not port that runtime.** Read it for exact layout, styles, and copy, then rebuild in the target stack.

All styling is **inline** in the design file by necessity of that runtime. In production, extract the tokens below into the codebase's own system (Tailwind theme, CSS custom properties, whatever the house pattern is).

Recommended target if nothing exists: **Astro or Next.js static export + Tailwind**, on Netlify / Vercel / Cloudflare Pages. Content site with three forms; no server app logic needed.

### External services to wire up (all placeholders in the design)
- **Donations** — hand off to a processor that captures the fields California requires (name, address, occupation, employer): ActBlue, Anedot, or eFundraising Connections. Do not hand-roll payment collection. "Continue to donate" is currently inert.
- **Email list / supporter data** — endorsement, volunteer, and email-signup forms all need a destination (Mailchimp / Action Network / NationBuilder embed if the campaign keeps NB for field work).
- **FPPC disclaimer** — footer reads `Paid for by Heather Thomason for Rent Control Board 2026 · FPPC ID# [add]`. Committee ID must be filled in; confirm wording with the treasurer. Must appear site-wide and on paid digital assets.
- **Contribution limits** — the Donate page deliberately states no dollar figure and the "Max" tile is unresolved. Confirm current Santa Monica per-person limits before publishing.
- **Events** — the three events on Get Involved are placeholders; wire to a real feed or CMS collection.

## Fidelity
**High-fidelity.** Colors, type, spacing, radii, and interaction states are all final. Recreate faithfully, substituting house primitives where they exist.

Copy status:
- **Verbatim / real, preserve exactly**: the bio on Meet Heather, the flyer-sourced lede, all endorser names and titles, the FPPC line, the contribution rules.
- **Draft, labeled as such in the design**: the four long Priorities entries, and the pull quote on Meet Heather ("Rent control isn't an abstraction to me…") — that quote is a stand-in and must be replaced with Heather's own words or cut.
- **Placeholder**: events, donation impact figures, the Meet Heather photo slot.

---

## Design tokens (v2)

### Colors
| Token | Hex | Use |
|---|---|---|
| pine (primary) | `#0E3B33` | dark cards, hero, headlines, monogram, primary dark buttons |
| deep ink | `#16241F` | body text default, footer card background, dark button hover |
| poppy | `#FF5A33` | **fills only** — buttons, bullet dots, big numerals, focus borders, accent squares |
| poppy hover | `#E8461F` | button hover; also the "Chip in" card background |
| poppy pressed / on-white text | `#C4360F` | poppy-colored text sitting on white |
| **poppy text** | `#B33A18` | **all small accent text** — eyebrow labels, list bullets, event dates (contrast) |
| poppy on dark | `#FF8B6E` | accent text on pine / ink backgrounds |
| blush | `#FFD9CE` | badge pills, numeral chips, hover state on sand buttons |
| sand panel | `#F0E6D6` | inset panels, nav-pill hover, chips, amount tiles |
| sand border | `#E2D6C1` | dividers inside sand panels |
| sand label text | `#7A5A3C` | labels on sand ("Upcoming", "Before you give") |
| sand note text | `#6B5C48` | small notes on sand |
| paper | `#FDFAF3` | page background, cards on dark, light button fills |
| white | `#FFFFFF` | content cards on paper |
| card border (soft) | `#EFEADF` | dividers inside white cards |
| header border | `#EBE3D4` | 1px under sticky header |
| input border | `#E7E0D2` | form fields (focus → `#FF5A33`) |
| body | `#3B4A43` | paragraphs |
| body soft | `#4C5A52` | card body copy |
| muted | `#5A6960` | captions, notes, secondary roles, form labels |
| muted (aside label) | `#7A8781` | glance labels, photo-slot note |
| nav text | `#384740` | desktop nav items |
| header subline | `#6F7A6E` | "Rent Control Board · Santa Monica" |
| on-dark body | `#B7CCC3` | paragraphs on pine |
| on-dark muted | `#8AA39A` | fine print on pine |
| footer body / muted | `#A9B6AF` / `#7C8A83` | footer text / FPPC line |
| footer pill text | `#C3CFC8` | social pills on `rgba(253,250,243,0.08)` |
| outline on dark | `rgba(253,250,243,0.4)` | ghost button border on pine |

Selection: `::selection { background: #FFD9CE }`. Links: `a { color: #0E3B33 }`, `a:hover { color: #FF5A33 }`.

**Contrast rule (learned the hard way — keep it):** `#FF5A33` is a **fill** color, never a small-text color on light backgrounds. Small accent text uses `#B33A18` on paper/white, `#7A5A3C` on sand, `#FF8B6E` on pine/ink. All secondary copy is `#5A6960` or darker.

### Typography
Google Fonts, `display=swap` (self-host in production):
- **Bricolage Grotesque** — display: h1/h2/h3, wordmark, numerals, glance values, pull quote, mobile nav items, amount tiles. Weights 500/600/700, optical sizing `12..96`. Always tight tracking: **-0.02em to -0.05em**, tighter as size grows.
- **Instrument Sans** — everything else: body, nav, buttons, labels, inputs. Weights 400/500/600.
- No monospace anywhere (v1 used it for annotations; v2 dropped it).

| Role | Size | Spec |
|---|---|---|
| H1 home hero | `clamp(40px, 7vw, 74px)` | display 700, lh 0.98, ls -0.045em, `text-wrap: balance` |
| H1 interior | `clamp(34px, 6vw, 62px)` | display 700, lh 0.99, ls -0.045em |
| H1 donate | `clamp(34px, 5.6vw, 58px)` | display 700, lh 0.99 |
| H1 brand | `clamp(32px, 5.5vw, 56px)` | display 700, lh 1 |
| H2 large | `clamp(30px, 4.4vw, 48px)` | display 700, lh 1.03, ls -0.04em |
| H2 section | `clamp(28px, 4vw, 44px)` | display 700, lh 1.03–1.05, ls -0.04em |
| H2 sub-section | `clamp(26px, 3.4vw, 36px)` | display 700, ls -0.04em |
| H2 priority item | `clamp(27px, 3.6vw, 40px)` | display 700, lh 1.03 |
| H3 CTA card | 27px | display 600, ls -0.03em |
| H3 card title | 24–25px | display 600, lh 1.12, ls -0.03em |
| Pull quote | `clamp(22px, 2.6vw, 30px)` | display 600, lh 1.18, ls -0.035em |
| Hero / page lede | `clamp(18px, 2vw, 21px)` | sans 400, lh 1.55 |
| Body large | 19px / 18.5px | sans 400, lh 1.65–1.68 |
| Body | 16.5–17px | sans 400, lh 1.55–1.6 |
| Eyebrow label | 13px | sans 600, sentence case, `#B33A18` |
| Nav item | 15px | sans 500, pill padding `8px 12px` |
| Button | 15–16px | sans 600 |
| Caption / note | 13–14px | sans 400/500, `#5A6960` |

`text-wrap: balance` on headlines, `text-wrap: pretty` on long paragraphs.

### Spacing & geometry
- Content max width **1240px**; editorial/narrow pages **900px**.
- Page padding: `clamp(18px, 4vw, 32px)`. Card-inset sections use an outer gutter of `clamp(14px, 3vw, 26px)` so the card edge floats inside the viewport.
- Vertical rhythm: `clamp(48px–56px, 6–8vw, 84px–100px)` between major sections; card padding `30–36px` mobile → `clamp(34px,5vw,68px)` for hero/band cards.
- Grid gaps: `clamp(30px, 4vw, 72px)` two-column; **20px** for all card grids (v1 used 24–28px).
- **Radii** — this is the signature: buttons/pills/tags `999px`; band + hero + footer cards `34px`; content cards `24–30px`; inputs and small tiles `14–16px`; photo `26–28px`; monogram circle `50%`, square monogram `26px`.
- Shadow (white cards only, very soft): `0 1px 3px rgba(14,59,51,0.06)`. No lift on hover.
- Bullets: 8×8px **circles** in `#FF5A33` (v1 used gold squares).
- Numerals: 36px (home) / 42px (priorities) blush circles with pine display type, not bare serif numerals.
- No 1px section borders, no gold top-borders on cards, no full-bleed bands — separation comes from card fill + radius + paper gutter.

### Responsive
No media queries. Fluid `clamp()` type and padding; `grid-template-columns: repeat(auto-fit, minmax(Npx, 1fr))` everywhere; `flex-wrap: wrap` on button rows; `overflow-x: hidden` on `html, body`; `img { max-width: 100% }`.

Only JS-driven responsive behavior: the nav switches to a hamburger below **1060px** (raised from v1's 860px — the wordmark lockup plus five nav items needs the room; the wordmark lines are also `white-space: nowrap`).

---

## Global chrome

### Header (sticky)
`position: sticky; top: 0; z-index: 40`, `background: rgba(253,250,243,0.88)`, `backdrop-filter: blur(14px)`, `border-bottom: 1px solid #EBE3D4`. Inner max 1240px, padding `14px clamp(16px,4vw,32px)`, flex, gap `16px 28px`.

**Lockup (left, → Home):** 38px pine circle with "HT" (display 700, 15px, paper) + two nowrap lines — "Heather Thomason" display 700 20px ls -0.03em `#0E3B33`, and "Rent Control Board · Santa Monica" 11px/500 ls 0.04em `#6F7A6E`.

**Desktop nav (≥1060px):** `margin-left: auto`, gap `clamp(10px,1.6vw,22px)`. Items 15px/500 `#384740` in 999px pills, padding `8px 12px`; hover → `background: #F0E6D6; color: #0E3B33`. Then the **Donate** pill: 15px/600 white on `#FF5A33`, padding `12px 24px`, hover `#E8461F`.

**Mobile (<1060px):** 48×48px sand pill button, **two** 2px pine bars (5px gap, 12px horizontal inset). Toggles a panel below the header row: `border-top: 1px solid #EBE3D4`, padding `10px clamp(16px,4vw,32px) 24px`, items in **display type** 22px/600 ls -0.02em, `padding: 15px 4px`, `border-bottom: 1px solid #F0E6D6`, active `#FF5A33`; full-width poppy Donate pill at the bottom (`17px 24px`, 18px top margin). Closes on navigation and on crossing back above 1060px; navigation scrolls to top.

### Footer
Inset card: outer padding `0 clamp(14px,3vw,26px) clamp(20px,3vw,30px)`; card `#16241F`, radius 34px, padding `clamp(36px,5vw,56px) clamp(24px,4vw,48px)`, two columns (`auto-fit minmax(280px,1fr)`, gap 36px).
- Left: "Heather Thomason" display 700 30px paper, ls -0.04em; "Santa Monica Rent Control Board · 2026" 14px/500 `#FF8B6E`; then three social pills (Instagram / Facebook / Email) 14px/500 `#C3CFC8` on `rgba(253,250,243,0.08)`, padding `10px 18px`, radius 999px, hover → poppy fill + white text.
- Right: "Endorsed by Santa Monicans for Renters' Rights and the Santa Monica Democratic Club." 15px lh 1.65 `#A9B6AF`, then the FPPC line 13px `#7C8A83`.

---

## Screens

### 1. Home
**Hero** — inset pine card (radius 34px, `overflow: hidden`, padding `clamp(34px,5vw,68px) clamp(24px,4vw,62px)`) with a decorative glow: absolutely positioned 460px circle at `right: -140px; top: -120px`, `radial-gradient(circle at 30% 30%, rgba(255,90,51,0.55), transparent 70%)`. Two columns `auto-fit minmax(320px,1fr)`, gap `clamp(30px,4vw,56px)`, centered.
- Left: blush badge pill "Endorsed by SMRR & the SM Democratic Club" (13px/600 pine, `8px 16px`, 999px). H1 "Protect the housing that keeps Santa Monica livable." Lede `#B7CCC3` max-width 30em: "A Sunset Park mother and 16-year renter, now a homeowner, running to defend rent-controlled housing — and the stability it gives our neighbors." Buttons: **Endorse Heather** (poppy fill, `17px 32px`) → Endorsements; **Meet Heather** (1.5px `rgba(253,250,243,0.4)` outline, paper text, hover fills paper) → Meet. Fine print `#8AA39A`: "Screenwriter · Proud member of the Writers Guild of America".
- Right: portrait `height: clamp(320px,46vw,470px)`, `object-fit: cover`, `object-position: 50% 22%`, radius 26px; paper pill "Vote November 3, 2026" absolutely at `left: 18px; bottom: 18px` (13px/600 pine).

**Why she's running** — paper, padding `clamp(56px,8vw,100px)`, two columns `auto-fit minmax(320px,1fr)` gap `clamp(32px,5vw,72px)`, top-aligned. Left: eyebrow + H2 "She knows what rent control makes possible — because she lived it." Right: two 19px paragraphs (50% rent jump / landlord sale / deliberately sought rent control; then first child + saving toward a home), then a sand pill link "Read her full story →" (16px/600 pine on `#F0E6D6`, hover `#FFD9CE`) → Meet.

**Priorities preview** — inset **sand** card (radius 34px, padding `clamp(38px,5vw,72px) clamp(24px,4vw,58px)`): H2 "On the Board, Heather will", then three paper cards (`#FDFAF3`, radius 24px, padding `32px 28px 30px`, 14px gap): 36px blush numeral circle, 25px display title, 16.5px body. Then a paper pill "See all priorities →" → Priorities.

**Endorsements preview** — paper. Eyebrow "Endorsements" + H2 "Supported by the people who built rent control here" in a 22em block. Three white featured cards (radius 24px, padding `30px 28px`, soft shadow): 24px display name + 16px role — no rule under the name (v1 had one). Then the 12-name supporter list, grid `auto-fit minmax(240px,1fr)` gap `14px 36px`, each row `#B33A18` "·" + 600 name + role.

**Three CTA cards** — grid `auto-fit minmax(260px,1fr)` gap 20px, each radius 28px, padding `36px 30px`, display-600 27px heading, 16.5px body, one pill button:
1. Pine card — **Stay in the know** → *Join email list* (paper pill, hover blush)
2. `#E8461F` card — **Chip in**, body white at 500 weight → *Donate* (white pill, `#C4360F` text, hover pine)
3. Sand card — **Join the team** → *Endorse Heather* (pine pill, hover ink)

### 2. Meet Heather
**Hero** — paper, no card: two columns `auto-fit minmax(300px,1fr)` gap `clamp(28px,4vw,56px)`, centered. Left: portrait `clamp(320px,44vw,430px)`, `object-position: 50% 20%`, radius 28px. Right: eyebrow "Meet Heather", H1 "Sixteen years a renter. Now a neighbor who won't forget it.", 19px `#5A6960` line "Sunset Park mother · Screenwriter · Proud member of the Writers Guild of America".

**Body** — two columns `auto-fit minmax(320px,1fr)` gap `clamp(30px,4vw,64px)`, top-aligned.
- Main: 21px lead paragraph (verbatim), 18.5px paragraph (verbatim), then the **pull quote** as a sand card (radius 26px, padding `32px 30px`, margin `34px 0`): display 600 `clamp(22px,2.6vw,30px)` ls -0.035em pine, plus a 13px/600 `#7A5A3C` caption marking it a placeholder. Then two more 18.5px paragraphs (SB 79 / Sacramento; locally planned affordable housing; long-run livability). Buttons: **Endorse Heather** (poppy) → Endorsements; **Back to home** (1.5px `#CFD8CF` outline, hover fills pine).
- Aside: white card radius 28px padding `32px 28px`. Eyebrow "At a glance", then five rows (`padding: 14px 0; border-bottom: 1px solid #EFEADF`): 13px/500 `#7A8781` label + display-600 19px pine value — Sunset Park · 16 years renting, most in rent-controlled housing · Screenwriter, Writers Guild of America · SMRR + Santa Monica Democratic Club · November 3, 2026. Below: photo slot on `#FDFAF3` radius 20px padding 20px — display 17px "Photo slot", 13px note "Drop a Sunset Park / family photo here — 4:5 portrait.", and a 150px radius-14px striped block `repeating-linear-gradient(135deg, #F0E6D6 0 8px, #F7F1E6 8px 16px)`.

### 3. Priorities
**Hero** — 900px, paper: eyebrow, H1 "Keep rent-controlled housing intact, and keep neighborhoods livable.", lede about the rent-controlled stock being why families, seniors, and long-time neighbors are still here.

**Four blocks** — a vertical flex stack, gap 20px. Each is a **white card** radius 30px padding `clamp(30px,4vw,48px)`, internally two columns `auto-fit minmax(290px,1fr)` gap `clamp(24px,4vw,56px)`, soft shadow. Left: 42px blush numeral circle + H2. Right: 18.5px intro, then three bullets (8px poppy circle, 12px gap, 17px `#4C5A52`). Content is unchanged from v1: **Defend our rent-controlled stock** · **Push back on Sacramento overreach** · **Welcome housing planned locally** · **Keep neighborhoods livable for the long run** (three sub-points each, verbatim in the design file). Followed by the 14px `#5A6960` note that this is draft language.

**Closing band** — inset pine card radius 34px, padding `clamp(40px,6vw,76px) clamp(24px,4vw,48px)`, centered: H2 paper "Agree with this agenda? Put your name behind it." (max 22em) + **Endorse Heather** (poppy) and **Volunteer** (translucent outline) → Get Involved.

### 4. Endorsements
**Hero** — 900px: eyebrow, H1 "The people who built rent control in Santa Monica are with Heather.", lede naming former mayors, SMRR co-founders, past Board members, Sunset Park and Wilmont neighbors.

**Organization cards** — two pine cards `auto-fit minmax(300px,1fr)` gap 20px, radius 28px, padding `36px 30px`: blush "Organization" chip (13px/600 pine, `6px 14px`, 999px), display-700 `clamp(24px,3vw,32px)` paper name, 16px `#B7CCC3` note. SMRR ("the organization that won rent control in Santa Monica and has defended it since 1979") and Santa Monica Democratic Club ("Endorsed for the Rent Control Board, November 3, 2026").

**Community leaders** — H2 (no flanking rule in v2), three white cards: Denny Zane (Former Mayor and co-founder of SMRR) · Zina Josephs (Sunset Park advocate) · Michael Soloff (Co-chair of SMRR and Vice President of the Santa Monica Democratic Club).

**Neighbors & supporters** — H2 + 12-name list, grid `auto-fit minmax(255px,1fr)` gap `0 36px`, each row `padding: 15px 0; border-bottom: 1px solid #EFEADF`, `#B33A18` "·" + 600 name + role at 16px. Verbatim from the flyer: Jon Katz (President, Santa Monica Democratic Club) · Michael Tarbet (Co-founder of SMRR) · Leslie Lambert (Planning Commissioner; first elected Rent Control Board member) · Joe Pertel (Sunset Park) · Barry Rosenbaum (Former SM City Attorney) · John Reynolds (Sunset Park) · Bruce Leddy (Former Chair, SM Human Services Commission) · Diane Reynolds (Chair, SM Airport Commission) · Elizabeth Van Denburgh (Wilmont) · John Cyrus Smith (Wilmont) · Clare Thomas (Sunset Park) · Gavin Scott (Sunset Park). Closes with: "Titles listed for identification purposes only; endorsements are personal and do not imply organizational support unless noted."

**Add your name** — inset **sand** card radius 34px, two columns `auto-fit minmax(310px,1fr)` gap `clamp(30px,4vw,56px)`. Left: eyebrow "Add your name", H2 "Endorse Heather", 18px body about public supporters earning trust. Right: form card `#FDFAF3` radius 26px padding `32px 30px`, 16px gap. Fields (label 13px/600 `#5A6960`; input 16px, white, `1px #E7E0D2`, radius 14px, padding `14px 16px`, focus border poppy): First name, Last name, Email, Neighborhood, Title or affiliation (optional). Checkbox (18px, `accent-color: #FF5A33`) "You may list my name publicly as a supporter." Then a full-width poppy **Add my name** pill.

### 5. Get Involved
**Hero** — 900px: eyebrow, H1 "Rent Control Board races are won block by block.", lede "No consultants, no mailers from Sacramento. Just neighbors talking to neighbors. Here's where you fit in."

**Ways to help** — six white cards `auto-fit minmax(265px,1fr)` gap 20px, radius 26px padding `30px 26px`: a **sand effort chip** (13px/600 pine, `6px 14px`, 999px), display-600 24px title, 16.5px body. Add your name (2 minutes) · Take a lawn sign (2 minutes) · Walk your block (2 hours) · Phone or text bank (2 hours) · Host a house party (One evening) · Spread the word (Ongoing) — bodies verbatim in the design file.

**Sign up** — two columns `auto-fit minmax(320px,1fr)` gap `clamp(30px,4vw,56px)`.
- Left: eyebrow "Sign up", H2 "Tell us how you'd like to help", 18px body ("…most shifts are two hours, weekends included."), then an **Upcoming** sand panel (radius 26px, padding `26px 24px`): label 13px/600 `#7A5A3C`, three rows (`padding: 12px 0; border-bottom: 1px solid #E2D6C1`) of 15px/600 `#B33A18` date (min-width 60px) + 16px title — Sep 12 Sunset Park meet & greet, host home 6:30pm · Sep 20 Saturday canvass launch, coffee provided · Oct 04 Renters' rights Q&A with SMRR members — plus a 13px `#6B5C48` placeholder note.
- Right: white form card radius 28px padding `32px 30px`: Name, Email, Mobile, Neighborhood; an "I can help with" checkbox group — Walk my block · Phone or text bank · Host a house party · Lawn sign · Wherever you need me; full-width poppy **Count me in** pill.

### 6. Donate
**Hero** — inset pine card radius 34px padding `clamp(34px,5vw,64px) clamp(24px,4vw,58px)`, two columns `auto-fit minmax(310px,1fr)` gap `clamp(30px,4vw,56px)`, centered.
- Left: eyebrow "Chip in" in `#FF8B6E`; H1 paper "Funded by neighbors, not landlords."; lede `#B7CCC3` "Every dollar goes to reaching Santa Monica voters directly — door hangers, slate cards, and the postage to reach renters who move often."
- Right: paper card radius 26px padding `30px 28px` gap 18px. Label "Choose an amount" (13px/600 `#B33A18`). Amount grid `auto-fit minmax(84px,1fr)` gap 10px, six tiles ($25/$50/$100/$250/$500/Max): centered display-600 20px pine on sand, padding `16px 6px`, radius 16px, hover → poppy fill + white. "Other amount" field (placeholder "$ Any amount helps", white). Full-width poppy **Continue to donate** pill, then a 13px `#5A6960` note about linking the processor.
  - *Implementation:* make the tiles a real single-select radio group; use the hover treatment as the **selected** treatment (and give it a non-color affordance too — ring or checkmark — so selection isn't color-only). "Max" resolves to the confirmed city limit.

**Impact cards** — three white cards `auto-fit minmax(265px,1fr)` gap 20px radius 26px padding `30px 26px`: display-700 38px poppy amount + 16.5px body. $25 door hangers for one apartment building · $100 lawn signs on a full block of Sunset Park · $250 slate card mailed to hundreds of renters who moved this year. Then the 14px placeholder note.

**Before you give** — 900px; sand card radius 28px padding `32px 30px`. Label "Before you give" (13px/600 `#7A5A3C`), four bulleted rows (8px poppy circle, 16.5px `#3B4A43`, `padding: 9px 0`): personal funds only, no corporate or PAC money · city limits apply per person, per election · contributions are not tax-deductible · name, address, occupation, employer may have to be reported. Then a 13px `#6B5C48` note to confirm limits and FPPC wording with the treasurer. Below the card: "Prefer to give another way, or have a question? **Email the campaign** and we'll help." (link 600 weight poppy, hover pine).

### 7. Brand (internal — do not ship)
Four lockup cards + palette + type, each lockup with a caption strip (`border-top: 1px solid #EFEADF`, padding `14px 24px`, 13px `#5A6960`).
1. **Primary, on white** — "Heather / Thomason" display 700 `clamp(36px,5vw,54px)`, lh 0.94, ls -0.05em pine; below it "Santa Monica Rent Control Board" 14px/600 `#B33A18`. No rule between them (v1's gold bar is gone).
2. **Reversed** — same on pine, paper name, `#FF8B6E` subline; caption strip border `#1D4C43`, caption `#8AA39A`.
3. **Horizontal** — "Heather Thomason" display 700 `clamp(26px,3.4vw,36px)` + an 8px poppy dot + "Rent Control Board / 2026" 14px/600 `#5A6960`.
4. **Monogram** — on sand: 92px pine **circle** with "HT" display 700 34px paper, and a 92px poppy **squircle** (radius 26px) with "HT" in white; caption "avatar mark / 512 × 512 px".

**Palette card** — 44px swatches, radius 14px, `1px #EFEADF`: `#0E3B33` pine (primary), `#16241F` deep ink, `#FF5A33` poppy (accent), `#FFD9CE` blush, `#F0E6D6` sand panel, `#FDFAF3` paper.

**Type card** — "Bricolage Grotesque" at display 700 40px ls -0.045em, caption "headlines, wordmark · 600 / 700 · tight tracking"; "Instrument Sans" at 600 30px, caption "body, nav, buttons · 400 / 500 / 600".

---

## Interactions & behavior
- **Routing** — the prototype fakes it with one `view` state (`home` | `meet` | `priorities` | `endorse` | `involved` | `donate` | `brand`). Production ships real routes: `/`, `/meet-heather`, `/priorities`, `/endorsements`, `/get-involved`, `/donate`. Brand is unlisted or excluded (`showBrandTab` already defaults false).
- **Mobile menu** — toggles on tap, closes on navigation and above 1060px. Add `aria-expanded`, `aria-controls`, Escape-to-close, and focus management; the prototype has only `aria-label="Menu"`.
- **Hover** — pills and nav items only; cards never lift or shadow on hover.
- **Focus** — inputs move their border to poppy, but the prototype sets `outline: none`. Replace with a real `:focus-visible` ring on every interactive element (a 2px poppy ring with 2px offset works against both paper and pine).
- **Semantics to fix** — most buttons/links are `<span onClick>`. Use `<a>` for navigation, `<button>` for actions, keyboard-operable throughout. Add `<main>`, one `<h1>` per page, skip-to-content. Labels are already real `<label>`s — keep them associated.
- **Forms** — three inert forms (endorsement, volunteer, donation amount). Each needs an action, client + server validation, submitting state, success and error states, and spam protection (honeypot or Turnstile — campaign forms get hammered).
- **Motion** — none in the design beyond hover color changes. If added, keep it small and respect `prefers-reduced-motion`.
- **Accessibility note carried into production**: the v2 palette was contrast-audited. Keep the poppy fill-vs-text rule above; don't "brighten" `#B33A18` labels back to `#FF5A33`.

## State
Trivial. `view` (→ real routing), `narrow` (`innerWidth < 1060`) and `menuOpen` for the nav. Production adds form values, validation errors, submit status, selected donation amount.

Content is hardcoded arrays in the design's logic class (priorities, supporters, ways to help, events, impact, rules). **Endorsements and events change most often** — put them in content collections / markdown / CMS entries so the campaign can add names without a deploy.

## Assets
- `assets/heather-headshot.png` — extracted from the flyer PDF (900×1200). Get the original full-res file from Heather; serve responsive sizes + WebP/AVIF.
- One photo slot still unfilled (Meet Heather aside). More photography — Sunset Park streets, family, canvassing — would help every page.
- No icon set. Social links are text pills; if icons are wanted, use a licensed set.
- Fonts: Bricolage Grotesque + Instrument Sans, both OFL on Google Fonts. Self-host for speed and privacy.
- Favicon / avatar: the HT monogram at 512×512 (pine circle version).
- OG image: the reversed wordmark lockup on pine.

## Files in this bundle
- `Heather Thomason Site v2.dc.html` — the authoritative visual reference: all seven views, all copy, all styles.
- `assets/heather-headshot.png` — the portrait used in the design.
- `heather-thomason-flyer v3.pdf` — Heather's print flyer. Source of the bio copy and endorsement list (**not** the v2 palette — v2 deliberately departs from it). Consult for anything ambiguous in the copy.
