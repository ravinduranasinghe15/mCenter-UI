# Hosted site audit: mcentre.techneura.ai vs Officeworks (reference) and how to improve it

Date audited: 22 Dec 2026
Site audited: https://mcentre.techneura.ai/lk (the tech lead's hosted build)
Reference: https://www.officeworks.com.au/ (see `Officeworks-Reference-Site-Research.md`)
Also used: current live store https://mcentre.lk (see `mCentre-Current-Site-Findings.md`)

**Scope rule:** only Officeworks ideas that fit mCentre (IT, printers, toner, POS, appliances; 10 branches; courier delivery and branch pickup; LKR) are used. Section 8 lists what was deliberately left out.

**How it was checked:** I browsed the live site in a browser (desktop and 375px mobile), read page text and page structure, and fetched pages to check content and status codes. I added one item to the cart and opened the cart, cart page and checkout address step, but **entered no personal data and placed no order**. I chose "Necessary only" on the cookie banner. A test item (1 laptop) is still in the browser pane's cart; nothing was ordered.

**Not verified (could not or did not test):** checkout steps 2 to 4 (delivery, payment, review), real delivery charges at checkout, the signed-in account area, sign-up and password-reset flows, guest-order lookup with a real order, the quotation form on "Price on request" products, the contact form, Black Friday page layout, and the site on real devices. Items marked *(verify)* below are observations that need a second check.

---

## 1. Summary

The hosted site is already a clean, modern, fast storefront and it is **ahead of the current mcentre.lk** on several points (laptop and printer attribute filters, typo-tolerant search, compare tray, branch pages with call and WhatsApp buttons, per-product delivery and pickup timing, FAQ that matches how the new shop works, cookie consent, schema markup for search engines).

Against the reference, what it lacks is mostly **trust and conversion features around the product and the cart**, not core shop features:

1. **No customer reviews or ratings** anywhere (the current mcentre.lk at least has a Review tab).
2. **No installment or card-offer information** (the current site shows "up to 24 months" and has a Card Offers page).
3. **No wishlist / save for later**, no recently viewed.
4. **Header and menu are thin**: 6 text links, no category mega-menu on desktop, no promise strip, no store selector, no phone or help link in the header.
5. **Product page** is clean but sparse: no "Notify me", no stock by branch, no delivery estimate by location, no cross-sell (accessories, compatible toner), blank gallery thumbnails.
6. **Cart and checkout** show delivery as "At checkout", with no free-pickup choice in the cart, no cross-sell, and the cart count in the header is wrong on some pages.
7. **Several real defects**: compare list lost on page load *(verify)*, header cart count stale ("0 items" with 1 in cart), "Only 1 Items left", no brands page, 404 for wishlist, empty thumbnails in search and gallery, inconsistent delivery policy text.

The most valuable fixes, in order: **reviews, installment and offers, header and menu upgrade, product-page trust and cross-sell, cart and checkout clarity, then bug fixes and polish.** A prioritised plan is in section 6.

---

## 2. What the hosted site has today (full inventory)

### 2.1 Global layout
- **Header:** logo, 6 links (Home, Shop, Laptops, Printers, Accessories, On sale), Search icon, Account icon, Cart icon with a red count badge. Sticky on scroll with a soft shadow.
- **Mobile header:** logo, Search, Account, Cart, hamburger "Menu". The menu is a full panel titled "Shop by category" listing all 12 categories with expanders, then "Black Friday Sale 2026", "Best Seller", "Branches and pickup" and "My account". No horizontal overflow at 375px.
- **Footer:** logo and one-line description ("Island-wide delivery and free pickup at our branches"); Shop links (7); Help links (Track your order, About, Careers, Blog, FAQ, Branches, Contact); Policies (Privacy, Delivery, Terms); "Talk to us" block with two phone numbers, email and a WhatsApp button; social buttons (Facebook, X, TikTok, YouTube); "Offers by email" signup with consent text; "Cookie settings"; copyright.
- **Cookie banner:** "Accept all", "Necessary only", "Choose" (good: three choices, privacy-friendly).
- **Skip-to-content link** present. Page titles and breadcrumbs on every page.
- **Floating WhatsApp button:** not present (WhatsApp is only in the footer, branches and product page).

