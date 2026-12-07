# NJ Rework Jacket — Complete Store (R2)

Static gold and black store for NJ Rework Jacket, wholesale supplier of premium quality jackets. No build step and no server needed: open `index.html` in a browser, or serve the folder with any static host.

## Pages (19 storefront + Admin + 404 = 21 HTML files)

Home (hero slider, categories, featured, products + View All, quality badges, rework highlight, new arrivals, leather and winter spotlights, wholesale CTA, gallery strip, FAQ teaser, enquiry CTA), Shop (filters, sort, search), Category, Product Detail (gallery, SKU, stock, share, related, recently viewed), Cart, Checkout (3 payment options), Thank You (`confirmation.html`), About, Contact, Wholesale / Bulk Orders, Our Process, Quality & Materials, Size Guide, Jacket Care Guide, Gallery / Lookbook, FAQ, Wishlist, Privacy Policy, Terms, Admin, and a branded 404 page.

## Pictures

Real generated product photography throughout: 24 product pictures (one per product), 4 hero slider pictures, 8 detail/texture pictures — 36 images in `assets/img/`, each product gallery has 3 pictures. All pictures were checked for third-party logos/text (none) and re-encoded to strip metadata. Admin can replace any picture by path/URL or upload.

## Payments at checkout (Admin-controlled)

1. **Cash on Delivery** — completes to the Thank You page with an order number.
2. **Bank Transfer** — bank details shown from Admin Settings (DUMMY placeholders — replace them there), with a Copy button for the account number and receipt upload; the receipt is saved on the order record and visible in Admin.
3. **Order via WhatsApp** — builds the order message and opens WhatsApp to the store's single WhatsApp setting; the order is also recorded in Admin.

Each option has an ON/OFF toggle in Admin Settings; OFF removes it from checkout and from the footer payment note. Orders appear in Admin under Orders / Enquiries with an editable status (New / Confirmed / Delivered / Cancelled).

## Single settings

The WhatsApp number and the email address each live in ONE Admin setting used across the whole store. Email shows "Email: to be confirmed" until an address is set in Admin. Delivery charges/times are an editable note ("confirmed on order") — nothing is invented.

## Admin instructions

Open `admin.html`. Local demo admin, no password. Manage: products (incl. SKU, material, pictures + gallery, New/Featured flags), categories (incl. tile/banner pictures), homepage slider slides, gallery items, FAQs, site settings (announcement, WhatsApp, email, about/contact text, wholesale terms, delivery note, dummy bank details, payment toggles), orders/enquiries with statuses and receipts, contact messages and newsletter signups. Admin and storefront share the same browser storage (`nj_store_v1`), so edits show on the storefront immediately (round-trip tested).

## Notes

- No reviews, ratings, sold counts, MOQ, discount tiers, export or dealer claims anywhere — none were provided.
- Footer credit "Crafted by ABIZ Global Services" appears on every page.
- Helper scripts used to build this round (image cropping, page generation, Playwright tests) are kept outside this folder in `../work-r2/`.
