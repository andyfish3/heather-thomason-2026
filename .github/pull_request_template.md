## What changed

<!-- One or two lines. Link the issue or conversation if there is one. -->

## Preview

<!-- Netlify posts a deploy preview link on this PR once it builds.
     Check the change there before requesting review — that link is the review. -->

- [ ] Checked the deploy preview on desktop **and** at mobile width
- [ ] `npm run format` and `npm run check` pass locally

## If this touched styling

- [ ] No small text uses `#FF5A33` on a light background (fill color only —
      small accent text is `#B33A18`, or `#FF8B6E` on pine). The palette was
      contrast-audited; see `site/README.md`.
- [ ] The sticky header still sticks (adding `overflow-x` to `body` breaks it)

## If this touched content

- [ ] New entries in `site/src/content/*.yaml` have an `order:` value —
      without one they sort alphabetically and jump position on the page
