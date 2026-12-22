# mCentre current website (mcentre.lk): findings and scope for the new site

Date reviewed: 22 Dec 2026
Purpose: understand what mCentre actually sells and offers, so we know which Officeworks features the new site does **not** need.
Method: browsed the live site (home, categories, a laptop listing, one product page, service centres, delivery policy, FAQ, offers pages). Read-only; nothing was ordered or changed.

**Not reviewed:** checkout, payment, account pages (sign-in opens as a popup that I did not open), Blog, About Us, Careers.

---

## 1. What mCentre sells

The catalogue snapshot in the design prototypes (scraped 30 Nov 2026) has **458 products** in 11 categories:

| Category | Products |
|---|---|
| Toner & Cartridges | 119 |
| Computer Accessories | 114 |
| Other | 58 |
| Printers | 55 |
| Laptops | 27 |
| Monitors & Displays | 21 |
| Air Conditioners | 20 |
| POS Products | 20 |
| Photocopiers | 7 |
| Interactive Displays | 5 |
| Televisions | 2 |

Sub-types seen on the live site include notebooks, Chromebooks, gaming laptops, tablets, speakers, all-in-one desktops, POS terminals and split air conditioners.
About **60 brands**, including Acer, Dell, HP, Asus, Lenovo, MSI, Canon, Epson, Samsung, ViewSonic, Logitech, Seagate, Synology, Kingston, Westaire, MEXT, Bixolon and Greentel.
Typical price range: accessories from a few thousand rupees up to gaming laptops at about Rs. 785,000.

**Positioning:** "The Largest Laptop Store in Sri Lanka", operated by Metropolitan Technologies (Pvt) Ltd. It is an IT, printing, POS and office-equipment store, not a general stationery or office-supplies retailer.

## 2. What the current site already has

**Header and navigation**
- Search bar ("Stay Home & Explore More"), Brands, New Arrivals, Gift Voucher, Credit card offers, Flash Deals.
- Phone number (+94 76 251 5921), Contact, Sign In / Sign Up, Cart.
- "Shop by categories" left sidebar with 11 categories (also a /categories page).
- Floating WhatsApp chat button.

**Home page**
- Category sidebar, banner carousel (supplier campaigns such as Acer), round category icons, New Arrivals product row with discount badges ("Rs. 13,100 OFF"), air-conditioner row, brands.
- Footer: "100% Secure Payments", "Islandwide Delivery", "Multiple Payment Options". Links to About Us, Careers, Blog, FAQ, Service Centers, Contact, Privacy, Delivery Policy, Terms. Newsletter subscribe, payment logos, social links (Facebook, Twitter, TikTok, YouTube).

**Listing page (Laptops, 27 items)**
- Filters: product type, price slider plus boxes, brands, availability, and **processor, RAM, display size, processor generation**.
- Sort by ratings or price, a "Special Offers" link, compare button on each card, wishlist heart, "NEW" and "Rs. X OFF" badges, stock status ("In Stock", "To be arrived" with a **Notify me** button), numbered pages.

**Product page**
- Image gallery, price with original price and saving, quantity, "Only 5 items left".
- **Store Pickup (1-2 working days)** and **Island wide Delivery (2-6 working days)**.
- Installment price line ("Up to 24" months, monthly amount) linked to PayKoko customer education.
- Compare, Product Details and Review tabs, a full technical specification table, share buttons (Facebook, Messenger, X, WhatsApp, Viber).

**Services and policies**
- **Branches and service centres page** with a map and 10 locations: Colombo 03, Kiribathgoda, Nugegoda, Battaramulla, Negombo, Moratuwa, Kandy, Galle, Kalutara, Matara.
- **Delivery:** courier only, Sri Lanka only. 2-5 working days (local cards) or 3-7 days (foreign cards). Charges by zone and weight: Colombo MC Rs. 125 first kg (Rs. 70 each extra kg), rest of Western Province Rs. 250 (Rs. 125), other provinces Rs. 500 (Rs. 250). No same-day or 2-hour option.
- **FAQ and help center:** order status via "Track Order" on My Orders, return/replace item, payment modes, how to place an order, a contact form. The FAQ says customers must be registered users to shop.
- **Gift vouchers:** 3 vouchers (Rs. 5,000, 10,000, 25,000), currently "To be arrived".
- **Flash Deals** and **Credit card offers** pages exist but show 0 items right now.
- Google reCAPTCHA is used on pages.

## 3. Observations

- The current site is **ahead of the three shortlisted designs (C, A, L)** on: laptop attribute filters, "Notify me", product reviews tab, installment pricing, store-pickup timing on the product page, branch list, card offers and gift vouchers.
- The designs are ahead on: visual design, mega-menu, quick view, a guided finder (C), compare page (A), wishlist drawer (L).
- Technical: a leftover seasonal script error (`Snowfall is not defined`) appears on every page, and several asset requests return 404.
- Several pages are empty at present (Flash Deals, Card Offers), so the new site should handle empty states gracefully.

---

## 4. Officeworks sections mCentre does NOT need

| Officeworks section | Reason |
|---|---|
| Print + Create (custom printing, photos, T-shirts, posters, wedding stationery) | mCentre sells printers and toner but offers no print service |
| 2-hour click and collect, 2-hour metro delivery (Uber Eats), same-day delivery | mCentre uses courier delivery (2-6 days) and branch pickup (1-2 days) |
| OnePass membership, Flybuys points, prize draws | No membership or points scheme |
| Price Beat Guarantee | Not an mCentre promise (confirm with the business before adding) |
| Officeworks for Business / for Education storefronts | Single storefront (revisit only if bulk or quote orders are planned) |
| Stationery, Furniture, Paper, Art and Craft, Workplace Supplies, Back to School menus | mCentre has 11 IT, print and appliance categories. Seasonal items such as Black Friday can be banners |
| Tech Services (Geeks2U, Upgrade+) and "Extra cover" protection plans | mCentre relies on manufacturer warranty (2-3 years) and its own service centres |
| In-store kiosks, passport and ID photos, film processing, PrintMe | Not offered |
| Apple Pay, Afterpay, Zip | Not used locally. Use cards, bank transfer and installments (PayKoko) |
| Sponsored product placements (retail media) | Not needed |
| Postcode-based "shopping method" drawer | Delivery is by zone. A branch picker plus delivery area is enough |
| Scam warnings, eCatalogues, product recalls pages | Not relevant at this size |

## 5. Officeworks ideas worth keeping, adapted

| Officeworks idea | mCentre version |
|---|---|
| Promise strip under the header | mCentre's own promises: islandwide delivery, secure payments, installments, manufacturer warranty, WhatsApp support |
| Store selector | Pick one of the 10 branches for pickup, show stock by branch, link to the branches page |
| Mega-menu with columns | The 11 categories with sub-categories and counts |
| Brand navigation | A proper **Brands page** (about 60 brands) and brand tiles |
| Attribute filters, compare, notify me | Needed: laptops, monitors and printers are spec-driven. The current site already has them |
| Service row (track order, returns, branches) | Track order, return/replace, find a branch, warranty info |
| AI assistant | Optional. WhatsApp is the real support channel. A guided finder fits better |
| Frequently-bought-together | Low priority (toner with printers, bags with laptops) |
| Ratings and reviews | Keep (the current site has a Review tab), but low priority until there are reviews |
| Clean 4-step checkout with stripped-down header | Keep, with local payment options and delivery by zone |
