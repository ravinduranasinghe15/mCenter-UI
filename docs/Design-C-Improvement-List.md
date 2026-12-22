# Design C: what to add and implement

Date: 22 Dec 2026
Based on: the hosted-site audit (`Hosted-Site-Audit-and-Improvement-Report.md`), the current mcentre.lk findings (`mCentre-Current-Site-Findings.md`), and the C/A/L comparison (`Design-Comparison-C-A-L.md`).
Status: **list only, nothing implemented yet.**

## What C has now
- Home page: hero, bento category tiles, best sellers, a band, deals and brands.
- A 4-column mega-menu and a "Help me choose" finder.
- Shop page with a basic filter set and 6 sorts.
- Product page, cart drawer and a 4-step checkout.

## What C lacks
Compare, wishlist, grid/list view, attribute filters, reviews, installment pricing, branch features, and working sign-in and account pages (the links are dead).

---

## 1. Global (header and footer)
1. **Utility bar:** phone 011 470 0210, WhatsApp, Track order, Find a branch.
2. **Promise strip:** island-wide delivery, free branch pickup, genuine warranty, installments. Wording needs the business to confirm.
3. **Branch selector:** one of 10 branches, remembered, and used for pickup timing and stock on product pages.
4. **Header icons:** working Account (signed-in state), Wishlist with count, Compare with count, and a Cart count that is correct on every page.
5. **Mobile header:** a full-width search field and a category menu with expanders.
6. **Floating WhatsApp button** on all pages.
7. **Footer:** Track order, Branches, Warranty, Returns, Delivery Policy, FAQ, Contact, a newsletter signup with consent text, payment logos, social links and a cookie-settings link.
8. **Cookie banner** with "Accept all", "Necessary only" and "Choose".

## 2. Navigation and search
9. **Extend the mega-menu to all 11 categories:** sub-categories with counts, a "Shop by brand" column and a promo tile. Toner (121 items) must be reachable from it.
10. **Search overlay with suggestions:** category and brand chips, product thumbnails, price, and "See all N results". Add typo tolerance, recent and popular searches, and a "No match, ask us on WhatsApp" state.
11. **Make search rank real products first.** On the hosted site, "lapto" shows stands before laptops.
12. **Brands page (A to Z):** about 46 brands with logos and counts.
13. **Offers hub:** card offers, installments, deals and vouchers, with proper empty states. This replaces a campaign-specific "On sale" link.

## 3. Home page
14. Show **all 11 categories** in the bento tiles, not just trendy ones.
15. Campaign-driven hero slides with a Pause button and keyboard support.
16. Replace the fake-looking stats with **real trust facts:** 10 branches, island-wide delivery, warranty cover.
17. Best sellers, new arrivals and on-sale as **tabs**.
18. A "How can we help" **service row:** track order, find a branch, request a quote, warranty.
19. A **business tile** for POS, photocopiers, kiosks and quotes.
20. An installment and card-offer strip, and 10 to 12 brand logos with "View all brands".
21. The 3 latest blog guides.

## 4. Shop (listing) page
22. **Attribute filters per category.** This is the biggest gap in C.
    - Laptops: processor, RAM, storage, screen size, graphics, OS, warranty.
    - Printers: print technology, function.
    - Toner: colour, compatible printer.
    - Monitors: size, panel, refresh rate.
    - Air conditioners: BTU, inverter.
    - POS: type.
23. **Toner finder by printer model**, built on C's existing "Help me choose" finder, plus a "Compatible with" line on cards.
24. **Applied-filter chips** with "Clear all", a price slider with the real range, and a mobile Filters drawer.
25. **Product cards:** brand, 2 to 3 key specs, stock label, rating stars, "New" and discount badges, and quick buttons for wishlist, compare and add to cart.
26. **Sorts:** add "Best selling", "Biggest discount" and "Top rated" to the current 6.
27. **Grid/list toggle**, and "Load more" on mobile.
28. **Compare:** a floating tray of up to 4 products, a compare page with a spec table that highlights differences, and persistence across pages.
29. **Wishlist:** heart on cards, a drawer or page, saved in local storage and in the account once signed in.
30. A **branded image placeholder** and proper loading skeletons.

