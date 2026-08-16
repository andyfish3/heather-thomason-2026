# Heather Thomason for Santa Monica Rent Control Board

Campaign website. Election **November 3, 2026**.

**Live:** https://heather-thomason-2026.netlify.app

## Repo layout

| Path                              | What it is                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------ |
| `site/`                           | The Astro app — this is the code. See [`site/README.md`](site/README.md) for everything about it. |
| `design_handoff_campaign_site_v2/` | The design spec the site was built from. Reference only, not built or deployed.                  |
| `netlify.toml`                    | Build config and security headers. `base = "site"` points Netlify at the app.                    |
| `.github/workflows/ci.yml`        | Formatting, typecheck, and build on every PR.                                                     |

## Getting started

```bash
cd site && npm install && npm run dev
```

Node 22 (see `.nvmrc`). Then read [`site/README.md`](site/README.md) — it covers the design
token system, the content collections, and the forms.

## How we work on this

`main` is production. **Every push to `main` deploys to the live site automatically.**

Open a pull request rather than pushing to `main` directly. Netlify builds a **deploy
preview** for each PR at its own URL, so a change can be reviewed on a real page — on a
phone, without checking out the branch. For a site built to a tight visual spec, that
preview link is the actual review.

Before pushing:

```bash
cd site
npm run format   # or let your editor run Prettier on save
npm run check    # typecheck
```

CI runs both on the PR, plus a build.

### Don't deploy from the CLI

Netlify builds from Git. Running `netlify deploy` by hand publishes something that doesn't
correspond to any commit, which gets confusing quickly with more than one person pushing.

## Who owns what

- **Code** — components, styling, forms: anything under `site/src/`.
- **Campaign settings** — [`site/src/config.ts`](site/src/config.ts) holds the FPPC ID,
  payment processor URL, contribution limits, and contact details. These need the campaign
  treasurer, not a developer. Three are still unset and are listed at the top of
  [`site/README.md`](site/README.md).
- **Content** — `site/src/content/*.yaml` holds endorsers, supporters, events, and the
  platform. These can be edited directly in GitHub's web interface and will deploy on
  commit, so campaign staff can add an endorser without a local setup.

## Before the site is promoted publicly

The footer currently reads `FPPC ID# [add]` on every page. California requires that
disclaimer site-wide. Treat the current URL as staging until the committee ID is filled in
and the treasurer has confirmed the wording.
