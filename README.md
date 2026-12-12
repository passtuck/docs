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

The site is a user guide for people who use Passtuck. Technical documentation for developers lives in the README of each code repository.

```
src/
├── guide/      What Passtuck is, getting started
├── vault/      Folders, entries, requests by link, password check, trash
├── team/       Members, roles, access, change approval, activity log, settings
├── account/    2FA, unlock, recovery, sessions, profile
├── apps/       Web, desktop, browser extension, Telegram
├── import/     Import guides for every source, export and backup
├── security/   How Passtuck protects data
├── plans.md, faq.md, open-source.md
├── en/         The same pages in English
└── .vuepress/  Config, styles, logo, favicon, Open Graph image
```

Write for people, not developers: use the labels from the app interface, describe what to click and what happens, and keep code and internals out. Every page has a `title` and `description` in its front matter: they become the page title, meta description and Open Graph tags.

## Deploy

Railway builds the `Dockerfile` on every push to `main`: VuePress builds the site and nginx serves it (`nginx.conf.template`, port from `PORT`). Point `docs.passtuck.com` to the service in Railway → Settings → Networking.

## Contributing

Fixes and new pages are welcome. Change a page in both languages when you can. See the [contributing guide](https://docs.passtuck.com/en/dev/contributing.html).

## License

Copyright © 2026 Passtuck. Licensed under the [GNU AGPL-3.0](LICENSE). "Passtuck" and the Passtuck logo are trademarks of the project and are not covered by the license.
