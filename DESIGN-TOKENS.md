# NJ Rework Jacket - Design Tokens (Rule 71)

Named direction: **Dense premium trade catalogue in black and gold** - a wholesale jacket store that reads like a trade counter: flat black surfaces, gold only where it means action or brand, serif display type, pictures doing the selling.

## Colours
- `--black` #0B0B0B - page background
- `--surface` #131313 / #171410 - raised flat surfaces (warm-tinted neutrals, never pure library grey)
- `--gold` #D4AF37 - THE single accent: primary action (buttons), brand highlights, prices, links, focus ring
- `--gold-hover` #C9A227 - survives ONLY as the hover state of the primary gold button; used for nothing else
- `--cream` #F3EAD0 - body text on black (contrast 16.4:1)
- `--muted` #CFC7AB - secondary text on black (contrast 11.6:1); smallest text token `--sku` #A99F7D (7.4:1)

One accent only: gold #D4AF37. Colour means action or brand, never decoration.

## Type
- Pairing: Georgia (serif) for headings, brand name, prices and step numbers; Arial (sans) for body text, UI labels, nav, forms and buttons. The CSS body face is Arial; headings render Georgia (verified in the R4 pass).
- Fluid scale (clamp, one scale site-wide): body 16px / line-height 1.6; H1 clamp(28px, 4.5vw, 40px); H2 clamp(22px, 3vw, 30px); H3 clamp(18px, 2vw, 21px); hero headline clamp(24px, 6vw, 44px); card name 15-17px; product price 17px (cards) / 24px (detail); card meta and stock/SKU lines minimum 13px; muted body copy 15px.
- All-caps is reserved for the topbar announcement, the brand tagline, card category labels, the drawer menu label and the Out of Stock status overlay, nowhere else as decoration.

## Spacing
- Scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 px. Section padding 48px desktop, 28px mobile. Card grid gap 24px desktop, 20px x 12px mobile.

## Radius (scales with element size - Rule 10/28)
- Pictures and cards: 0 (sharp, trade feel) - the store deliberately uses square picture edges.
- Small round elements only where the shape is the meaning: logo mark and count badges 50%, slider arrows and dots 50%. The WhatsApp float is square (radius 0) like the rest of the system.
- No single radius is applied across different element sizes.

## Shadow rule
- Shadows are rare: only the drawer, dropdown menus, modal/lightbox and the WhatsApp float carry one, because they float above the page. Cards and sections carry none; separation is by surface colour change, spacing and typography.

## Motion
- Only two motions exist: the hero slider fade (300ms) and the drawer slide (300ms). Everything else is colour-only transitions (link/button colour, card image crossfade on hover) or no transition. No hover lifts, no image zooms, no scroll-reveal. `prefers-reduced-motion: reduce` stops transitions/animations and slider auto-advance; content and slider navigation stay fully usable.

## Focus
- One focus token site-wide: `:focus-visible` outline 2px solid #D4AF37 with 2px offset.

## Tap targets
- Every interactive element carries a 44px minimum hit area (padding or min-height/min-width); glyphs inside may stay smaller.
