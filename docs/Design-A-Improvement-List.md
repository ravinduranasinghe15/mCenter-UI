# Design A: what is done and what still needs improving

Date: 22 Dec 2026
Based on: `Design-Comparison-C-A-L.md` (section 5.2 and 10), `Design-C-Improvement-List.md` (the 53 items), `Hosted-Site-Audit-and-Improvement-Report.md` and `mCentre-Current-Site-Findings.md`.
Status: Rounds 1 to 5 were ported to A on 22 Dec 2026. Nothing is committed. This list shows what is covered and what is left.

Legend: **Done** = working in A. **Partial** = there but weaker than C. **Open** = not built.

---

## A. Features A was chosen for (keep and protect)
| Feature | Status | Note |
|---|---|---|
| Compare: tick-box, tray, compare page (4 products) | **Partial** | Works, but the card control is now a button and the tray is C's. A's own tick-box look is gone. |
| Grid/list toggle, remembered | Done | |
| Top utility bar | Done | Expanded with branch picker, phone, WhatsApp. |
| Countdown on featured deals | Done | Midnight countdown is a placeholder; tie it to a real campaign end date. |
| "Today only: Amazing Deals" header block | Done | Restored on 22 Dec 2026. Hidden below 1100px wide. |
| Browse Categories dropdown with counts and fly-outs | Done | |
| Category icon carousel | Done | |
| Search scoped to a category | Done | Suggestions respect the category. |
| "Recently Viewed" link in the blue bar | Done | Restored; opens a drawer of recently viewed products. |
| LKR / English switchers | Dropped | Dead links. Add back only if the business wants them. |

## B. A's weaknesses named in the comparison
1. **Header is three layers tall** (top bar, brand bar, blue bar, plus a promise strip now). Merge the promise strip into the top bar or collapse the header on scroll. **Open**
2. ~~No mobile menu drawer~~ Done: below 960px the menu button opens a drawer with category expanders and links.
3. ~~Top bar hidden on phones~~ Done: the drawer carries sign-in, the branch picker, track order, phone and WhatsApp.
4. **Dead links** (wishlist, top bar, footer): Done for wishlist, top bar and footer. Terms, Privacy and About now open a new About/terms/privacy page (wording marked "to be confirmed"). Done
5. ~~No true mega-menu panel~~ Done: Browse Categories opens a panel with all 11 categories, sub-types with counts, top brands and a best-deal tile; arrow keys work.
6. **Home is dense, not guided.** Add a "Help me choose" band and cut one promo row. **Partial**

## C. The 53-item list, mapped to A
### 1. Global
1 Utility bar, 2 Promise strip, 3 Branch selector, 4 Header icons with counts, 6 WhatsApp float, 7 Footer links and newsletter, 8 Cookie banner: **Done**.
5 Mobile header with category expanders: Done.
7 Footer: payment logos, social links and a "Choose" option in cookie settings: Done 22 Dec 2026 (payment badges for Visa, Mastercard, Amex and bank transfer and the four social icons are mCentre's own images from mcentre.lk, saved in designs/a/img/ui; the payment line is still marked to be confirmed; social links are mCentre's real Facebook, YouTube, TikTok and X pages; cookie banner has a Choose view with analytics and marketing switches).

### 2. Navigation and search
9 Mega-menu for all 11 categories: Done (toner reachable with brand links).
10 Search with typo tolerance, recent and popular searches, WhatsApp fallback: Done (dropdown and results page; arrow keys move through suggestions).
11 Rank real products ahead of accessories (for example "lapto"): Done.
12 Brands page A to Z: Done. Brand logos: Done 22 Dec 2026. 53 of 55 brands show the logo from mCentre's own site (saved in designs/a/img/brands); 2 without a logo keep a lettered tile.
13 Offers hub: Done. Installments, card offers and vouchers are placeholders until the business supplies terms.

### 3. Home
14 All 11 categories shown: Done. 15 Hero with pause and keyboard: Done (autoplay pause exists).
16 Real trust facts: Done. 17 Tabs: Done. 18 Service row: Done. 19 Business tile: Done. 20 Installment strip and brand row: Done (brand tiles with real logos).
21 Blog guides: **Open**.

### 4. Shop page
22 Attribute filters per category, 24 filter chips and mobile drawer, 25 richer cards, 27 grid/list, 28 compare, 29 wishlist: **Done**.
23 Toner finder by printer model: Done (derived from titles; no real compatibility data).
26 Extra sorts: "Best selling" Done (mCentre's Best Seller collection first). "Top rated" not built: every product on the live site shows 0 ratings, so there is nothing to sort on.
30 Branded image placeholder: **Partial**.

### 5. Product page
31 to 40: **Done** except: 35 gallery swipe on touch and watermark check **Open**; "Price on request" quote form Done.

### 6. Cart and checkout
41 to 45: **Done**. Express delivery stays removed. Mobile layout of cart and checkout: **not tested** in A.

### 7. Account and service pages
46 to 49: **Done** (demo only: nothing is sent, passwords not stored). Sunday branch hours unknown.

### 8. Quality
50 Accessibility: Done for drawers, labels, contrast; Keyboard walk of the finder Done 22 Dec 2026 (real key presses: open, Tab, Enter and Space on every step, Escape, focus returns; page behind is now inert and option groups are labelled). The category mega-menu was checked with scripted arrow keys only; a real-key pass is still open.
51 Responsive: 375px checked on all pages; 768px and dark mode checked on all 12 pages on 22 Dec 2026 (no overflow, no broken images, contrast fixed). Real touch-device testing still open.
52 Performance: lazy images Done; the CSS file is about 130 KB and could be trimmed.
53 Titles and breadcrumbs: Done.

---

## D. A-specific polish
1. ~~Home page has three h1s~~ Fixed: one h1, the other slides use h2.
2. Cards show Wish list and Compare buttons on every card, which makes them tall. Show them as icons, or only on hover for desktop.
3. Make A look different from C where they share page markup: product page, checkout and account still use C's layout in A's colours. Give them A's denser, boxier treatment.
4. Finder category photos looked blank in one check; confirm images load.
5. Stock text colour and small greys were darkened for contrast; dark mode re-checked on every page.

## E. Needs the business
Installment terms, card offers, returns and warranty steps, bank-transfer hold time, COD limit, VAT treatment, real branch stock, Sunday hours. These must stay "to be confirmed" until supplied.

---

## Suggested order
1. ~~Quick wins~~ Done on 22 Dec 2026.
2. ~~Mobile~~ Done on 22 Dec 2026 (drawer, branch picker, sign-in). Header is two rows (116px) on phones; a sticky or collapsing header is still open (B1).
3. **Navigation:** mega-menu and search (typo repair, relevance ranking, recent searches, WhatsApp fallback) Done on 22 Dec 2026.
4. **Make A distinct:** product, checkout and account pages restyled (D3) Done on 22 Dec 2026 (bordered panels with blue top rule, underline tabs, blue step badges, red price). Cards tidied (D2) Done: Wish list, Compare and Quick view are icon buttons over the photo; list view repaired.
5. **Polish:** sorts and brand marks Done on 22 Dec 2026; keyboard walk of the finder Done. Footer extras Done.