### 2.2 Home page (about 4,750px tall)
1. Hero slider, 3 slides (Headset, Laptop, Monitor) with slide dots and a Pause/Play button; each shows product name, price, struck-through price and a shop button.
2. "Shop by category" tiles: Gaming Headset (9), RGB Mouse (21), Notebooks (28), Touch POS Terminal (20), Full HD Monitor (21), 2-Bay NAS (8), each with product count and "Browse".
3. Stats strip: 464 products, 464 in stock, 226 on sale, 46 brands.
4. Black Friday banner: "Up to 43% off", 18 products, a featured speaker with was/now/save amounts, "Shop the sale".
5. "Best Seller Products" row of 8 cards with Sale badge, compare and add-to-cart buttons, and "View all 22".
6. Feature banner "Save Rs. 15,000 / Built to work": a laptop with spec line and price.
7. "Just In" list of new arrivals with category, brand, short description and prices.
8. Brand tiles: Canon (191), Acer (38), Havit (25), Quali Print (15), Baseus (15).
9. Footer.

### 2.3 Listing pages (category, sub-category, brand, search)
- Hero band with big watermark title, product count, breadcrumb, sub-category chips with counts.
- **Left filter sidebar:** category tree with counts; price min/max; availability (In stock, On sale); brands with counts; and **category-specific filters**: laptops (graphics, memory, OS, processor, screen size, storage, warranty), printers (print technology, warranty), toner (colour, warranty). A "Filters" drawer button on mobile.
- Sort: Newest, Price low to high, Price high to low, Name A to Z (4 options).
- 24 products per page with numbered pages; "Showing 1–24 of 28 results".
- Cards: image, Sale badge, name, price and old price, **Add to compare** and **Add to cart** buttons. No wishlist heart, no rating, no stock label, no "New" badge, no spec preview on card.
- Compare tray: "2 of 4 picked" with a Compare button (up to 4 products).
- Skeleton placeholders while products load.

### 2.4 Product page
- Breadcrumb; image gallery (7 images, thumbnails, previous and next); discount badge (-8%).
- Brand / category line, full title, price, old price, "You save Rs. 30,000, 8% off the previous price", stock label, "Only 1 Items left" (low-stock notice).
- Quantity stepper, **Add to cart**, **Buy now**, **Compare**, and **"Ask about this product on WhatsApp"** with the product name pre-filled.
- Facts: model, brand (link), category (link).
- Delivery panel: "Island-wide delivery 2-6 working days", "Store pickup Ready in 1-2 working days", "Warranty 2 Years".
- Tabs: Description, Specifications (clean table).
- "Related Products: more from Notebooks, closest in price first" (4 items) with "View all 19".
- Products without a price show **"Price on request"** (quotation flow, e.g. Quali Print toners).

### 2.5 Cart, checkout, account
- **Cart drawer:** item thumbnail, name, quantity stepper, price, delete icon, subtotal, "You save", **Checkout** and "View cart and promo codes".
- **Cart page:** "Sign in to check out faster" box, line items with warranty ("2 years"), per-item price, Remove, order summary with promo code link, subtotal, **Delivery "At checkout"**, total, "Includes VAT (18%)" amount, Checkout button.
- **Checkout:** four numbered steps (Contact and address, Delivery, Payment, Review and place order), order summary on the right with promo code. Step 1 fields: email, phone, first and last name, street, city, **district dropdown (25 districts)**, postcode (optional), company (optional), "billing same as delivery". Guest checkout is allowed (per the FAQ).
- **Account page:** sign-in form (email, password with show/hide, forgot password), "Create an account", and a benefits panel (orders in one place, saved addresses, move a guest order into your account, corporate customers see agreed prices). No social sign-in.
- **Track your order:** order number and email form.

### 2.6 Search
- Full-screen overlay with live suggestions: grouped chips (categories, brands), result count, list with price, "See all N results". Handles typos ("lapto" finds laptops), partial model numbers ("hp 15" returns 4 HP laptops) and gives a helpful empty state with popular categories and "Can't find it? Ask us".

