# NJ Rework Jacket — Complete Store

Static gold and black store for NJ Rework Jacket, wholesale supplier of premium quality jackets. No build step and no server needed: open `index.html` in a browser, or serve the folder with any static host.

## Pages

| File | Page |
|---|---|
| `index.html` | Home — hero, trust badges (Genuine Leather / Durable & Strong / Premium Polyester / Top Quality), categories, featured jackets, wholesale enquiry CTA |
| `shop.html` | Shop — all products, search and category filter, category grid |
| `category.html?cat=<slug>` | Category page (products for one category) |
| `product.html?id=<id>` | Product detail — size, quantity, Add to Cart, WhatsApp Enquiry, related products |
| `cart.html` | Cart — update quantities, remove items, totals |
| `checkout.html` | Checkout / wholesale enquiry form — submits to a confirmation page |
| `confirmation.html` | Enquiry received confirmation |
| `about.html` | About NJ Rework Jacket and its categories |
| `contact.html` | Contact details and contact form |
| `admin.html` | Demo admin panel (see below) |

Shared files: `assets/style.css`, `assets/data.js` (starting catalogue and settings), `assets/app.js` (store logic), `assets/admin.js` (admin logic), `assets/logo.jpg` (logo as received).

## Catalogue

6 categories: Rework Jackets, Workwear Jackets, Leather Jackets, Denim Jackets, Bomber Jackets, Winter & Polyester Jackets — with 24 starting products (4 per category). Prices are starting catalogue prices in PKR and are editable in Admin.

## Admin instructions

Open `admin.html`. This is a local demo admin with no password gate — do not treat it as a secured backend.

- **Products:** use the Add / Edit Product form (name, category, price, stock status, colour, sizes, description), or Edit / Delete any row in the All Products table.
- **Categories:** use the Add / Edit Category form (name, slug, description), or Edit / Delete any row.
- **Settings:** the Settings form holds the site's single WhatsApp number setting plus the homepage hero title/text, About text and Contact text. Every WhatsApp button and number display on the site reads from that one setting — the number is not hardcoded on individual pages.
- **Enquiries:** checkout enquiries and contact messages submitted on this device are listed in Admin.
- **Reset:** "Reset to Defaults" restores the starting catalogue and settings.

How it works: Admin and the storefront share the same browser storage key (`nj_store_v1`). Save a change in Admin, then open any storefront page in the same browser — the change is already there (round-trip verified). Cart uses `nj_cart_v1`, enquiries use `nj_enquiries_v1`, contact messages use `nj_messages_v1`.

## Notes

- Product visuals are styled gold/black SVG panels with the NJ monogram — no third-party brand logos or photos are used as products.
- No reviews, ratings, sales counts, minimum-order figures, payment or delivery claims are shown anywhere, because none were provided.
- Footer credit "Crafted by ABIZ Global Services" appears on every page.
