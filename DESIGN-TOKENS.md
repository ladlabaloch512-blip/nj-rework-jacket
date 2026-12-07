# NJ Rework Jacket - Design Tokens (Rule 71)

Named direction: **Dense premium trade catalogue in black and gold** - a wholesale jacket store that reads like a trade counter: flat black surfaces, gold only where it means action or brand, serif display type, pictures doing the selling.

## Colours
- `--black` #0B0B0B - page background
- `--surface` #131313 / #171410 - raised flat surfaces (warm-tinted neutrals, never pure library grey)
- `--gold` #C9A227 - primary action (buttons)
- `--gold-bright` #D4AF37 - brand highlights, prices, links
- `--cream` #F3EAD0 - body text on black (contrast 16.4:1)
- `--muted` #CFC7AB - secondary text on black (contrast 11.6:1); smallest text token `--sku` #A99F7D (7.4:1)

One accent only: gold. Colour means action or brand, never decoration.

## Type
- Pairing: Georgia (serif, headings and body display) with Arial (sans, UI labels, nav, forms, buttons) - deliberate serif/sans contrast.
- Scale: body 16px / line-height 1.6; card name 15-17px; product price 17px (cards) / 24px (detail); H1 34-40px desktop, 26-34px mobile (clamped by breakpoints); section H2 26-30px.
- All-caps is reserved for the brand tagline and category labels on cards, nowhere else as decoration.

## Spacing
- Scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 px. Section padding 48px desktop, 28px mobile. Card grid gap 24px desktop, 20px x 12px mobile.

## Radius (scales with element size - Rule 10/28)
- Pictures and cards: 0 (sharp, trade feel) - the store deliberately uses square picture edges.
- Small round elements only where the shape is the meaning: logo mark and count badges 50%, WhatsApp float pill 40px, slider dots 50%.
- No single radius is applied across different element sizes.

## Shadow rule
- Shadows are rare: only the drawer, dropdown menus, modal/lightbox and the WhatsApp float carry one, because they float above the page. Cards and sections carry none; separation is by surface colour change, spacing and typography.

## Motion
- Transitions 200-320ms, only where they explain a change (drawer slide, slider fade, hover lift). No scroll-reveal. `prefers-reduced-motion: reduce` stops transitions/animations and slider auto-advance; content and slider navigation stay fully usable.
