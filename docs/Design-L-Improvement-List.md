# Design L: what is done and what still needs improving

Date: 22 Dec 2026
Based on: `Design-Comparison-C-A-L.md` (section 5.3 and 10), `Design-C-Improvement-List.md`, `Design-A-Improvement-List.md`.
Status: Round 1 (foundation) done on 22 Dec 2026. Nothing is committed yet.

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
| Generic look, little identity | **Open** | Needs a distinct L look on product, checkout and account pages (as done for A). |
| No promo banners beyond two | **Open** | Add campaign banners if the business has them. |

## C. Features now shared with C and A
Smart search with typo correction and recent searches, mobile menu drawer, cart add-ons and save for later, delivery estimate by district, promo code box, cookie banner with Choose, footer payment and social icons, brand logo tiles, extra sorts (best selling), product page tabs and reviews, quote and help centre, toner finder, 404 page. Business terms that mCentre has not published are shown as "to be confirmed".

## D. Next rounds for L
1. Check every page at 375px, 768px and dark mode (not done yet for L).
2. Give product, checkout and account pages their own L identity.
3. Home page: add the compare and wish icons to cards, check the sidebar widgets at 1024px, hero keyboard pause.
4. Keyboard walk of the category menu and finder.
5. Real brand logos on the home page (the images are copied, tiles not added to L's home).