### 2.7 Service and content pages
- **Branches:** 10 branches, each with address, phone, hours (Mon–Fri 9–6, Sat 9–5), email, and buttons **Branch details, Directions, Call, WhatsApp**. Branch pages have structured data for search engines. No map and no list/map toggle.
- **FAQ** (searchable, grouped: Orders, Payment, Delivery and pickup, with business quotation answer), **Delivery Policy**, About, Contact (form plus phone and email list), Careers (2025 vacancy), **Blog** (6 buying guides), Privacy, Terms, Compare page, Track order.
- Brand collection pages (e.g. /collections/canon). Best Seller, New Arrivals (191) and Black Friday collections.

---

## 3. Comparison table: reference vs hosted site (relevant features only)

Key: **Yes** = present, **Partial** = present but limited, **No** = missing. "Fit" says whether mCentre should have it.

| Area | Officeworks | Hosted site | Fit for mCentre | Gap |
|---|---|---|---|---|
| Promise / trust strip under header | Yes (delivery, collect, price promise) | No (only footer sentence) | Yes | Add |
| Header utilities (phone, help, store, track) | Yes (utility row) | No (only search, account, cart) | Yes | Add |
| Category mega-menu on desktop | Yes (12 items, columns) | No (6 text links, categories only in sidebar and mobile menu) | Yes | Add |
| Branch or store selector in header | Yes ("Select a store") | No | Yes (10 branches) | Add |
| Search suggestions | Yes | **Yes, strong** | Yes | Improve ranking |
| Search with category and brand chips | Partial | **Yes** | Yes | None |
| Attribute filters | Yes | **Yes (laptops, printers, toner)** | Yes | Extend to more categories |
| Sort options | Yes (more) | Partial (4) | Yes | Add "Best selling", "Discount", "Rating" |
| Grid and list view toggle | Partial | No | Optional | Low |
| Compare | Partial | **Yes (up to 4)** | Yes | Fix persistence, add on page-level table |
| Wishlist / favourites | Yes | No (page returns 404) | Yes | Add |
| Customer reviews and ratings | Yes | **No** | Yes | Add |
| Stock status on cards | Yes | No | Yes | Add "In stock / Low / Notify me" |
| Stock by branch / pickup availability | Yes (per store) | No (generic "1-2 working days") | Yes | Add |
| Delivery estimate on product page | Yes (by postcode) | Partial (generic 2-6 days) | Yes (by district) | Improve |
| "Frequently bought together" / accessories | Yes | No | Yes (toner for printer, bag for laptop) | Add |
| Recently viewed | Yes | No | Yes | Add |
| Product page sticky bar (mobile) | Partial | No | Yes | Add |
| Product Q&A / help | Yes (Ask Ollie) | Partial (WhatsApp ask) | Optional | Keep WhatsApp |
| Installment pricing | No (uses Afterpay etc.) | **No** | **Yes (Sri Lanka)** | Add (current site has it) |
| Card offers / promotions page | Yes (deals hub) | No | Yes | Add |
| Gift vouchers | Yes | No | Yes (current site has) | Add (low) |
| Promo code | Yes | Yes (cart and checkout) | Yes | None |
| Cart cross-sell and delivery info | Yes | No | Yes | Add |
| Guest checkout | Yes | **Yes** | Yes | None |
| Checkout progress (4 steps) | Yes | **Yes** | Yes | None |
| Order tracking | Yes | **Yes (order lookup)** | Yes | Add to header |
| Account area | Yes | Partial (basic) | Yes | Verify depth |
| Brands page | Yes (brand hub) | **No** (only 5 brand tiles on home) | Yes (46 brands) | Add |
| Buying guides / content | Yes | **Yes (6 blog posts)** | Yes | Link from product pages |
| Footer service links | Yes | Yes | Yes | None |
| Newsletter signup | Yes | Yes | Yes | None |
| Cookie consent | Yes | **Yes (3 choices)** | Yes | None |
| Accessibility basics | Partial | **Yes** (skip link, labelled controls) | Yes | Audit further |
| Social links and share buttons | Partial | Partial (no share on product) | Yes | Add share (WhatsApp, Facebook, copy link) |

