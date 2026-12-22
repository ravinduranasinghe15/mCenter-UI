# mCentre shortlisted designs C, A and L: analysis and comparison report

Project: Metropolitan / mCentre e-commerce UI
Date: 22 Dec 2026
Benchmark: Officeworks (officeworks.com.au), see `Officeworks-Reference-Site-Research.md`
Designs analysed: **C** (soft bento, "Help me choose"), **A** (bright, dense, promo-led), **L** (marketplace template)

---

## 1. Summary

| | Design C | Design A | Design L |
|---|---|---|---|
| One-line character | Modern, rounded, guided shopping | Dense, feature-rich retail with a compare tool | Familiar marketplace layout with a sidebar menu |
| Score vs Officeworks (of 33) | **22** | **21** | **21** |
| Best at | Multi-column mega-menu, guided product finder, filters | Compare tool, grid/list toggle, top utility bar | Wishlist, category flyout, utility bar, sidebar nav |
| Weakest at | No grid/list toggle, no compare, dead "Sign in" | Dead links, tall 3-layer header, no mobile menu drawer | Generic look, no mega-menu panel, no promo banners |
| Toolbar status | Shown | Shown | Parked (disabled) |

**Status note, 22 Dec 2026:** the tables below record the three designs as first scanned. All three have been rebuilt since, so many cells are out of date. Design L in particular was rebuilt on the same engine as A (rounds 1 and 2), and now differs from its first scan as follows. These changes were checked in L's code and in the browser.

