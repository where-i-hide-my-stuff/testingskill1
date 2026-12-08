# Launch checklist

Last audited: 2026-12-07. Live site: https://where-i-hide-my-stuff.github.io/testingskill1/

This merges three checklists (legal and accessibility, launch, and security) into one place. Numbers match the original lists (A1 to A20, B1 to B20, C1 to C20). Duplicate items are cross-referenced, not counted once.

**Score: 15 done, 28 not applicable, 20 still open** (out of 63 items).

How to read it: `[x]` means finished or not applicable, `[ ]` means there is something left to do. Status words: **Done**, **N/A** (does not apply to this static concept site), **Partial** (some of it is done), **To do**, **Decision** (needs a choice from you). The fixes are ordered in [PLAN.md](PLAN.md).

> The security list (Section C) is about apps with servers, logins and databases. This site is static files on GitHub Pages, so almost all of it does not apply today. It is kept here so it can be re-run if a backend is ever added.


## Section A: Legal and accessibility

Source: the first checklist (screenshots 1 to 3).

- [ ] **A1. Privacy policy** (**To do**): No privacy page exists. Needs a short one: no cookies, bag saved only in your own browser (localStorage), fonts (see A9). Same item as B1.
- [ ] **A2. Terms & conditions** (**To do**): No terms page. Same item as B2. Must say clearly this is a fictional concept, nothing is sold.
- [x] **A3. Cookie policy** (**N/A**): The site sets no cookies. One sentence in the privacy policy is enough.
- [x] **A4. Cookie consent** (**N/A**): No cookies or trackers, so no banner is needed. Becomes needed if analytics or Google Fonts stay (see A9, B19).
- [x] **A5. Refund policy** (**N/A**): Nothing is sold. Needed only if this ever becomes a real shop.
- [x] **A6. Form consent** (**N/A**): The site has no forms.
- [x] **A7. Only necessary data** (**Done**): Collects nothing. The only stored data is the bag, in the visitor's own browser.
- [x] **A8. Analytics tracking** (**Done**): None installed. See B19 for the decision to add one.
- [ ] **A9. Third-party embeds** (**To do**): The one third-party request is Google Fonts (sends each visitor's IP to Google). Self-host the two fonts instead (@fontsource).
- [ ] **A10. Accessibility** (**Partial**): axe-core scan of all 12 routes found 3 issue types: hidden drawer/menu still focusable (serious, every page), card link names do not match visible text (serious), heading levels skip (moderate). No skip link, no focus trap in the drawer.
- [ ] **A11. Alt text** (**Partial**): Same item as B10: three photos get an alt made from the file name, and the placeholder label text is exposed to screen readers.
- [ ] **A12. Color contrast** (**Partial**): Same item as B13: all text pairs pass WCAG AA except accent text on the drawer background (4.33:1, needs 4.5:1).
- [x] **A13. Keyboard-friendly forms** (**N/A**): No forms. The keyboard problems that do exist are listed under A10.
- [x] **A14. Clear button labels** (**Done**): Swatches, Remove and Close buttons all have clear names. (Card link names are tracked under A10.)
- [x] **A15. Remove fake reviews** (**Done**): There are no reviews or testimonials on the site.
- [x] **A16. Unsupported claims** (**Done**): Claims like "Swiss made" and "50 m" are fiction, and the concept notice appears in the footer, on the Story page and on the social preview. Re-check if it ever becomes real.
- [x] **A17. Business details** (**N/A**): No real business behind the site. If real: legal name, address, contact and tax number.
- [x] **A18. Image copyright** (**Done**): All images are original drawings made for this project. Fonts (Cormorant Garamond, Jost) are open licence (SIL OFL). Still add a LICENSE file (see plan).
- [ ] **A19. Applicable local laws** (**Decision**): Owner is in Lebanon; EU visitors bring GDPR into play only through third-party requests (A9). Not legal advice; check with a professional before any commercial use.
- [ ] **A20. Other legal risks** (**Decision**): The name "AUREL" has not been checked for trademark conflicts. Do a search before any commercial use.

## Section B: Launch checklist

Source: the second checklist (screenshot 6).

- [ ] **B1. Privacy policy page** (**To do**): See A1.
- [ ] **B2. Terms page** (**To do**): See A2.
- [x] **B3. API keys off the front end** (**Done**): There are no keys or secrets in the code, and the secret scan is clean. There is no backend.
- [x] **B4. Force HTTPS** (**Done**): GitHub Pages "Enforce HTTPS" is on (checked through the API).
- [x] **B5. Cookie banner (if you need one)** (**Done**): Not needed: no cookies are set. Revisit if analytics is added.
- [ ] **B6. Meta title and description on every page** (**Partial**): Titles are set per page ("Collection – AUREL"). There is only one static description for all pages.
- [x] **B7. Social preview image** (**Done**): 1200x630 og-image.jpg plus Open Graph and Twitter tags.
- [x] **B8. Favicon** (**Done**): SVG favicon plus 32 px PNG and an Apple touch icon.
- [ ] **B9. Sitemap and robots.txt** (**To do**): Neither file exists. Note that #/ routes are not indexed by search engines (see plan, phase 4).
- [ ] **B10. Alt text on every image** (**Partial**): Hero, studio and parts photos have good alt. Workshop, mountains and gears photos use the file name as alt. The placeholder span (file name) is read by screen readers.
- [ ] **B11. Compress images** (**Partial**): 31 JPEGs, 2.5 MB in total, largest 156 KB, all lazy-loaded. Fine, but WebP would cut roughly a third.
- [x] **B12. Check load speed** (**Done**): Home page: 4 requests, about 392 KB before compression (JS is about 90 KB once Pages compresses it), largest paint about 0.2-0.4 s in a local test.
- [ ] **B13. Fix color contrast** (**Partial**): See A12 (one failing pair).
- [x] **B14. Test on mobile** (**Done**): Checked at 390 px wide: no sideways scrolling, galleries and strips stack. A real-phone check is still a good idea.
- [ ] **B15. Custom 404 page** (**Partial**): Unknown #/ routes show an in-app "Page not found". Other bad URLs get GitHub's default 404 (no 404.html).
- [x] **B16. Fix broken links** (**Done**): Crawled all 12 routes: no failed requests. There are no external links.
- [x] **B17. Form validation** (**N/A**): No forms.
- [x] **B18. Spam protection on forms** (**N/A**): No forms.
- [ ] **B19. Analytics** (**Decision**): None installed. Decide: leave off, or add a cookie-free one (GoatCounter or Plausible) and mention it in the privacy policy.
- [ ] **B20. One clear call to action per page** (**Partial**): Product and Bag pages are good. Story page has none. Home has two buttons (collection, story).

## Section C: Security (pen-test list)

Source: the third checklist (screenshots 4 and 5). Every item is checked against what this site actually is.

- [x] **C1. HTTP/2 Rapid Reset** (**N/A**): Server-side attack. There is no server of our own; GitHub's CDN handles it.
- [x] **C2. 52-char username** (**N/A**): No usernames or accounts.
- [x] **C3. SAML bypass** (**N/A**): No single sign-on.
- [x] **C4. nOAuth email spoof** (**N/A**): No OAuth login.
- [x] **C5. GraphQL aliases** (**N/A**): No GraphQL API.
- [x] **C6. 2FA code replay** (**N/A**): No accounts or two-factor codes.
- [x] **C7. ReDoS regex** (**N/A**): No regular expressions run on user input (checked the source).
- [x] **C8. JWT alg confusion** (**N/A**): No JWTs or sessions.
- [x] **C9. Request smuggling** (**N/A**): No proxy or backend of our own.
- [x] **C10. Cache poisoning** (**N/A**): Static files only; nothing in the cache depends on user input.
- [x] **C11. Spoofed IP header** (**N/A**): No IP-based logic.
- [x] **C12. Views bypass RLS** (**N/A**): No database.
- [x] **C13. Math.random tokens** (**N/A**): No tokens are generated.
- [x] **C14. Timing attack** (**N/A**): No secrets are compared.
- [x] **C15. Padding oracle** (**N/A**): No encryption code.
- [x] **C16. Prototype pollution** (**N/A**): No user-controlled object merging. npm audit reports 0 vulnerabilities in dependencies.
- [x] **C17. Template injection** (**N/A**): React escapes output; no dangerouslySetInnerHTML, innerHTML or eval in the source.
- [x] **C18. XXE file read** (**N/A**): No XML parsing (the future sitemap is a static file).
- [x] **C19. WebSocket hijack** (**N/A**): No sockets (only the dev server uses one, on localhost).
- [x] **C20. Unicode = SPOTIFY** (**N/A**): No usernames or emails to normalise.

## Extra items found during the audit

- [ ] **X1. Revoke the personal access token that was shared in a chat** (**To do**): GitHub, Settings, Developer settings, Personal access tokens, Delete.
- [x] **X2. Dependencies have no known vulnerabilities** (**Done**): `npm audit` reports 0 vulnerabilities. Re-run before each release.
- [ ] **X3. Turn on Dependabot alerts** (**Decision**): Repository Settings, Code security. Free; emails you if a dependency gets a known hole.

## What the audit looked at

- Source code search for keys, cookies, storage, forms, external links, `innerHTML`, regular expressions.
- GitHub Pages settings through the API (HTTPS enforced, public, no custom domain, no licence file).
- WCAG contrast ratios for every text and background colour pair in the theme.
- axe-core accessibility scan of 12 routes (home, collection, story, bag, 7 watches, one unknown route).
- Crawl of those routes for failed requests, a mobile-width layout check (390 px), and a speed measurement of the home page.
- `npm audit` for dependency vulnerabilities.

