<div align="left">

![Hawk Banner](https://bucket.s3.silvercottage.dev/logos/hawk/hawk-logo.svg)

# **Hawk**

_Themeable, pluggable command-palette search UI for static sites, powered by Pagefind._

[![license](https://img.shields.io/gitlab/license/staticcanvas/hawk?style=flat-square&logo=gitlab&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://gitlab.com/staticcanvas/hawk)
[![gitlab-pipeline](https://img.shields.io/gitlab/pipeline-status/staticcanvas/hawk?style=flat-square&logo=gitlab&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://gitlab.com/staticcanvas/hawk/-/pipelines)
[![codecov](https://codecov.io/gl/staticcanvas/hawk/branch/v0.44.3-release/graph/badge.svg?token=)](https://codecov.io/gl/staticcanvas/hawk)
[![gitlab-issues](https://img.shields.io/gitlab/issues/open/staticcanvas/hawk?style=flat-square&logo=gitlab&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://gitlab.com/staticcanvas/hawk/-/work_items?sort=created_date&state=opened&first_page_size=20)

[![gitlab-release](https://img.shields.io/gitlab/v/release/staticcanvas/hawk?style=flat-square&logo=gitlab&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://gitlab.com/staticcanvas/hawk/-/releases/permalink/latest)
[![gitlab-tag](https://img.shields.io/gitlab/v/tag/staticcanvas/hawk?style=flat-square&logo=gitlab&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://gitlab.com/staticcanvas/hawk/-/tags)

[![npm-version](https://img.shields.io/npm/v/@staticcanvas/hawk?style=flat-square&logo=npm&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://www.npmjs.com/package/@staticcanvas/hawk)
[![npm-downloads](https://img.shields.io/npm/dw/@staticcanvas/hawk?style=flat-square&logo=npm&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://www.npmjs.com/package/@staticcanvas/hawk)

[![jsr-version](https://img.shields.io/jsr/v/%40staticcanvas/hawk?style=flat-square&logo=jsr&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://jsr.io/%40staticcanvas/hawk)
[![jsdelivr-hitsperweek](https://img.shields.io/jsdelivr/npm/hw/@staticcanvas/hawk?style=flat-square&logo=jsdelivr&labelColor=%235f8575&color=%237fffd4&logoColor=%230bea59)](https://cdn.jsdelivr.net/package/npm/@staticcanvas/hawk)

[![docs-badge](https://bucket.s3.silvercottage.dev/misc/badges/docs.svg)](https://staticcanvas.github.io/hawk/)
[![playground-badge](https://bucket.s3.silvercottage.dev/misc/badges/playground.svg)](https://staticcanvas.github.io/hawk/playground)
[![gallery-badge](https://bucket.s3.silvercottage.dev/misc/badges/gallery.svg)](https://staticcanvas.github.io/hawk/themes)

</div>

---

## **Overview**

Hawk adds a keyboard-accessible search palette to a static site using its Pagefind index. Theme and animation plugins let the palette match the site.

<details>
<summary><strong>📚Table of Contents</strong></summary>

- [Overview](#overview)
- [Features](#features)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Build from source](#build-from-source)
- [Acknowledgments](#acknowledgments)
- [Resources](#resources)
- [Contributing](#contributing)
- [Links](#links)
- [Development & NPM Scripts](#development-npm-scripts)
- [License](#license)

</details>

## **Features**

- **Pagefind-backed** — chunked, lazily-loaded, typo-tolerant search index.
- **Scale-safe result hydration** — bounded concurrent fragment loading and progressive rendering
  keep Hawk's network and DOM work predictable for both small and very large indexes.
- **Developer-configured tabs** — auto-derived category pills, or explicit Pagefind-filter tabs.
- **Fit / medium / compact** density modes with a slideout control and a saved preference.
- **Two-pane keyboard navigation** — Tab between input, filters, results, and preview.
- **Configurable layout** — scale, position, offset, columns, and a JS-driven breakpoint.
- **Theme and animation plugin systems** — a TypeFlow typewriter driver ships built-in, alongside
  a zero-dependency instant driver.
- **Search operators** — narrow results with `tags:API`, `author:"Ada Lovelace"`, or
  `filter:category=Guides`, and change order with `sort:date:desc`.
- **Result metadata** — dates, tags, related pages, and a pin system, each independently themeable
  and configurable.
- **Built-in trigger element** and Pagefind attribution, so no hand-built markup is required.
- **Accessible by default** — a real modal focus trap, graceful fallback if Pagefind fails to
  load, and full i18n via `config.strings`.

See [Resources](#resources) below for the full feature reference.

## **Installation**

```bash
npm install @staticcanvas/hawk
npm install --save-dev pagefind
# Optional: the official TypeFlow animation driver
npm install @staticcanvas/typeflow
```

`pagefind` is a real dependency (hawk has nothing to search without an index).
`@staticcanvas/typeflow` is an optional peer dependency — only needed when importing Hawk's
official TypeFlow animation adapter. Hawk core and the TypeFlow visual theme remain independent.

## **Quick start**

```js
import { HawkSearch } from '@staticcanvas/hawk';
import '@staticcanvas/hawk/css';

new HawkSearch({
  index: '/pagefind/',
  preload: true,
  trigger: { container: 'body' },
});
```

`preload: true` warms Pagefind and the initial results during idle time after page load.
Remove it to load search on first use.

The **Result density** button beside Escape slides Fit, Medium, and Compact out to the left.
Hawk remembers the visitor's choice. Set `headerControls.density.layout` to `'inline'` for
always-visible buttons or `'dropdown'` for a vertical list. Set `headerControls.density` to
`false` to hide the size control while keeping Escape.

Try `tags: Pagefind sort:date:desc` to browse tagged pages newest first. A space after an
operator's colon shows a badge while you type its value. Edit the badge as ordinary input text.
`category:guides` matches `Guides` regardless of case. Use `case:category=Guides` to require exact
case. Result dates are hidden by default. Set `showResultDate: true` to show them.

The default TypeFlow preview reveal animates only visible content. The rest of the preview is
ready to scroll as soon as the page content loads.

Hawk hydrates Pagefind result fragments in ordered batches: up to 6 requests run concurrently,
the first completed batch renders immediately, and loading stops once `maxResults` is filled.
Large or exclusion-heavy indexes are bounded to `maxCandidateResults` candidates (by default,
three times `maxResults`). Both limits are configurable; see the
[API reference](https://staticcanvas.github.io/hawk/api/).

`trigger` renders Hawk's own search button. See [Getting started](https://staticcanvas.github.io/hawk/getting-started/)
in the docs for the full TypeFlow-themed setup, frontmatter/metadata mapping, and every config
option.

## **Build from source**

```bash
git clone https://github.com/staticcanvas/hawk.git
cd hawk
npm install
npm run build   # core + optional (theme-typeflow, animation-typeflow, debug, metrics) bundles
npm test        # vitest, jsdom
```

To build and preview the docs site itself (Hugo + Pagefind, requires
[Hugo](https://gohugo.io/) on `PATH`):

```bash
npm run docs:serve
```

See [Development & NPM Scripts](#development-npm-scripts) for the full script reference.

## **Acknowledgments**

Hawk's development and distribution are supported by these services:

- [jsDelivr](https://www.jsdelivr.com/) — open-source CDN delivery.
- [UNPKG](https://unpkg.com/) — CDN delivery for npm packages.
- [npm](https://www.npmjs.com/) — package registry and distribution.
- [JSR](https://jsr.io/) — JavaScript and TypeScript package registry.
- [Shields.io](https://shields.io/) — project and status badges.
- [GitHub](https://github.com/) — source hosting, CI/CD, releases, and documentation hosting.
- [Codecov](https://codecov.io/) — test coverage reporting.

## **Resources**

- **Documentation**: https://staticcanvas.github.io/hawk/
- **Playground**: https://staticcanvas.github.io/hawk/playground/
- **API reference**: [`docs/content/api.md`](docs/content/api.md)
- **Guides**: [Pagefind setup, tabs, and inline filters](docs/content/guides/pagefind-setup.md) ·
  [Density and keyboard navigation](docs/content/guides/density-and-navigation.md) ·
  [Theming](docs/content/guides/theming.md) ·
  [Animation plugins](docs/content/guides/animation-plugins.md) ·
  [Pins, the built-in trigger, and attribution](docs/content/guides/pins-and-embedding.md)
- **Architecture**: [`architecture/README.md`](architecture/README.md) (design rationale) ·
  [`plugin-system.md`](architecture/plugin-system.md) ·
  [`theme-interface.md`](architecture/theme-interface.md) ·
  [`animation-driver-interface.md`](architecture/animation-driver-interface.md)
- **Changelog**: [`CHANGELOG.md`](CHANGELOG.md)
- **Issues**: https://github.com/staticcanvas/hawk/issues

## **Contributing**

Contributions are welcome. For a substantial change, first open an
[issue](https://github.com/staticcanvas/hawk/issues) to discuss the proposal. For smaller fixes:

1. Fork the project, then clone your fork: `git clone https://github.com/YOUR_USERNAME/hawk.git`.
2. Enter the checkout: `cd hawk`.
3. Install the locked dependencies: `npm ci`.
4. Create a branch from `develop`: `git switch develop && git switch -c feature/feature-name`.
5. Make your changes, then run `npm run lint` and `npm test`.
6. Commit and push: `git commit -m 'Add feature name' && git push -u origin feature/feature-name`.
7. Open a pull request targeting `develop`:

   [<img src="https://img.shields.io/badge/Open_Pull_Request-github-orange?style=for-the-badge&logo=github" alt="Open a GitHub pull request">](https://github.com/staticcanvas/hawk/compare/develop...)

## **Links**

- [GitHub repository](https://github.com/staticcanvas/hawk)
- [Issue tracker](https://github.com/staticcanvas/hawk/issues)
- [npm package](https://www.npmjs.com/package/@staticcanvas/hawk)
- [JSR package](https://jsr.io/@staticcanvas/hawk)

## **Development & NPM Scripts**

| Script                                           | Purpose                                                                                                                                                                                                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                                    | Vite dev server                                                                                                                                                                                                                               |
| `npm run serve:demo`                             | Opens the local web utility demo in Vite                                                                                                                                                                                                      |
| `npm run build`                                  | Builds core + optional (`theme-typeflow`, `animation-typeflow`, `debug`, `metrics`) bundles                                                                                                                                                   |
| `npm run dev:typeflow`                           | Builds hawk and copies the bundle + a preview Pagefind index into the sibling typeflow checkout's docs site, for live prototyping                                                                                                             |
| `npm run pagefind:index`                         | Wraps `pagefind --site <dir>` — see `scripts/pagefind-index.mjs`                                                                                                                                                                              |
| `npm test` / `npm run test:coverage`             | Vitest (jsdom) — unit coverage                                                                                                                                                                                                                |
| `npm run test:bun` / `npm run test:coverage:bun` | Bun test runner, with optional coverage                                                                                                                                                                                                       |
| `npm run test:e2e`                               | Playwright, real Chromium against a real built docs site + Pagefind index (not a fixture) — builds the docs site with a `localhost` `baseURL` override first. Runs as a required browser check in [GitHub Actions](.github/workflows/ci.yml). |
| `npm run lint` / `npm run lint:fix`              | ESLint                                                                                                                                                                                                                                        |
| `npm run format`                                 | Formats the repository with Prettier                                                                                                                                                                                                          |
| `npm run docs:build` / `npm run docs:serve`      | Builds and serves hawk's own Hugo docs site                                                                                                                                                                                                   |
| `npm run themes:css`                             | Generates one small standalone CSS file per gallery/template theme into `docs/static/assets/themes/` — see `scripts/generate-theme-css.mjs`                                                                                                   |
| `npm run docs:scss`                              | Compiles `docs/static/assets/scss/*.scss` into `docs/static/assets/docs.css`/`playground.css` — see `scripts/compile-docs-scss.mjs`. Also runs automatically as part of `docs:build`/`docs:serve`                                             |
| `npm run check:size`                             | Enforces the gzip bundle size budget                                                                                                                                                                                                          |
| `npm run check:jsr`                              | Validates the JSR package configuration and dry-run contents                                                                                                                                                                                  |
| `npm run validate:release`                       | CI release-artifact validation                                                                                                                                                                                                                |
| `npm run check:quality`                          | Builds, checks the bundle size, and runs the Vitest suite                                                                                                                                                                                     |
| `npm run bench:size`                             | Compares bundle sizes against a selected Git reference                                                                                                                                                                                        |

## **License**

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

CI and release setup is documented in [GitHub Actions](.github/CI.md).
