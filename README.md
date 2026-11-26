# Algebratronics website

Company website for [algebratronics.com](https://algebratronics.com). Built with Next.js as a fully static site and hosted on GitHub Pages.

## How publishing works

- Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site (`pnpm build` → `out/`) and publishes it to GitHub Pages.
- This repo is the GitHub Pages site of the `algebratronics` organization (`algebratronics.github.io`), so it owns the custom domain `algebratronics.com`. The domain is verified for the organization.
- Every other public repo in the `algebratronics` organization with Pages turned on is served automatically at `algebratronics.com/<repo-name>/`. That is how the apps on the Tools page are published. New app repos must be created in the organization, not on a personal account.

## Adding a tool

1. In the app's repo, turn on GitHub Pages and make sure the app is built for the base path `/<repo-name>/`.
2. Add an entry to `lib/data/tools.ts`. The Tools page and sitemap pick it up on the next deploy.
3. Don't create a page in this site with the same name as a tool repo, since both would use the same URL.

## Rules for this repo

- The site must stay static: no API routes, server actions or middleware (`output: "export"` in `next.config.mjs`).
- The code is public. Never commit passwords, SMTP logins or private API keys. The Web3Forms key in `lib/site-config.ts` is public by design.

## Local development

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # static output in ./out
```
