# AUREL – luxury watch experience (concept)

A fictional Swiss watchmaker. Built with React, TypeScript and Vite. Concept project, not a real shop.

Live site: https://where-i-hide-my-stuff.github.io/testingskill1/

## Photos

Drop files into `public/images/` named exactly as the placeholder label shows (for example `hero-main.jpg` or `.webp`). Until a file exists, a labelled placeholder is shown.

## Develop

```
npm install
npm run dev        # local site
npm run build      # typecheck + production build into dist/
```

## How it deploys

- Host: GitHub Pages, served from the `gh-pages` branch (repository Settings -> Pages -> Source: **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`). There is no GitHub Actions workflow.
- Deploys are manual: build locally, then push the contents of `dist/` to `gh-pages`:

```
npm run build
cd dist && touch .nojekyll
git init -b gh-pages && git add -A && git commit -m "Deploy"
git push -f <repo-url> gh-pages
```

- Vite `base` is `/testingskill1/` (project site, see `vite.config.ts`). If you move to a custom domain or a user site, change it to `/`.
- Routing uses `HashRouter` (URLs look like `/#/collection`), so deep links and refresh work on GitHub Pages without a 404 workaround.

## Rollback

1. `git checkout <known-good-commit-or-tag>` (for example `v1.0.0`) and run `npm ci && npm run build`.
2. Deploy that build to `gh-pages` with the steps above.
3. Wait about a minute for GitHub Pages to refresh.

Known-good versions are tagged (`v1.0.0`, ...).
