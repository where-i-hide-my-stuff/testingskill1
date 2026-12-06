# AUREL – luxury watch experience (concept)

A fictional Swiss watchmaker. Built with React, TypeScript and Vite. Concept project, not a real shop.

Live site: https://where-i-hide-my-stuff.github.io/testingskill1/

## Photos

Drop files into `public/images/` named exactly as the placeholder label shows (for example `hero-main.jpg` or `.webp`). Until a file exists, a labelled placeholder is shown.

## Themes

Two themes, switched by the button in the header (the choice is remembered in the browser):

- **Sand** (default): beige background, dark brown text, brown accent.
- **Dark**: the original black and gold.

Colors live as CSS variables at the top of `src/styles.css` (`:root` for Sand, `:root[data-theme=dark]` for Dark), and the toggle logic is in `src/theme.ts`.

## Develop

```
npm install
npm run dev        # local site
npm run build      # typecheck + production build into dist/
```

## How it deploys

- Host: GitHub Pages, served straight from `main` (repository Settings -> Pages -> Source: **Deploy from a branch**, branch `main`, folder `/docs`). No workflow and no `gh-pages` branch.
- The built site lives in `docs/` and is committed. To publish a change:

```
npm run build      # typechecks, then writes the site into docs/
git add -A && git commit -m "Update site" && git push origin main
```

- Vite `base` is `/testingskill1/` (project site, see `vite.config.ts`). If you move to a custom domain or a user site, change it to `/`.
- Routing uses `HashRouter` (URLs look like `/#/collection`), so deep links and refresh work on GitHub Pages without a 404 workaround.

## Rollback

1. `git revert <bad-commit-hash>` (or `git revert <hash>..HEAD` for several). Because `docs/` is committed, this restores the old site too.
2. `git push origin main`
3. Wait about a minute for Pages to refresh.

Known-good versions are tagged (`v1.0.0`, ...). To inspect one: `git checkout v1.0.0`.
