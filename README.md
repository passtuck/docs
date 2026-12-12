<p align="center">
  <img src="src/.vuepress/public/og.png" alt="Passtuck on a phone and in the browser" width="100%">
</p>

<h1 align="center">Passtuck documentation</h1>

<p align="center">
  Source of <a href="https://docs.passtuck.com">docs.passtuck.com</a>, built with VuePress.<br>
  <b>English</b> pages live in <code>src/en/</code>, <b>Ukrainian</b> pages in <code>src/</code>.
</p>

## Run locally

Requirements: Node.js 22+.

```bash
npm install
npm run dev
```

Open `http://localhost:8080`. `npm run build` writes the static site into `src/.vuepress/dist/`.

## Structure

```
src/
├── guide/      What Passtuck is and its features
├── apps/       Desktop app, browser extension, Telegram bot
├── import/     Import guides for every supported source
├── security/   Security model and security policy
├── faq/        Questions and answers
├── dev/        Self-hosting, architecture, API, building the clients
├── en/         The same pages in English
└── .vuepress/  Config, styles, logo, favicon, Open Graph image
```

Every page has a `title` and `description` in its front matter: they become the page title, meta description and Open Graph tags. FAQ pages also carry `FAQPage` structured data. The sitemap and `robots.txt` are generated on build.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages at `docs.passtuck.com` (`.github/workflows/deploy.yml`). In the repository settings choose **Pages → Source: GitHub Actions**, and point a `CNAME` record for `docs.passtuck.com` to `passtuck.github.io`.

## Contributing

Fixes and new pages are welcome. Change a page in both languages when you can. See the [contributing guide](https://docs.passtuck.com/en/dev/contributing.html).

## License

Copyright © 2026 Passtuck. Licensed under the [GNU AGPL-3.0](LICENSE). "Passtuck" and the Passtuck logo are trademarks of the project and are not covered by the license.