---

## 4. What the hosted site has that the reference does not (keep these)

1. **WhatsApp everywhere that matters** (product page with pre-filled message, branches, footer). Officeworks has no such channel, and it is the right channel for Sri Lanka.
2. **Per-branch call, WhatsApp and directions buttons** and a branch detail page with structured data.
3. **Quote request for "Price on request" items** (business customers), plus FAQ answer for business quotations.
4. **Corporate pricing hint** in the account benefits ("Corporate customers see their agreed prices").
5. **Compare up to 4 products** with a persistent tray.
6. **Domain-specific filters** (graphics card, memory, processor generation for laptops; print technology for printers; colour for toner).
7. **Typo-tolerant, model-number-friendly search** with category and brand suggestions.
8. **Discount transparency** ("You save Rs. 30,000, 8% off the previous price") and VAT amount in the cart.
9. **District-based address** (25 Sri Lankan districts) and a company field.
10. **Pickup is free at all branches**, stated in the footer and the branches page.
11. Cookie consent with a real "Necessary only" option.
12. Structured data (breadcrumbs, FAQ, store) for better search listings.

---

## 5. Detailed findings: what to improve, by area

Priority: **P1** = do first, **P2** = next, **P3** = nice to have. Effort: S small, M medium, L large.

### 5.1 Header and navigation
| # | Finding | Why it matters | Improvement | Pri | Effort |
|---|---|---|---|---|---|
| H1 | Only 6 text links (Home, Shop, Laptops, Printers, Accessories, On sale). The other 9 categories (Monitors, TVs, Toner, POS, Photocopiers, Air Conditioners, Interactive Displays, Other, Best Seller) are hidden on desktop. | Customers who want toner or POS cannot find them without opening the Shop page or footer. Toner is the biggest category (121). | Replace with a **category mega-menu** (like the reference): 12 categories with their sub-categories and counts, plus a "Shop by brand" column and a promo tile. | P1 | M |
| H2 | No phone, WhatsApp or "Help" in the header. | Phone and WhatsApp are the main support channels in Sri Lanka. | Add a slim utility bar: phone, WhatsApp, Track order, Find a branch. Hide on mobile into the menu. | P1 | S |
| H3 | No promise strip. | Trust signals reduce hesitation. | Under the header: "Island-wide delivery · Free branch pickup · Genuine warranty · Pay by card, bank transfer or cash" (confirm wording with the business). | P1 | S |
| H4 | No branch selector. | Pickup is a selling point (10 branches). | "Select your branch" control in the header that remembers a choice and shows pickup timing and stock on product pages. | P2 | M |
| H5 | "On sale" label points to "black-friday-sale-2026". The link will become stale after the campaign. | Dead promotion links look careless. | Point "On sale" to a permanent "Offers" page and let campaigns be banners. | P1 | S |
| H6 | Cart badge shows "0 items" on some pages while the cart has 1 item (home, cart and printer pages read 0 before the page finished loading; other pages showed 1). *(verify)* | Wrong cart count erodes trust. | Render count from the cart cookie on the server, update after hydration. | P1 | S |
| H7 | Account icon has no label or signed-in state. | Users cannot tell if they are signed in. | Show initials or "Hi, Name" when signed in. | P3 | S |
| H8 | No wishlist icon. | Reference and current site have it. | Add a heart icon with count (with the wishlist feature). | P2 | S |
| H9 | Mobile header has four icons plus menu; no visible search field. | Search is the main tool for 464 SKUs. | On mobile show a full-width search field under the logo. | P2 | S |
| H10 | Search icon opens an overlay; no recent searches. | Faster repeat searches. | Show recent searches and popular searches when the box is empty. | P3 | S |