| Item | L at first scan | L now |
|---|---|---|
| AI assistant | No | "Ask us" helper (rule-based) plus "Help me choose" |
| Account | Icon only (dead link) | Account page with sign in, create account and order tracking (demo, nothing is sent) |
| Compare | No | Yes (tick-box, tray and compare page) |
| Guided finder | No | Yes (category, budget, brand) |
| Category menu | Sidebar flyout | Two-pane "All Category" menu, plus the sidebar on the home page |
| Branches | "Find a Store" jumps to footer | Branches page with a branch picker in the top bar |
| Attribute filters (processor, RAM, screen) | No | Yes |
| Pickup vs delivery timing on the product page | No | Yes |
| Reviews tab, notify me, indicative instalment line | No | Yes (demo, nothing is sent; instalment figures are marked "to be confirmed") |
| Sticky add-to-cart bar, related and recently viewed rails | No / related only | Yes |
| Guest checkout choice | No | Yes (guest, or sign in for saved addresses) |
| Express delivery | "Express only for Colombo" | Removed (not in mCentre's delivery policy) |
| Extra pages | None | Offers, Brands, Help centre, Legal, Ink and toner finder, 404 |
| Visual identity (product, checkout, account) | Generic | Own look: black tab and step bars, red active states, square panels |
| Phone, tablet and dark mode | Not checked | All 13 pages checked at 375px and 768px in light and dark |

Designs C and A have also changed a great deal (rounds 1 to 5 for C, and the A work since). Their cells in the tables below have **not** been re-checked, and the scores in the table above are the first-scan scores. Re-scoring all three designs is a separate job.

**Recommendation:** use **C as the base design**, and bring in **A's compare tool and grid/list toggle** and **L's wishlist drawer**.

**Re-scoped for mCentre (sections 7 to 10):** sections 3 to 6 compare the designs with Officeworks. After reviewing the current mcentre.lk site, many Officeworks features turned out to be irrelevant (print services, 2-hour delivery, membership, Business/Education stores and more). Sections 7 to 10 replace the earlier gap list with what mCentre actually needs. The main finding is that **none of the three designs has parity with the current mcentre.lk** (attribute filters, notify me, reviews, installment pricing, branch page), so those come first.

**Not covered yet:** the hosted site (`mcentre.techneura.ai`) has not been analysed. That comparison is the next step (section 10).

---

## 2. How this was assessed

- All three designs were copied into this project and run on a local server.
- **Checked in the browser:** home page (desktop and phone width), category listing, product page, category menus, cart drawer, checkout page, and C's finder. Nothing was submitted.
- **Checked in code:** the remaining features (filters, sort, compare, wishlist, accessibility, dark mode, dead links), which were read from the source files.
- Scores use the same 0-3 scale as the earlier 14-design scan (0 absent, 1 basic, 2 good, 3 strong/matches Officeworks).

**Limits to keep in mind**
- Many product photos appear blank in this environment (they are remote images from the live mcentre.lk site and did not load). Layout judgements are unaffected, but the real look needs a check with images.
- Delivery fees, payment methods, and several links are placeholders in all three, labelled "Prototype: no order is sent".
- All three open in dark theme here. Each has a light/dark toggle, and light mode was not reviewed in detail.

---

## 3. Feature matrix (against Officeworks)

*Note: this matrix compares each design with Officeworks as originally requested. Not every Officeworks feature is needed for mCentre; see sections 7 and 8 for the re-scoped view.*

Key: **Yes** = present and working, **Partial** = present but limited, **No** = not present.

### 3.1 Header and navigation

| Feature | Officeworks | C | A | L |
|---|---|---|---|---|
| Wide search with live suggestions | Yes | Yes | Yes | Yes |
| Search scoped by category | No | No | Yes (dropdown) | Yes (dropdown) |
| AI assistant | Yes ("Ask Ollie") | Yes, added 22 Dec 2026: "Ask us" chat that answers from the catalogue and hands over to WhatsApp (rule-based, not a language model), plus "Help me choose" | Same as C | Same as C (added 22 Dec 2026), plus "Help me choose" |
| Top utility bar (store, tracking, currency) | No (strip below header) | No | Yes (Find a Store, Order Tracking, LKR/English) | Yes (island-wide delivery, LKR/English, Find a Store) |
| Store / location / shopping-method drawer | Yes | No | No | No |
| Login / account | Yes | Button only (dead link) | No account icon | Icon only (dead link) |
| Wishlist in header | Yes (lists) | No | Heart only (dead link) | **Yes, working drawer** |
| Cart with count / total | Yes | Count | Count and total | Count |
| Compare in header | No | No | Yes (counter) | No |
| Main nav items | 12 | 3 links + category row (7) | 5 links | 5 links + Biggest Discounts |
| Multi-column mega-menu | Yes | **Yes (4 columns, all sub-categories, counts)** | Partial (single list with fly-outs) | Partial (sidebar flyout with counts) |
| Promo tile inside menu | Yes | No | No | No |
| Persistent promise strip | Yes | No | No | Partial (one line: island-wide delivery) |
| Header height / density | Medium | Compact, two rows | Tall: three layers | Medium: utility bar plus two rows |

### 3.2 Home page

| Feature | Officeworks | C | A | L |
|---|---|---|---|---|
| Category shortcut tiles | Yes | Yes (bento tiles and chips) | Yes (icon carousel) | Yes ("Our Category" row and sidebar) |
| Hero carousel with controls | Yes | Yes (3 slides, pause) | Yes (3 slides, arrows, dots, pause) | Yes (3 slides, dots) |
| Side-by-side promo banners | Yes | Yes (Black Friday, Printers) | Yes (3 promo cards, banners) | Yes (2 banners) |
| Deals with countdown | Partial | No | **Yes** | No |
| Service row (track, collect, returns) | Yes | No | No | No |
| Newsletter sign-up | Yes | Footer only | No | Footer |
| Footer columns | 6 | 4 | 4 | 4 |
| Catalogue facts strip (counts) | No | No | No | Yes (458 products, 229 in stock...) |

### 3.3 Listing page

| Feature | Officeworks | C | A | L |
|---|---|---|---|---|
| Category tree with counts | Yes | Yes | Yes | Yes |
| Price bands plus min/max | Yes | Yes | Yes | Yes |
| Brand filter with search | Yes | Yes | Yes | Yes |
| In stock / on sale toggles | Yes (availability) | Yes | Yes | Yes |
| Removable filter chips | Yes | Yes | Yes | Yes |
| Sort options | 7 | 6 | 6 | 6 |
| Grid / list toggle | Yes | **No** | **Yes** | **Yes** (remembered) |
| Items per page selector | Yes | No | No | No |
| Pagination | Numbered | Numbered | Numbered | Numbered |
| Compare | Yes | No | **Yes (tick-box plus tray plus compare page)** | No |
| Wishlist from card | Yes | No | No | **Yes (heart)** |
| Quick view | No | **Yes** | Yes | Yes |
| Notify when available | Yes | No | No | No |
| Attribute filters (e.g. RAM, screen) | Yes | No | No | No |
| Mobile filter panel | Yes | Yes | Yes | Yes (with result count) |
| Guided finder | No | **Yes (category, budget, brand)** | No | No |

### 3.4 Product page

| Feature | Officeworks | C | A | L |
|---|---|---|---|---|
| Gallery with thumbnails | Yes | Yes | Yes | Yes (hover zoom) |
| Price, saving, stock | Yes | Yes | Yes | Yes |
| Quantity and Add to cart | Yes | Yes | Yes | Yes |
| Variants selector | Yes | No | No | No |
| Ratings and reviews | Yes | No | No | No |
| Pickup vs delivery toggle with store | Yes | No | No | No |
| Spec accordions or tabs | Yes | Tabs (Description / Specifications) | Tabs | Tabs (keyboard accessible) |
| Cross-sell / related | Yes | Related and recently viewed | Related and recently viewed | Related |
| Sticky add-to-cart bar | Yes | No | No | No |
| Trust points (genuine, warranty) | Partial | Yes | Yes | Yes |
| WhatsApp link for questions | No | Yes | Yes | Yes |
| Compare / wishlist on page | Lists | Heart (no handler) | Compare plus heart | Heart (working) |

### 3.5 Cart and checkout

| Feature | Officeworks | C | A | L |
|---|---|---|---|---|
| Cart as slide-in drawer | Yes | Yes | Yes | **Yes (with "Move to wish list")** |
| Subtotal, savings shown | Yes | Yes | Yes | Yes |
| Checkout steps | 4 | 4-step indicator | 4-step indicator | 4-step indicator |
| Stripped-down checkout header | Yes | No (full header) | No (full header) | No (full header) |
| Guest / login / create account choice | Yes | No | No | No |
| Express checkout (Apple Pay) | Yes | No | No | No |
| Frequently-bought-together upsell | Yes | No | No | No |
| Delivery options | Yes | Standard, express, pickup | Same | Same (express only for Colombo area) |
| Payment options | Cards, wallets, Afterpay | Card, COD, bank transfer | Same | Same |
| Sri Lanka district selection | n/a | Yes | Yes | Yes |
| Order summary stays visible | Yes | Yes | Yes | Yes |

### 3.6 Mobile and general

| Feature | Officeworks | C | A | L |
|---|---|---|---|---|
| Hamburger menu | Yes | No (chip row, All Categories) | Partial ("Browse categories" button) | Yes |
| Search always visible on phone | Yes | Yes | Yes | Yes |
| Hero adapts to phone | Yes | Yes (stacked, clear) | Yes (stacked) | Yes (stacked) |
| Light and dark mode | No | Yes | Yes | Yes |
| Accessibility basics (skip link, ARIA, focus) | Yes | Good | Good | Good (skip link, ARIA tabs) |
| Dead `#` links | Few | Sign in, wishlist, footer | Wishlist, topbar, footer | Account, LKR, English, footer |
| Source size (JS, CSS, HTML) | n/a | about 178 KB | about 189 KB | about 136 KB |

---

## 4. Scores (0-3 per area, total out of 33)

| Area | Officeworks target | C | A | L |
|---|---|---|---|---|
| Header, search, assistant | 3 | 2 | 2 | 2 |
| Trust / promise strip | 3 | 0 | 0 | 1 |
| Mega-menu and hubs | 3 | 2 | 1 | 2 |
| Home page | 3 | 2 | 2 | 2 |
| Listing filters | 3 | 3 | 3 | 3 |
| Product card and page | 3 | 2 | 2 | 2 |
| Cart and checkout | 3 | 2 | 2 | 2 |
| Fulfilment (store, click and collect) | 3 | 1 | 1 | 1 |
| Mobile | 3 | 2 | 2 | 2 |
| Visual consistency | 3 | 3 | 3 | 2 |
| Unique differentiators | 3 | 3 | 3 | 2 |
| **Total** | **33** | **22** | **21** | **21** |

The one-point gaps are within the margin of error for a first-pass review. The meaningful differences are in what each design offers beyond the basics (section 5).

---

## 5. Design-by-design analysis

### 5.1 Design C: soft bento with "Help me choose"

**Look and feel.** Dark charcoal page with a large rounded "sheet", yellow highlights, blue buttons, Outfit typeface, pill-shaped controls. Calm, modern and consumer-friendly. Home hero has a large headline, two promo cards (Black Friday, Printers) and a rotating cut-out product.

**Strengths**
- **Best category navigation in the shortlist.** "All Categories" opens a four-column panel of every category and sub-category with counts, much closer to the Officeworks mega-menu than A or L.
- **"Help me choose" finder.** A three-step wizard (category, budget, brand) with a live "458 products match" counter. It is the nearest thing to Officeworks' Ask Ollie, though it is rule-based, not AI.
- **Strong filters:** category tree, availability, price bands plus min/max, brand search, active chips.
- Compact header (two rows) leaves more room for content.
- Clean, consistent visual system with thorough dark mode.

**Weaknesses**
- No grid/list toggle, no compare, no wishlist.
- "Sign in" button and wishlist heart go nowhere.
- The category panel opens by click only.
- Cards show "Buy now" plus small cart and eye icons. This is less clear than an explicit "Add to cart".
- No country-wide utility bar, no store link, no tracking link in the header.

**Best for:** a guided, modern shopping experience on a mixed catalogue (laptops, printers, air conditioners, POS).

### 5.2 Design A: bright, dense, promo-led

**Look and feel.** Navy top bar, blue category bar, blue hero, red price accents, Inter typeface. Looks like a typical Sri Lankan electronics retailer: busy and promotional. Closest in colour feel to Officeworks.

**Strengths**
- **Most complete retail tooling:** compare tick-box on cards, a compare tray, a full compare page (up to four products), grid/list toggle that is remembered.
- Top utility bar (Find a Store, Order Tracking, island-wide delivery, currency, language).
- "Today only: Amazing Deals" block, countdown timer on featured deals, WhatsApp chat link.
- "Browse Categories" dropdown with counts and fly-outs, plus category icons carousel.
- Search with category scope.
- Product page has Compare, "See comparison" and a heart.

**Weaknesses**
- **Header is three layers tall** (top bar, brand bar, blue search bar), which is heavy, especially on phones.
- Many dead links (wishlist, top bar items, footer).
- No true mega-menu panel and no hamburger drawer on mobile ("Browse categories" button only).
- Home page is dense; busy rather than guided.

**Best for:** price-led retail where comparing products matters (laptops, printers, monitors).

### 5.3 Design L: marketplace template

**Look and feel.** Black and white with red accents, Poppins typeface, a conventional "All Category" red bar with a permanent category sidebar beside the hero. Looks like the classic electronics-store template. Parked in the reviewer toolbar (disabled on 2026-12-02), but loads by direct URL.

**Strengths**
- **Working wishlist** (heart on cards, a wishlist drawer, "Move to wish list" from the cart), the closest equivalent to Officeworks' "Add to List".
- Top utility bar with island-wide delivery, currency and Find a Store.
- Category flyout menu with icons and counts, and a permanent category sidebar on the home page.
- Catalogue facts strip (458 products, 229 in stock, 55 brands, 227 on sale).
- Grid/list toggle, filters with counts, mobile filter panel with "Show N results".
- Smallest code base (about 136 KB), so likely the easiest to extend and fastest to load.

**Weaknesses**
- Generic look with little brand identity.
- No compare, no assistant, no promo banners beyond two.
- "My Account", currency and language links are placeholders; "Find a Store" only jumps to the footer.
- Parked, so it has had less design attention than A and C.

**Best for:** teams that want a familiar, low-risk layout that shoppers will understand immediately.

---

## 6. Comparison by area

| Area | Strongest | Notes |
|---|---|---|
| Category navigation | **C** | Only true multi-column mega-menu. L's flyout is second. A's dropdown is simplest. |
| Guided discovery | **C** | Finder wizard. No other design has one. |
| Product comparison | **A** | Full compare page. Neither C nor L can compare. |
| Wishlist ("Add to List") | **L** | Drawer plus cart move. C and A have placeholder hearts. |
| Listing tools | **A** and **L** | Both have grid/list toggle. C lacks it. |
| Utility / trust cues | **L** and **A** | Both have a top bar. L is cleaner; A has more links. |
| Visual identity | **C** | Most distinctive and consistent. A is bold but busy. L is generic. |
| Mobile | Close | L has a real hamburger. C has the cleanest phone header. A's header is the tallest. |
| Checkout | Tie | All three share the same flow and fields; none has guest/login choice, upsell or express pay. |
| Code size / ease of extension | **L** | Smaller and simpler. C and A have more custom features to maintain. |

---

## 7. Re-scope: what mCentre needs (not what Officeworks has)

After reviewing the current site (`mcentre.lk`, see `mCentre-Current-Site-Findings.md`), the benchmark is narrowed. mCentre is an IT, printer, POS and appliance store with 10 branches, 458 products and about 60 brands, with courier delivery (2-6 days) and branch pickup. Many Officeworks features do not apply.

**Dropped from the target list (not needed):**
- Print + Create and in-store print/photo services
- 2-hour collect and delivery, same-day delivery, Uber Eats
- OnePass and Flybuys style membership and points
- Price Beat Guarantee
- Business and Education storefronts
- Stationery, furniture, paper, art and craft menus
- Tech Services and "Extra cover" protection plans
- Apple Pay, Afterpay, Zip
- Sponsored placements
- Postcode "shopping method" drawer
- A real AI assistant (now optional; a guided finder is enough)

**Kept and adapted for mCentre:** promise strip (with mCentre's own promises), branch selector, multi-column category menu, brands page, attribute filters, compare, notify me, installment pricing, service row (track order, returns, branches), clean checkout.

## 8. Fit check: what mCentre needs versus each design

Key: **Yes** = present and working, **Partial** = present but limited, **No** = not present. "Current site" shows whether mcentre.lk already has it.

| mCentre need | Current site | C | A | L |
|---|---|---|---|---|
| Category menu for 11 categories with sub-categories | Sidebar | **Yes (4-column panel, counts)** | Partial (dropdown with fly-outs) | Partial (sidebar flyout with counts) |
| Browse by brand (about 60 brands) | Yes (Brands menu and page) | Partial (brand filter, brand pills on home) | Partial (brand filter only) | Partial (brand filter, brand links on product page) |
| Promise strip with mCentre's promises | Footer badges only | No | No | Partial (one "island-wide delivery" line) |
| Branch selector or branch list (10 branches) | Yes (branches page with map) | No | Partial ("Find a Store" link, no page) | Partial ("Find a Store" jumps to footer) |
| Pickup vs delivery with timing on product page | Yes (1-2 and 2-6 days) | No | No | No |
| **Attribute filters** (processor, RAM, display size) | **Yes** | No | No | No |
| Compare products | Yes | No | **Yes (tray and page)** | No |
| Wishlist | Heart | Placeholder | Placeholder | **Yes (drawer)** |
| Notify me when out of stock | Yes | No | No | No |
| Installment price and card offers | Yes (installment line, offers page) | No | No | No |
| Reviews | Yes (tab) | No | No | No |
| WhatsApp support | Yes | Yes (product page) | Yes (header and product page) | Yes (product page) |
| Track order, returns, service row | Help center | No | Partial ("Order Tracking" link, placeholder) | No |
| Gift vouchers, flash deals pages | Yes (some empty) | No | Partial (deals block, countdown) | No |
| Guided finder | No | **Yes** | No | No |
| Sign in / register working | Popup | Dead link | No account icon | Dead link |

**Important finding:** none of the three designs reaches feature parity with the current mcentre.lk. All three are missing attribute filters, notify me, reviews, installment pricing and the branch page, and these are things customers already use. Visual design is where the designs are ahead.

## 9. Re-scoped priorities

**Priority 1 (must-have for parity with the current site)**
1. **Attribute filters** per category (laptops: processor, RAM, display size, generation; monitors: size, panel, refresh rate; printers: type, function).
2. **Compare** (port A's tray and page into C and L).
3. **Branch list / selector** with the 10 branches, and pickup timing (1-2 days) versus delivery (2-6 days) on the product page.
4. **Notify me** for "To be arrived" items, and clear stock states ("In stock", "Only N left").
5. **Installment price** line and card-offers / flash-deals pages, with a proper empty state.
6. **Promise strip** using mCentre's promises (islandwide delivery, secure payments, installments, warranty, WhatsApp).
7. **Brands page** and brand tiles.
8. Working **sign in / register** and **track order**, replacing dead `#` links.

**Priority 2 (clear value, moderate effort)**
9. Wishlist drawer (port L's into C).
10. Grid/list toggle (port from A or L into C).
11. Reviews display and the "write a review" flow.
12. Service row on the home page: track order, return/replace, find a branch, warranty.
13. Stripped-down checkout with a guest or login choice, delivery cost by zone and weight (Colombo, Western Province, other).

**Priority 3 (nice to have)**
14. Guided "Help me choose" finder (C already has one; extend with specs).
15. Frequently-bought-together (toner with printers, bags with laptops).
16. A simple chat/assistant on top of WhatsApp.

**Not needed:** everything in section 7's "dropped" list.

## 10. Revised direction

| Take from | Feature |
|---|---|
| **C (base)** | Visual system, multi-column category menu (suits 11 categories), guided finder, compact header, filters |
| **A** | Compare tray and page, countdown deals (for flash deals), top utility bar idea |
| **L** | Wishlist drawer, facts strip idea, simple code structure |
| **Current mcentre.lk** | Attribute filters, installment line, notify me, branches page, delivery timing on the product page, card offers, gift vouchers, WhatsApp |
| **Officeworks (adapted)** | Promise strip, service row, store selector (as a branch picker), clean checkout |

**Effect on the ranking:** C stays first and now stands out more, because its menu and finder suit a spec-driven catalogue with many sub-categories. A moves ahead of L because compare matters more to mCentre than wishlist. L remains a simple fallback.

---

## 11. Next step: compare with the hosted site

The live site (`https://mcentre.techneura.ai/`) has not yet been analysed. The next report should show:
1. What Officeworks has that the hosted site lacks.
2. What the hosted site has that Officeworks lacks.
3. How C, A and L each improve on the hosted site.
4. A recommended improvement plan for the hosted site.

---

## 12. Project notes

- The three designs were copied into `D:\Techneura\mCenter-UI` (`designs/a`, `designs/c`, `designs/l`, plus `shared/` and `data/`) on branch `design/shortlist-c-a-l`. Nothing is committed yet.
- A local server config (`.claude/launch.json`) runs the designs at `http://localhost:5173/designs/<letter>/index.html`.
- The design switcher bar still lists designs that are not in this folder (B, D, E, F, N). Clicking them gives a "not found" page. It can be trimmed to A, C and L if wanted.
