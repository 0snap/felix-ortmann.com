# My personal webpage

This is a personal project for my webpage [felix-ortmann.com](https://felix-ortmann.com). It's a very minimal setup and focuses on easy implementation and hosting.

The site is built with [Astro](https://astro.build/) and plain CSS. English lives at `/`, German at `/de/`. Content shared by both languages is in `content/*.yaml` (journey data, stack, contact), texts per language in `content/en/` and `content/de/`, UI strings and routes in `src/lib/i18n.ts`. A journey entry missing in one language fails the build. Icons come from [Iconify](https://icon-sets.iconify.design/) via `src/lib/icons.ts`.

- `nvm use && npm install`
- `npm run dev` - local dev server
- `npm run build` - static build to `dist/`
- `npm run deploy` - build and push `dist/` to GitHub Pages
- `npm run validate` / `npm run a11y` - HTML validation and accessibility check of the build (a11y needs `npm run preview` running)

CI: every push runs type check and build (`.github/workflows/quick.yml`); pull requests to `master` additionally run HTML validation, link check and accessibility checks (`.github/workflows/full.yml`).