### 5.2 Home page
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| HP1 | The hero has only 3 slides, all product shots; no campaign, no offer, no brand partner banner. | Make slides campaign-driven (offers, new arrivals, brand launches such as Acer or Canon), manageable by marketing. Keep the Pause button (good). | P2 | M |
| HP2 | Category tiles show only 6 (Headset, Mouse, Notebooks, POS, Monitor, NAS). Toner (121), Printers (55) and Air Conditioners (20) are missing even though they are major categories. | Show all 11 top categories with images. Reorder by business value, not product novelty. | P1 | S |
| HP3 | Stats strip (464 products, 464 in stock, 226 on sale, 46 brands). "464 in stock" duplicates the first number and looks suspicious. | Replace with real trust facts: 10 branches, island-wide delivery, years in business, warranty cover. Keep "up to 43% off". | P1 | S |
| HP4 | Black Friday banner is a fixed campaign (2026). | Make it a reusable "Current offer" block with a start and end date and a countdown. | P2 | M |
| HP5 | Best Seller row is mixed (POS printer, ink bottles, kiosks, AC). | Use tabs (Best sellers, New arrivals, On sale) or show best sellers per category. | P2 | M |
| HP6 | "Just In" cards show long description text. | Show brand, name, key specs (3 bullets) and price; cut the description. | P3 | S |
| HP7 | No service row (track order, find branch, request quote, warranty info). | Add a 4-tile "How can we help" row. | P2 | S |
| HP8 | No installment or card-offer message. | Add a strip: "Pay in installments up to 24 months with participating cards" (confirm with the business). | P1 | S |
| HP9 | Brand strip shows 5 brands out of 46. | Show 10 to 12 logos with a "View all brands" link to a new brands page. | P1 | S |
| HP10 | No "Shop for business" entry (POS, photocopiers, kiosks, quotation). | A tile linking to business products and the quote form. | P2 | S |
| HP11 | No blog teasers. | Show the 3 latest buying guides. | P3 | S |
| HP12 | Home page is long (4,750px) with no "back to top". | Add back-to-top on long pages. | P3 | S |

### 5.3 Listing pages
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| L1 | Cards show only image, name, price and two buttons. No stock label, rating, key specs or brand. | Add: brand, 2 to 3 key specs (e.g. "Core 5 · 8GB · 512GB"), stock label, rating stars, "New" badge. | P1 | M |
| L2 | No wishlist heart on cards. | Add a heart in the card corner. | P2 | S |
| L3 | Only 4 sort options. | Add "Best selling", "Biggest discount", "Top rated". | P2 | S |
| L4 | Filters exist for laptops, printers and toner. I did not open the filters for the other categories (monitors, POS, air conditioners, TVs, accessories) *(not checked)*. | Add per-category filters: monitors (size, panel, refresh rate, resolution), air conditioners (BTU, inverter), POS (type), accessories (sub-type). | P1 | M |
| L5 | **Toner has no "compatible printer model" filter or finder.** | The most important toner question is "which cartridge fits my printer". Add a "Find toner by printer model" search and a "Compatible with" line on cards. | P1 | M |
| L6 | No applied-filter chips with "Clear all". | Show removable chips above results. | P2 | S |
| L7 | No grid/list toggle. | Optional; list view helps comparing specs. | P3 | S |
| L8 | Price filter is two empty boxes (no slider, no min/max hint). | Add a slider with the actual range and placeholder values. | P3 | S |
| L9 | In one mobile test the listing still showed grey skeleton blocks when I captured it *(verify with a real speed test)*. | Check performance (image sizes, lazy loading, caching). | P2 | M |
| L10 | Pagination only. | Add "Load more" option on mobile. | P3 | S |
| L11 | Sub-category chips (e.g. "Printer Bonanza", "Mcentre Web-Only Monitor Sale", "School Print Solutions") mix marketing and product types. | Separate "type" navigation from "campaign" collections. | P2 | S |
| L12 | Compare tray appears but selections were **lost after a full page load** when I opened /lk/compare *(verify)*. | Persist compare list in local storage and show a floating tray on every page. | P1 | S |

