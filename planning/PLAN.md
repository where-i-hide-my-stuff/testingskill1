# Plan: finishing the project

This turns every open item in [CHECKLIST.md](CHECKLIST.md) into work, in the order that makes sense. Item numbers (A10, B6, ...) point back to the checklist. Last updated: 2026-12-07.

**Where we are:** the site is live and works. What is left is accessibility fixes, two legal pages, removing the one third-party request (Google Fonts), and a few small extras.

**Rule for every phase:** one commit per phase, `npm run build` must pass, tick the boxes in CHECKLIST.md in the same commit, then push to `main` (the live site updates on its own).

## Phase 1: Accessibility and quick fixes

Biggest value for the least effort. Everything here is code in `app/src/`.

| Fix | Closes | Notes |
|---|---|---|
| Hidden bag drawer and menu must not be focusable (`inert` or `visibility: hidden` when closed) | A10 | axe "serious" on every page |
| Trap keyboard focus inside the drawer while open, and return focus to the Bag button on close | A10 | Escape already closes it |
| Add a "Skip to content" link | A10 | |
| Remove `aria-label` on collection cards so the link name matches the visible text | A10 | axe "serious" |
| Fix heading levels (card titles `h3` under `h1` should be `h2`) | A10 | axe "moderate" |
| Give the workshop, mountains and gears photos real alt text, and hide the file-name placeholder from screen readers | A11, B10 | |
| Fix the one failing contrast pair: accent text on the drawer background is 4.33:1, needs 4.5:1 (darken the accent slightly and re-check) | A12, B13 | |
| Write a short meta description per page, updated next to the existing per-page title | B6 | |
| Add a call to action on the Story page ("See the collection") | B20 | |
| Tag the release `v1.2.0` | | rollback point |

Who: Claude can do all of it. Effort: one session.

## Phase 2: Legal pages

| Fix | Closes | Notes |
|---|---|---|
| Privacy page at `#/privacy`: no cookies set, bag saved only in your own browser, which fonts load from where, no analytics (or which one, if chosen) | A1, A3, B1 | keep it short and in plain words |
| Terms page at `#/terms`: concept project, nothing is sold, no real prices or products | A2, B2 | |
| Footer links to both pages | A1, A2 | |
| Make the "concept, not a real shop" notice more visible than the footer alone | A16 | |
| Add a `LICENSE` file | A18 | **Decision:** MIT for the code is the usual choice; say how the drawn images may be used |

Who: Claude drafts, you read it and approve the wording. These pages are not legal advice.

## Phase 3: Remove Google Fonts

| Fix | Closes | Notes |
|---|---|---|
| Install `@fontsource/cormorant-garamond` and `@fontsource/jost`, import only the weights in use (Cormorant 400, 500, 400 italic; Jost 300, 400, 500), delete the Google `<link>` tags from `app/index.html` | A9, A4 | no third-party requests left, no cookie banner ever needed for fonts, slightly faster |
| Re-check the network log shows zero requests to other domains | A9 | |

Who: Claude. Effort: small. Do this before or together with Phase 2 so the privacy page is accurate.

## Phase 4: Discoverability

| Fix | Closes | Notes |
|---|---|---|
| `robots.txt` and `sitemap.xml` in `app/public/` | B9 | |
| `404.html` that matches the site (shown for bad URLs outside the app) | B15 | |
| **Decision:** the site uses `#/` routes, which search engines ignore, so only the home page can be found in Google. If you want each watch page to be searchable, switch to normal URLs and use the 404.html redirect trick for GitHub Pages | B9 | skip if search traffic does not matter for a concept project |

## Phase 5: Images and speed

| Fix | Closes | Notes |
|---|---|---|
| Convert images to WebP (keep JPEG as fallback) and re-compress the largest ones | B11 | about a third smaller |
| Run Lighthouse on the live URL and record the scores here | B12 | |

## Phase 6: Decisions and housekeeping (you)

| Item | Closes | What to do |
|---|---|---|
| Revoke the personal access token that was shared in a chat | X1 | GitHub, Settings, Developer settings, Personal access tokens |
| Turn on Dependabot alerts | X3 | Repository Settings, Code security |
| Analytics: leave off, or add a cookie-free one (GoatCounter, Plausible) | B19, A8 | if added, mention it in the privacy page |
| Trademark search for "AUREL" | A20 | only needed before any commercial use |
| Local law check | A19 | only needed before any commercial use |

## If this ever becomes a real shop

These are marked N/A today and become real work: refund policy (A5), business details (A17), checkout and contact forms with consent, validation and spam protection (A6, A13, B17, B18), cookie consent if any tracking is added (A4), and substantiating or removing claims like "Swiss made" (A16). Adding any backend, login or database means re-running all of Section C of the checklist.

## Definition of done

Every `[ ]` in CHECKLIST.md is either ticked or has a written decision next to it, `npm run build` passes, the axe scan reports no violations on all 12 routes, and the network log shows no third-party requests.
