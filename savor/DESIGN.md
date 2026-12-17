# Kernel design system

## Brand overview

Kernel makes high-protein granola from eight whole ingredients: jumbo rolled oats, almonds, hemp, pumpkin, sunflower and chia seeds, date syrup and coconut oil. The first product is Daily Blend Granola, 350g, currently in pre-launch (coming soon, waitlist only). The audience is men who train: office jobs, but in the gym before work, racing Hyrox, or in the mountains at the weekend. They read the back of the box. The store should sit between a modern supplement brand (AG1, IM8, Puresport, Neutonic) and a whole-food company, with the restraint of The North Face and Arc'teryx: bold colour fields, confident type, honest food.

## Design thesis

Fuel spec meets trailhead: a quiet, technical canvas where the food and the outdoors do the talking.

Influences, mixed deliberately: AG1, IM8, Puresport and Neutonic for saturated brand-colour fields and punchy numbers; Arc'teryx and The North Face for restraint, landscape and spec-sheet clarity; a whole-food company for appetite in the photography. Everything stays inside the Kernel brand palette and assets: colour pops through bold, high-contrast use of olive, ink, sand and mist, never through added colours.

## Colors

All colors live in the theme's color schemes (`config/settings_data.json`). Components use the scheme tokens (`--color-foreground`, `--color-primary`, button tokens), never raw hex.

**Palette (17 December 2026): black, white, grey and green only.** Sand and off-white are retired.

| Name | Value | Role |
| --- | --- | --- |
| Black | `#000000` | Dark grounds (scheme-1) |
| Ink | `#1F1F1D` | Text on light grounds, charcoal ground (scheme-4), primary buttons on light |
| Green | `#16683A` | Brand accent, links, highlight grounds (scheme-3), accent word on light grounds |
| Grey | `#E6E6E6` | Grey ground (scheme-2), buttons and accent word on black and green grounds |
| White | `#FFFFFF` | Page ground (scheme-5 and scheme-8), text on dark grounds, cards |

| Scheme | Ground | Use |
| --- | --- | --- |
| `scheme-1` | Mist | Default page, product page, ingredient ledger; olive primary buttons |
| `scheme-2` | Sand | Big numbers (olive on sand), food stories |
| `scheme-3` | Olive, mist headings | Product spotlight, closing waitlist, coming-soon badges |
| `scheme-4` | Ink | Training day strip, footer, sold-out badges |
| `scheme-5` | White | Product cards, popovers, quick add |
| `scheme-6` | Transparent, mist text | Over dark photography (hero, manifesto band) |
| `scheme-7` | Transparent, ink text | Over light photography |

Adjacent sections never share a ground. Text contrast is at least 4.5:1 in every scheme.

## Typography

| Role | Family | Setting |
| --- | --- | --- |
| Display (h1–h3, big numbers) | Instrument Serif 400 | `type_heading_font`, tight leading, tight tracking, sentence case |
| Subheading (h4–h5) | Neue Haas Unica 500 | `type_subheading_font` |
| Body | Neue Haas Unica 400, 16px | `type_body_font` |
| Accent (h6 labels, buttons, badges, prices while coming soon) | IBM Plex Mono 400, uppercase, loose tracking | `type_accent_font` |

Scale: h1 120, h2 56, h3 40, h4 20, h5 16, h6 12 (mono caps). Big stat numbers use custom text at 11.5rem in the display serif. No italics, no bold display weights: hierarchy comes from size, color and the serif/mono contrast. Serif falls back to serif, mono to monospace.

## Spacing and composition

- Page width: `wide`. Sections pad 96px top and bottom (100 for full-bleed calls to action).
- Gaps: 64px between columns, 20–24px inside content stacks, 8–12px inside cards.
- Corners: square images and cards (0). Buttons, inputs and pills fully rounded, echoing the arc mark.
- No drop shadows. Separation comes from grounds, 1px hairlines at 20% opacity and dividers.
- Photography is full-bleed or large: hero full screen, manifesto band large, lifestyle cards portrait 4:5.
- Photography direction: men training (assault bike, barbell, ropes), mountains and snow, and close food shots on linen. Moody gym light and big landscapes, never studio wellness.

## Components

