# Design L: what is done and what still needs improving

Date: 22 Dec 2026
Based on: `Design-Comparison-C-A-L.md` (section 5.3 and 10), `Design-C-Improvement-List.md`, `Design-A-Improvement-List.md`.
Status: Round 1 (foundation) committed on 22 Dec 2026. Page identity done, not yet committed.

Legend: **Done** = working in L. **Partial** = there but needs polish. **Open** = not built.

## Approach
L started as a 4-page template (home, shop, product, checkout) with its own small code base. Like A, L now uses the shared engine from C and A, with L's own look: red accent, black "All Category" bar, permanent category sidebar and hero on the home page, facts strip, square edges, Poppins font. The old L files were replaced; they are still in git history.

## A. What L was chosen for (kept)
| Feature | Status | Note |
|---|---|---|
| Wish list drawer, heart on cards, move from cart | Done | Now uses the shared wish list. |
| Top utility bar | Done | Branch picker, track order, phone, WhatsApp, help, sign-in added. |
| "All Category" bar with flyout | Done | Now uses the multi-column mega-menu. |
| Permanent category sidebar and hero on home | Done | Kept. |
| Catalogue facts strip (real counts) | Done | Kept. |
| Grid/list toggle, filters with counts | Done | Comes from the shared shop page. |
| LKR / English links | Dropped | They were placeholders. |

## B. Weaknesses named in the comparison
| Weakness | Status | Note |
|---|---|---|
| No compare | Done | Tick on cards, tray, compare page (4 products). |
| No assistant | Done | "Ask us" assistant and "Help me choose" finder. |
| "Find a Store" only jumped to the footer | Done | Real branches page and branch picker. |
| "My Account" was a placeholder | Done | Sign-in and account page (demo only). |
| Only 4 pages | Done | 13 pages: added account, branches, brands, compare, help, legal, offers, toner, 404. |
| Generic look, little identity | Done | Product, checkout and account pages now have L's own look (22 Dec 2026): black tab and step bars with red active states, black page title band with a red rule, square panels with a black top rule, uppercase headings with a red square marker, uppercase buttons. Checked in light and dark, desktop and 375px. |
| No promo banners beyond two | **Open** | Add campaign banners if the business has them. |

## C. Features now shared with C and A
Smart search with typo correction and recent searches, mobile menu drawer, cart add-ons and save for later, delivery estimate by district, promo code box, cookie banner with Choose, footer payment and social icons, brand logo tiles, extra sorts (best selling), product page tabs and reviews, quote and help centre, toner finder, 404 page. Business terms that mCentre has not published are shown as "to be confirmed".

## D. Next rounds for L
1. (Done 22 Dec 2026) 768px and dark-mode check of all 13 pages: no sideways scroll, no broken images, text contrast tested on every visible line. Fixed: header icons and search box at tablet width, breadcrumb and counts in the black page band, active category chip, offer tiles, help menu active item, branch "Closed now" label, nav link highlight, grey text tones. 375px phone pass of all 13 pages done the same day, light and dark: no sideways scroll, no broken images, no low-contrast text. Fixed: WhatsApp button had lost its styling in L (now bottom-left again, Ask us bottom-right), larger tap areas for footer links, breadcrumbs, card tools, slider dots, tabs and small buttons, skip link readable in dark mode. Filled-in checkout checked at 375px.
2. (Done) Product, checkout and account pages have their own L identity.
3. Home page: add the compare and wish icons to cards, check the sidebar widgets at 1024px, hero keyboard pause.
4. Keyboard walk of the category menu and finder.
5. Real brand logos on the home page (the images are copied, tiles not added to L's home).
