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

- Host: GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `main`. There is no `gh-pages` branch.
- One-time setting (done by the owner): repository Settings → Pages → Source: **GitHub Actions**.
- Build command `npm run build`, published folder `dist`, project root `/`.
- Vite `base` is `/testingskill1/` (project site, see `vite.config.ts`). If you move to a custom domain or a user site, change it to `/`.
- Routing uses `HashRouter` (URLs look like `/#/collection`), so deep links and refresh work on GitHub Pages without a 404 workaround.

## Rollback (3 steps)

1. `git revert <bad-commit-hash>` (or `git revert <hash>..HEAD` for several).
2. `git push origin main`
3. Wait for the "Deploy to GitHub Pages" run in the Actions tab to finish (about a minute).

Known-good versions are tagged (`v1.0.0`, …). To inspect one: `git checkout v1.0.0`.
