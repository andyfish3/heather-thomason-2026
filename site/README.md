# Heather Thomason for Santa Monica Rent Control Board

Campaign site. Built from the v2 design handoff (`../design_handoff_campaign_site_v2/`).

**Stack:** Astro (static) · self-hosted fonts · plain CSS with design tokens · Netlify Forms
**Election:** November 3, 2026

---

## Before this site goes public

Three items are blocking, and one is a legal requirement. All of them live in
[`src/config.ts`](src/config.ts) — you should not need to touch page markup.

| What                         | Where                 | Status                                                                                                                                                                                                                                                                                                                |
| ---------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **FPPC committee ID**        | `legal.fppcId`        | **Blocking.** The footer currently reads `FPPC ID# [add]` on every page. California requires this disclaimer site-wide and on paid digital assets. Confirm the exact wording with the treasurer.                                                                                                                      |
| **Payment processor**        | `donate.processorUrl` | **Blocking for fundraising.** Until set, the donate form captures name + amount + email via Netlify and tells the visitor you'll follow up. Nothing is charged. Use ActBlue, Anedot, or eFundraising Connections — they collect the occupation and employer California requires. Do not hand-roll payment collection. |
| **Contribution limit**       | `donate.amounts`      | The `Max` tile is deliberately unresolved. Confirm the current Santa Monica per-person, per-election limit before replacing it. No dollar figure was invented.                                                                                                                                                        |
| **Campaign email + socials** | `contact`             | The footer shows only the pills that have a value, so Instagram and Facebook are hidden until you set them.                                                                                                                                                                                                           |

Content still marked placeholder in the design, and still marked placeholder on the site:

- The **pull quote** on Meet Heather is a stand-in. Replace it with Heather's own words or cut it.
- The **Priorities** long-form language is drafted from the flyer, not Heather's wording.
- **Events** on Get Involved are invented. See below.
- **Donation impact figures** ($25 / $100 / $250) are illustrative until the budget is set.
- The **photo slot** in the Meet Heather sidebar is still empty.

---

## Editing content without touching code

Everything the campaign changes often lives in `src/content/` as YAML. Edit the file,
commit, and Netlify rebuilds automatically.

| File                      | What it controls                                                                |
| ------------------------- | ------------------------------------------------------------------------------- |
| `supporters.yaml`         | The "Neighbors & supporters" list (endorsements page + home preview)            |
| `featured-endorsers.yaml` | The three community-leader cards. `home: false` keeps someone off the home page |
| `organizations.yaml`      | The two pine organizational endorsement cards                                   |
| `events.yaml`             | "Upcoming" events on Get Involved                                               |
| `priorities.yaml`         | The platform. `home: true` picks which three appear on the home page            |

**Order matters and is explicit.** Each entry has an `order:` number, because Astro
otherwise sorts entries alphabetically by id — which put Barry Rosenbaum ahead of Jon Katz.
The lists are currently in the order they appear on Heather's flyer. To insert someone in
the middle, give them a decimal (`order: 2.5`) rather than renumbering everything.

**Events expire on their own.** Each has an `on:` ISO date; anything in the past stops
rendering, so a stale schedule never sits on the page. Once the events are real, delete the
"Placeholder events" note in `src/pages/get-involved.astro`.

---

## Forms

Three forms post to **Netlify Forms** — no external service, no monthly cost. Submissions
appear under **Forms** in the Netlify dashboard and can be exported as CSV.

| Form            | Page             | Netlify name      |
| --------------- | ---------------- | ----------------- |
| Endorsement     | `/endorsements/` | `endorsement`     |
| Volunteer       | `/get-involved/` | `volunteer`       |
| Donation intent | `/donate/`       | `donation-intent` |

Each has a honeypot field (`bot-field`) — campaign forms get hammered by bots. If spam
still gets through, turn on reCAPTCHA or Netlify's spam filtering in the dashboard.

**Set up email notifications** in Netlify under Forms → Settings → Form notifications, or
nobody will know a submission arrived.

Forms work without JavaScript (they post natively and land on `/thanks/`). With JS they
submit in the background and swap in an inline confirmation.

### Moving to a CRM later

If the campaign adopts Action Network, NationBuilder, or Mailchimp, the change is contained:
point the `action` attribute and field `name`s in `src/components/EndorseForm.astro` and
`VolunteerForm.astro` at the new endpoint. The markup and styling stay as they are.

---

## Running it

```bash
npm install
npm run dev
```

```bash
npm run build
```

`npm run build` writes static HTML to `dist/`. There is no server-side code.

Typecheck before pushing:

```bash
npx astro check
```

---

## How the design system is organized

The design handoff specified exact colors, sizes, and radii. Those live as CSS custom
properties in [`src/styles/global.css`](src/styles/global.css) alongside shared classes
(`.btn`, `.card`, `.chip`, `.eyebrow`, `.bullets`). Page-specific layout lives in scoped
`<style>` blocks in each `.astro` file.

Tailwind was deliberately not used: nearly every value in this design is a `clamp()`
expression, which turns into unreadable arbitrary-value classes.

### The one rule not to break

`#FF5A33` (poppy) is a **fill** color — buttons, bullet dots, big numerals. It is never
small text on a light background, where it fails contrast. Small accent text uses:

- `--poppy-text` `#B33A18` on paper or white
- `--sand-label` `#7A5A3C` on sand panels
- `--poppy-on-dark` `#FF8B6E` on pine or ink

The v2 palette was contrast-audited. Don't "brighten" the `#B33A18` labels back to poppy.

---

## Accessibility

The design prototype used `<span onClick>` throughout and `outline: none` on inputs. This
build fixes that: real `<a>` and `<button>` elements, one `<h1>` per page, a skip link, a
`:focus-visible` ring on every interactive element, `aria-expanded` / `aria-controls` /
Escape-to-close on the mobile menu, and `aria-current="page"` on the active nav item.

Donation amount tiles are a real radio group. Selection is shown three ways — fill, ring,
and checkmark — so it never depends on color alone.

---

## Deployment

Hosted on Netlify. Pushing to the default branch triggers a build.

`netlify.toml` sets the build command, security headers, and a Content-Security-Policy.
The CSP is tight because the site loads no third-party scripts — **if you add analytics or
an embed, the CSP must be loosened to match**, or the embed will be silently blocked.

### Custom domain

Add it in Netlify under Domain management, then update `site` in `astro.config.mjs` — it
drives the sitemap and the canonical and OG URLs.

---

## Assets

- `src/assets/heather-headshot.png` was extracted from the flyer PDF (900×1200). **Get the
  original full-resolution file from Heather.** Astro generates responsive WebP at build.
- `public/favicon.svg` — HT monogram, drawn as paths so it needs no font.
- `public/og-image.png` — reversed wordmark on pine, 1200×630, for link previews.
- Fonts are self-hosted via `@fontsource` (Bricolage Grotesque + Instrument Sans, both OFL).
  No requests to Google, which is both faster and better for visitor privacy.