### 5.4 Product page
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| P1 | **No reviews or ratings.** | Show star rating next to the title and a Reviews tab with "Write a review" (verified buyers only if possible). | P1 | M |
| P2 | **No installment or card-offer info.** | Show "From Rs. X per month for 12/24 months" near the price with a "See plans" link (confirm provider and terms). | P1 | M |
| P3 | No "Notify me when available" for out-of-stock items; stock labels are plain. | Add notify-me (email or WhatsApp) for "To be arrived" items. | P1 | M |
| P4 | Gallery thumbnails 2 to 7 were blank at first view; the main image has a large white "LAPTOPS" watermark behind the product. | Lazy-load properly, show placeholders, and remove the watermark text from product imagery. Add zoom and a lightbox. | P1 | S |
| P5 | "Only 1 Items left" grammar error. | "Only 1 item left" (use plural rules). | P1 | S |
| P6 | Delivery text is generic "2-6 working days". | Ask for the district ("Check delivery to...") and show the charge and date; show pickup availability **per branch** with "In stock at Nugegoda". | P1 | M |
| P7 | No cross-sell. | "Frequently bought together" (laptop + bag + mouse; printer + toner), "Compatible toner", "Accessories". | P2 | M |
| P8 | Related products are only "closest in price". | Mix: same brand, same specs, and accessories. | P3 | S |
| P9 | No share buttons. | Share via WhatsApp, Facebook, copy link (the current site has them). | P3 | S |
| P10 | No sticky add-to-cart bar on mobile (none found when scrolled) *(verify on a device)*. | Add a sticky bar with price and Add to cart. | P1 | S |
| P11 | Tabs: only Description and Specifications. | Add "Reviews", "Delivery and returns", "Warranty" and "Q&A". | P2 | M |
| P12 | Description text is long marketing copy; key features are not scannable. | Show a "Key features" bullet list above the fold (4 to 6 bullets). | P2 | S |
| P13 | Specs table is good but not grouped. | Group into Performance, Display, Ports, Battery, Warranty. | P3 | S |
| P14 | No "Recently viewed". | Add a row at the bottom. | P2 | S |
| P15 | No wishlist. | Heart button beside Compare. | P2 | S |
| P16 | Brand logo not shown, only a text link. | Show the brand logo. | P3 | S |
| P17 | Warranty is a single line ("2 Years") with no terms link. | Link to warranty terms and service centres. | P2 | S |

### 5.5 Cart and checkout
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| C1 | Cart shows "Delivery: At checkout". | Add an estimator in the cart: choose district or "Pick up from branch (free)" and show the charge and total before checkout. | P1 | M |
| C2 | Cart drawer has no cross-sell, no delivery or pickup note, no free-pickup message. | Add "Free pickup at 10 branches" and 2 suggested add-ons. | P2 | S |
| C3 | No wishlist or "Save for later" in the cart. | Add. | P2 | S |
| C4 | Checkout step 1 has 7 required fields. No address autocomplete, no saved addresses without login. | Keep guest checkout; add phone format hint (+94), city auto-suggest, and "Save my details for next time". | P2 | M |
| C5 | Checkout is on the full site header (menu and search visible). | Use a reduced header (logo, secure checkout label, help phone) to keep focus, as the reference does. | P2 | S |
| C6 | No trust marks at checkout (secure payment, return policy, support). | Add a small panel: payment methods, secure payment, "Need help? Call 011 470 0210". | P1 | S |
| C7 | Delivery and Payment steps could not be tested. *(not verified)* | Verify delivery options (home delivery by district, branch pickup), payment methods (card, bank transfer, cash on delivery limits), and the confirmation page and email. | P1 | S |
| C8 | Delivery Policy page still shows the old text (courier charges by weight, "privilege situation in country"), while the FAQ says charges depend on district and are shown at checkout. | Align the policy with the actual checkout logic and fix the wording. | P1 | S |
| C9 | No order confirmation preview or "what happens next". | Show steps after ordering (confirmation email, packing, dispatch, pickup or delivery). | P3 | S |
| C10 | Promo code box is hidden behind a link (fine). | Keep. Show applied code and savings clearly. | P3 | S |
| C11 | VAT is shown as included (good). | Keep. Offer a **VAT invoice for business** (company name and VAT no. fields). | P2 | M |