## 5. Product page
31. **Reviews and ratings:** stars under the title, a Reviews tab, "Write a review" and rating breakdown.
32. **Installment price** near the price ("From Rs. X per month, 12 or 24 months") with a "See plans" link.
33. **Stock and pickup:** "In stock / Only 1 item left / To be arrived", **Notify me** for out-of-stock items, and "In stock at [branch]" with pickup timing.
34. **Delivery estimator by district** with the charge and date, and a warranty line linking to the terms.
35. **Gallery:** zoom, lightbox and swipe, with no watermark text on photos.
36. **Key features** (4 to 6 bullets) above the fold, and a grouped spec table.
37. Tabs: Description, Specs, Reviews, Delivery and returns, Warranty.
38. **Cross-sell:** frequently bought together, compatible toner for printers, accessories, same-brand items and recently viewed.
39. **Sticky add-to-cart bar on mobile.** Also add Share (WhatsApp, Facebook, copy link) and a "Price on request" quote form.
40. Fix wording such as "Only 1 Items left" (plural rules).

## 6. Cart and checkout
41. **Cart drawer:** a free-pickup message, 2 suggested add-ons, "Save for later", and a delivery or pickup estimator.
42. **Cart page:** an estimator that shows the delivery charge by district, or free pickup, before checkout. Show VAT included, a promo code box with the savings shown clearly, and a "Sign in or checkout as guest" choice.
43. **Reduced checkout header:** logo, secure-checkout label and a help phone number only.
44. **Checkout form:**
    - Fields: Sri Lankan districts, +94 phone hint, optional company, and a VAT invoice option for business.
    - Delivery: home delivery or branch pickup, with a branch picker.
    - Payment: card, bank transfer (with the hold time) and cash on delivery (with the limit).
    - Review step: a clear summary and a terms checkbox.
    - Confirmation page: order number, what happens next, and the track-order link.
45. A **trust panel** at checkout: secure payment, returns, call 011 470 0210.

## 7. Account, help and service pages
46. **Account:** a sign-in and create-account page (with show/hide password and forgot password) and a signed-in area with orders, saved addresses and a guest-order merge. This replaces the dead "Sign in" link.
47. **Track order page** (order number and email).
48. **Branches page:** 10 cards with address, hours, Call, WhatsApp and Directions, plus a map, an "Open now" label and a "nearest branch" button.
49. **FAQ** (searchable), **Warranty**, **Returns**, **Delivery Policy** (consistent with checkout), **Contact** (role-based lines), **Quote request** and **404** pages.

## 8. Quality
50. **Accessibility:** skip link, focus states, labelled controls, keyboard operation of the mega-menu and finder, and colour contrast.
51. **Responsive checks** at 375, 768 and 1280px, with no horizontal scroll.
52. **Performance:** lazy-loaded and compressed images.
53. **Page titles and breadcrumbs** on every page.

---

## Suggested build order
1. **Round 1, shop essentials:** global header and footer (items 1 to 8), attribute filters, cards, compare, wishlist, and a working account page.
2. **Round 2, product page:** reviews, installments, stock, notify-me and the delivery estimator, then cross-sell.
3. **Round 3, cart and checkout:** estimator, branch picker, payment options, confirmation.
4. **Round 4, content:** home refresh, brands, offers, branches, help pages, toner finder.
5. **Round 5, polish:** accessibility, responsive and performance passes.

## Notes
- C is a static prototype, so anything that needs real data is mocked: reviews, installment amounts, branch stock, delivery charges and accounts.
- Open business questions (installment provider and terms, card offers, branch stock source, delivery charge rules, cash-on-delivery limit, returns and warranty wording) are listed in section 9 of the hosted-site audit report.
- Items marked "wording needs the business to confirm" must not go live with invented promises.
