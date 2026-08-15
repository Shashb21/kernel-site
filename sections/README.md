# Kernel sections

Every section here is fully customiser-editable via `{% schema %}` — text,
images, links and repeatable content all live in Shopify settings/blocks, not
in the Liquid. `kernel-hero.liquid`, `kernel-claim-strip.liquid` and
`kernel-comparison.liquid` are the three sections handed off as the pattern to
match (schema shape, block structure, naming, inline design tokens with no
shared stylesheet); every other section here follows that same pattern.

Design tokens, copy and behaviour are sourced from the Kernel Shopify design
handoff (`Kernel Shopify Site.dc.html`, `SHOPIFY-NOTES.md`). Colours are kept
as hardcoded hex values in each section, matching the three pattern sections,
rather than exposed as colour settings — the palette is fixed brand identity,
not a per-section choice.

## Homepage, top to bottom

1. `kernel-announcement-bar.liquid`
2. `kernel-header.liquid`
3. `kernel-hero.liquid`
4. `kernel-claim-strip.liquid`
5. `kernel-product.liquid` (image height 520px, heading 86px)
6. `kernel-ingredient-grid.liquid`
7. `kernel-comparison.liquid`
8. `kernel-nutrition.liquid`
9. `kernel-faq.liquid`
10. `kernel-journal.liquid`
11. `kernel-footer.liquid`

Grounds alternate deliberately (ink → bone → deep forest → ink → bone → sage →
bone → deep forest → bone → sage → ink). Re-check this whenever a section is
added, removed or reordered.

## Product page

Same `kernel-product.liquid` section, a second instance with `image_height`
640px, `heading_size` 96px and `show_claims_row` on, followed by
`kernel-claim-strip.liquid` again, then `kernel-pdp-ledger.liquid` (the
ingredient-percentage ledger beside the nutrition card; the card's
`card_offset` setting aligns it to the first ledger row rather than the
heading, per source fidelity).

## Why real food page

1. `kernel-why-hero.liquid` — deep forest opening line
2. `kernel-why-beats.liquid` — theory / test / result, three blocks
3. `kernel-why-trial-chart.liquid` — CARET trial bar chart
4. `kernel-why-almond-pair.liquid` — the two stat cards and the payoff line
5. `kernel-why-closing.liquid` — sage closing band, CTA, source note

All five scroll-reveal and are skipped entirely under
`prefers-reduced-motion: reduce` (content renders visible from first paint,
no scroll listener attached), per the accessibility requirement in
`SHOPIFY-NOTES.md`.

## About page

`kernel-about-story.liquid` — eyebrow, headline, repeatable story paragraphs,
closing quote, founder portrait.

## Journal / blog

`kernel-blog-intro.liquid` on the blog template (headline, intro, article
grid) and `kernel-journal.liquid` for the homepage's three-card teaser. Both
take a real Shopify `article` reference per card, with manual tag/title/dek/
image fields as a fallback for placeholder cards before articles are written.

## Needs an app, not code

Unchanged from the design handoff: subscriptions render from the product's
real `selling_plan_groups` (so they're blank until a subscriptions app is
installed), the cart drawer should be the theme's own, and reviews aren't
covered here.