### 5.6 Search
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| S1 | Query "lapto" returns **laptop stands and accessories before laptops** (53 results, first items are stands). | Boost categories and exact brand/product-type matches; put actual laptops first. | P1 | M |
| S2 | Suggestion thumbnails are blank grey boxes. | Show product images in the overlay. | P2 | S |
| S3 | Toner searches by printer name (e.g. "toner 2900") return "Price on request" Quali Print items first. | Support "printer model → compatible toner" mapping (see L5). | P1 | M |
| S4 | No recent or popular searches in the empty state. | Add them. | P3 | S |
| S5 | "No match" state is good ("Popular categories", "Can't find it? Ask us"). | Keep; add WhatsApp link there. | P3 | S |
| S6 | Search result page and overlay share the same list but no filters in the overlay. | Fine. Ensure the "See all" page has filters and sort. | P2 | S |

### 5.7 Branches, help and content
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| B1 | Branch list has no map and no "open now" status. | Add a map (or list/map toggle), "Open now / Closes at 6pm" label, and a "Use my location" nearest-branch button. | P2 | M |
| B2 | Branch cards repeat the same email and hours. | Show unique info (services, parking, landmark, photos). | P3 | S |
| B3 | Branch hours are identical for all branches (Mon–Fri 9–6, Sat 9–5); no Sunday or holiday info. | Add "Closed on Sundays and public holidays" and holiday notices. | P3 | S |
| B4 | Contact page lists staff names and mobile numbers. | Use role-based lines (Online sales, Service). Avoid personal numbers on a public site. | P2 | S |
| B5 | Careers page shows a 2025 vacancy; the blog's newest post is June 2026. | Keep content current; hide expired roles. | P3 | S |
| B6 | **No brands page** (/lk/brands returns 404), though 46 brands exist. | Add an A–Z brands page with logos and counts. | P1 | S |
| B7 | **No wishlist page** (/lk/wishlist returns 404). | Build with wishlist feature. | P2 | M |
| B8 | No warranty or returns page (/lk/pages/warranty and /returns return 404). | Add "Warranty and service" and "Returns and replacements" pages; link from product page and footer. | P1 | S |
| B9 | No service centre page separate from branches (current site calls them "Branches & Service centers"). | Mark which branches offer service and repairs. | P2 | S |
| B10 | No "Request a quote / business" page. | Add a short form for bulk and business orders (POS, kiosks, photocopiers). | P2 | M |
| B11 | Gift vouchers (current site has 3) and Card Offers page are missing. | Add an "Offers" hub (card offers, installments, flash deals, vouchers) once the business confirms them. | P2 | M |
| B12 | Blog posts are not linked from relevant products. | Add "Buying guide" links on category and product pages. | P3 | S |

### 5.8 UI and visual polish
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| U1 | Large pale watermark words ("LAPTOPS", "CHECKOUT", "COMPARE") behind page titles and in product images. | Good as decoration on banners, but remove from product photos and keep contrast accessible. | P2 | S |
| U2 | Placeholder grey boxes where images are missing (gallery thumbs, search thumbs, some cards). | Provide a branded placeholder image and fix missing images. | P1 | S |
| U3 | Prices: sale price in red with old price struck through (good). Price "Rs." with comma separators (good). | Keep. Show per-month price near it (see P2). | – | – |
| U4 | Buttons: red for primary, black for "Buy now" (good contrast). | Keep. | – | – |
| U5 | The red/white/grey palette is consistent with the brand. | Keep. Add a defined secondary accent for offers and success states. | P3 | S |
| U7 | Hover and focus states look fine; focus rings not checked in detail. | Run a keyboard and screen-reader pass. | P2 | M |
| U8 | Dark mode not present. | Not needed. | – | – |
| U9 | Page speed: not measured; one mobile capture still showed loading skeletons. | Measure Core Web Vitals; compress images; cache category pages. | P2 | M |