- **Primary button**: pill, mono uppercase label, ink on light grounds, sand on olive and ink grounds, hover shifts to olive or mist.
- **Secondary button**: pill outline in the text color, fills on hover.
- **Product block** (`sections/kernel-product.liquid`): the one ecommerce buy box, used as the product page's main section and directly under the homepage hero. Swipeable 4:5 gallery with thumbnails, mono label, serif title, coming-soon badge or price, description, key benefits with check icons, a bordered spec row (Protein, Fibre, Ingredients, Additives), size, waitlist or add to cart, and detail dropdowns.
- **Ingredient ledger**: rows of subheading name and mono benefit separated by hairline dividers.
- **Product card**: white card, square image, "Coming soon" badge on olive while the product is tagged `coming-soon`.
- **Waitlist form**: pill input with a primary pill button. On the product page it replaces the buy buttons while the product carries the `coming-soon` tag, and tags signups `waitlist` plus the product handle.
- **Header**: transparent over the homepage hero with the off-white logo, solid mist elsewhere with the black logo; mono uppercase nav.
- **Footer**: ink ground, off-white logo, one menu, waitlist signup.

## Dos and don'ts

- Do let photography and the product carry the page; use the contour pattern and arc mark sparingly as texture.
- Do keep copy short, factual and checkable against the ingredient list.
- Do keep every headline, image and link as its own editable block.
- Don't publish nutrition figures until the final spec sheet is confirmed.
- Don't add eyebrow labels unless they carry real information (status, time of day, size).
- Don't use italics, gradients on buttons or decorative shapes.
- Don't show a price or buy button while the product is coming soon: the `coming-soon` tag controls both.

## Motion philosophy

Quiet and physical. Buttons compress slightly on press (scale 0.97, 120ms, `cubic-bezier(0.16, 1, 0.3, 1)`); imagery zooms subtly on card hover. Nothing animates for visitors who prefer reduced motion.

## Dark storefront (current)

The storefront now runs dark, after David Protein, with the Puresport buy box and page structure.

- **scheme-1** is the base: Ink `#1F1F1D` ground, Mist `#F5F5F3` text, Sand accent, Mist pill buttons with Ink text (Sand on hover).
- **scheme-2** (Sand) is kept for the scrolling ticker strip; **scheme-3** (Olive) for the announcement bar, philosophy band, numbers band and waitlist close; **scheme-5** (White) for review cards.
- The theme logo is the off-white primary logo; the black logo is the inverse. The footer repeats the logo oversized at low opacity.
- Nutrition claims: "Source of protein" and "High fibre" (not "high protein"). Product titles are uppercase bold sans; headings stay Instrument Serif with one italic accent word.
- The light version is preserved as the unpublished theme "Kernel Savor (light version)".
- Photography: Unsplash licence placeholders in `brand/photos/`, to be replaced by Kernel's own shoot.

## Colour, type and motion system (current)

Supersedes the colour and typography tables above where they differ.

- **Grounds** (all from the brand palette, no new colours): `scheme-1` Black `#000000` base; `scheme-2` Sand with black headings and olive accents; `scheme-3` Olive with sand buttons; `scheme-4` Charcoal `#1F1F1D`; `scheme-5` White cards; `scheme-6` over photography. Sections alternate black, sand and olive so no two neighbours share a ground. Primary buttons are sand on black and olive, black on sand.
- **Type**: Instrument Serif 400 for every heading, product title, price and big number; Instrument Sans for everything else at two weights (400 text, 500 emphasis). One label style: 12px, 500, uppercase, 0.1em tracking. No italics, no bold, no mono.
- **Accent word**: an `<em>` in a heading is set on a block of the scheme's primary colour (sand on black and olive, olive on sand). Mark it in the theme editor by italicising the word.
- **Motion** (`assets/kernel-motion.js`, settings under Theme settings > Animations): headings rise word by word and the accent block sweeps in; text, cards and rows fade up in a short stagger; large photos settle from a slight zoom; big numbers count up; full-width background photos drift (parallax). Off in the theme editor and for visitors who prefer reduced motion.

## Proof, comparison and buying (current)

- **kernel-label-compare**: Kernel's ingredient list (count computed from the list) beside a bordered card of what typical UK protein granolas add, shown struck through. Source: the ingredient lists of four protein granolas on Ocado, December 2026 (Lizi's 20, Myprotein 15, Surreal 18, FUEL10K 23). Keep that evidence on file; update the range if those products change.
- **kernel-proof**: promise row (icon, serif title, one sentence), optional tester cards (only real people, in their own words) and the first-bag guarantee panel on the primary colour. The guarantee wording must match the refund policy.
- **kernel-product, after launch**: pack tiles (pack blocks; the discount shown is display only and needs a matching automatic discount), subscribe-and-save and one-time cards when the product has selling plans, otherwise a single one-time card, then a full-width button with the live total and a guarantee line. Preview with `?view=launch-preview` on the product URL.