### 5.9 Technical, SEO and quality
| # | Finding | Improvement | Pri | Effort |
|---|---|---|---|---|
| T1 | Structured data present (breadcrumbs, FAQ, store). | Add Product schema with price, availability and reviews on product pages. | P2 | S |
| T2 | Compare state not persisted *(verify)*. | See L12. | P1 | S |
| T3 | Header cart count inconsistent. | See H6. | P1 | S |
| T4 | Wishlist, brands, warranty, returns pages return 404. | Build or remove links. | P1 | S |
| T5 | Cookie banner appears on every first visit and covers part of the hero on small screens. | Keep, but make it a compact bar on mobile. | P3 | S |
| T6 | No analytics events or A/B testing visible (cookies say analytics are optional). | Plan tracking for search, add to cart, checkout steps. | P2 | M |
| T7 | Language: English only. | Consider Sinhala and Tamil later. | P3 | L |
| T8 | Product images carry large "LAPTOPS" text overlays on some products. | Use clean product images; add category label as a badge. | P2 | S |

---

## 6. Recommended plan

### Phase 1: trust, clarity, bug fixes (2 to 3 weeks)
1. Reviews and ratings on cards and product page (P1, P-list).
2. Installment and card-offer messaging; "Offers" hub (HP8, P2, B11).
3. Header: mega-menu, utility bar, promise strip, fixed cart count, permanent "Offers" link (H1 to H3, H5, H6).
4. Brands page, warranty page, returns page (B6, B8).
5. Product page: notify-me, grammar fix, blank images and watermark, sticky mobile bar, per-district delivery estimate (P3 to P6, P10).
6. Cart: delivery and pickup estimator, trust panel; align the delivery policy text (C1, C6, C8).
7. Toner: compatible-printer finder and filter (L5, S3).
8. Search ranking fix (S1) and compare persistence (L12).
9. Verify delivery, payment and confirmation steps end to end (C7).

### Phase 2: conversion and convenience (3 to 4 weeks)
10. Wishlist (cards, product, header, page).
11. Card upgrades (specs, stock label, rating) and 3 extra sort options.
12. Cross-sell: frequently bought together, compatible toner, recently viewed.
13. Branch selector, stock by branch, branch map and "open now".
14. Per-category filters for the remaining categories.
15. Reduced checkout header, saved details, VAT invoice for business.
16. Home page: all 11 categories, service row, business entry, brand strip, rotating campaigns.

### Phase 3: polish and growth
17. Product schema, analytics events, performance work.
18. Buying guides linked from products; blog teasers on home.
19. Business quotation page; gift vouchers if confirmed.
20. Accessibility pass; multilingual later.

---

## 7. How the three shortlisted designs (C, A, L) help

| Hosted-site need | Best source |
|---|---|
| Category mega-menu (H1) | **C** (4-column panel with counts) |
| Guided finder "Help me choose" (laptop and toner finder idea, L5) | **C** |
| Compare page and tray (L12) | **A** (already built), but the hosted site already has a tray |
| Wishlist drawer (L2, H8) | **L** |
| Grid/list toggle, countdown for offers (L7, HP4) | **A** |
| Facts strip and utility bar (H2, H3) | **L** and **A** |
| Visual system | The hosted site already has its own clean look; use the designs for patterns, not a restyle |

None of the designs adds reviews, installment pricing, notify-me or branch stock. Those need to be designed fresh.

---

## 8. Reference features deliberately NOT recommended (not relevant to mCentre)

Print + Create and in-store print services; 2-hour and same-day delivery, Uber Eats; OnePass and Flybuys-style membership and points; Price Beat Guarantee; Business and Education storefronts (a quote form covers business needs); stationery, furniture, paper and art categories; Tech Services (Geeks2U, Upgrade+) and "Extra cover" plans; Apple Pay, Afterpay and Zip; sponsored product placements; postcode-based shopping-method drawer; a full AI assistant (WhatsApp is the support channel, a guided finder is enough); passport photos and in-store kiosks.

---

## 9. Items to confirm with the business before building

- Installment providers, terms and which cards qualify (current site links to PayKoko).
- Whether card offers, flash deals and gift vouchers will run (they are empty or "to be arrived" on the current site).
- Branch-level stock data availability (needed for "In stock at ...").
- Delivery charge rules (weight-based in the policy text versus district-based in the FAQ).
- Cash-on-delivery limit and bank-transfer hold time (FAQ mentions both but gives no numbers).
- Returns and warranty policy wording.
- Whether reviews can be collected from verified buyers.
- Whether public staff mobile numbers on the Contact page should remain.
