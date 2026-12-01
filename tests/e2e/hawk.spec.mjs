import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';

const packageDocument = JSON.parse(
  readFileSync(new URL('../../package.json', import.meta.url), 'utf8')
);

// Start on a blank page so the shared homepage setup cannot preload Pagefind first.
test('warms the production index before opening search without taking focus', async ({ page }) => {
  const moduleRequests = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.endsWith('/pagefind.js'))
      moduleRequests.push(request.url());
  });
  await page.goto('getting-started/index.html');
  await expect(page.locator('.hawk-result-item').first()).toBeAttached();
  await expect(page.locator('.hawk-modal')).toBeHidden();
  await expect(page.locator('.hawk-modal-input')).not.toBeFocused();
  expect(moduleRequests).toHaveLength(1);
  await page.locator('[data-search-trigger]').first().click();
  await expect(page.locator('.hawk-modal')).toBeVisible();
  await expect(page.locator('.hawk-result-item').first()).toBeVisible();
  expect(moduleRequests).toHaveLength(1);
});

test('opening search can retry a failed background module request', async ({ page }) => {
  let requests = 0;
  await page.route((url) => url.pathname.endsWith('/pagefind.js'), async (route) => {
    requests++;
    if (requests === 1) await route.abort();
    else await route.continue();
  });
  await page.goto('getting-started/index.html');
  await expect(page.locator('.hawk-load-error')).toBeAttached();
  await expect(page.locator('.hawk-modal')).toBeHidden();
  await page.locator('[data-search-trigger]').first().click();
  await expect(page.locator('.hawk-result-item').first()).toBeVisible();
  expect(requests).toBe(2);
});

test('late chrome modules do not replay navigation that has already painted', async ({
  page,
}) => {
  let releaseTypeflow;
  const delayedTypeflow = new Promise((resolve) => {
    releaseTypeflow = resolve;
  });
  await page.route('**/webutil/libs/typeflow.mjs', async (route) => {
    await delayedTypeflow;
    await route.continue();
  });
  await page.goto('getting-started/', { waitUntil: 'commit' });
  const navigation = page.locator('[data-typeflow-target]');
  await expect(navigation.first()).toBeVisible();
  await page.waitForFunction(() => performance.getEntriesByType('paint').length > 0);
  await page.evaluate(() => {
    window.chromeReplayCount = 0;
    window.chromeReplayObserver = new MutationObserver((records) => {
      window.chromeReplayCount += records.filter((record) => record.type === 'childList').length;
    });
    document.querySelectorAll('[data-typeflow-target]').forEach((target) => {
      window.chromeReplayObserver.observe(target, { childList: true, subtree: true });
    });
  });
  releaseTypeflow();
  await page.waitForLoadState('load');
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  );
  expect(await page.evaluate(() => window.chromeReplayCount)).toBe(0);
  await expect(page.locator('[data-typeflow-target="toc"]')).toContainText('Install');
});

test('content stays visible when scroll enhancements arrive after the viewer', async ({
  page,
}) => {
  let releaseScroll;
  const delayedScroll = new Promise((resolve) => {
    releaseScroll = resolve;
  });
  await page.route('**/assets/js/scroll-effects.js', async (route) => {
    await delayedScroll;
    await route.continue();
  });
  await page.goto('index.html', { waitUntil: 'commit' });
  const card = page.locator('[data-reveal]').first();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS('opacity', '1');
  releaseScroll();
  await page.waitForLoadState('load');
  await expect(card).toHaveClass(/is-revealed/);
  await expect(card).not.toHaveClass(/is-reveal-pending/);
  const laterCard = page.locator('.guide-card[data-reveal]').last();
  await expect(laterCard).toHaveClass(/is-reveal-pending/);
  await laterCard.scrollIntoViewIfNeeded();
  await expect(laterCard).toHaveCSS('opacity', '1');
});

test('server-rendered sections remain readable without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto('index.html');
    const cards = page.locator('[data-reveal]');
    expect(await cards.count()).toBeGreaterThan(0);
    for (const card of await cards.all()) {
      await expect(card).toHaveCSS('opacity', '1');
    }
  } finally {
    await context.close();
  }
});

/**
 * Real-browser coverage against hawk's own docs site — its actual production mount
 * (docs/layouts/_default/baseof.html), a real built Pagefind index over real content, not a
 * synthetic fixture or jsdom. Complements tests/hawk.test.js's unit coverage, which never
 * exercises a real browser, real layout, or a real Pagefind index.
 */
test.describe('hawk against a real Pagefind index in a real browser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('index.html');
  });

  test('opens via the trigger button and via Ctrl+K, and Escape closes it', async ({ page }) => {
    const modal = page.locator('.hawk-modal');
    await expect(modal).toBeHidden();

    await page.locator('[data-search-trigger]').first().click();
    await expect(modal).toBeVisible();
    await expect(page.locator('.hawk-modal-input')).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();

    await page.keyboard.press('Control+k');
    await expect(modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });

  test('playground can omit individual size buttons in its live preview', async ({ page }) => {
    await page.goto('playground/index.html');
    await page.locator('#pg-size-compact').uncheck();
    await page.locator('[data-playground-trigger]').first().click();
    const preview = page.locator('#hawk-playground-search');
    await expect(preview).toBeVisible();
    await expect(preview.locator('[data-density="compact"]')).toHaveCount(0);
    await preview.locator('.hawk-density-slideout > summary').click();
    await expect(preview.locator('[data-density="fit"]')).toBeVisible();
    await expect(preview.locator('[data-density="medium"]')).toBeVisible();
  });

  test('the default homepage and playground examples enable background preload', async ({ page }) => {
    const minimal = page.locator('.hero-minimal-usage');
    for (const [tab, panel] of [
      [null, minimal],
      ['ESM', page.locator('#install-panel-esm')],
      ['UMD', page.locator('#install-panel-umd')],
    ]) {
      if (tab) await page.getByRole('tab', { name: tab, exact: true }).click();
      const code = panel.locator('pre code');
      await expect(code).toContainText('preload: true');
      expect(await panel.locator('[data-copy-text]').getAttribute('data-copy-text')).toBe(
        (await code.textContent()).trimEnd()
      );
    }

    await page.goto('playground/index.html');
    await expect(page.locator('#pg-preload')).toBeChecked();
    await expect(page.locator('#pg-code-output')).toContainText('"preload": true');
  });

  test('documentation code blocks expose a working copy control', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text) => {
            window.__copiedCode = text;
          },
        },
      });
    });
    await page.goto('getting-started/index.html');

    const copyButton = page.locator('.code-copy-btn').first();
    await expect(copyButton).toBeVisible();
    await copyButton.click();
    await expect(copyButton).toHaveText('Copied');
    await expect.poll(() => page.evaluate(() => window.__copiedCode)).toContain('npm install');
  });

  test('framework examples use the docs palette in both themes', async ({ page }) => {
    await page.goto('guides/pagefind-setup/');
    const examples = [
      ['go-html-template', '.nt', '.k', '.s'],
      ['astro', '.pl-ent', '.pl-k', '.pl-s'],
      ['liquid', '.pl-ent', '.pl-k', '.pl-s'],
      ['njk', '.pl-ent', '.pl-k', '.pl-s'],
    ];
    const readColors = async () => {
      const colors = [];
      for (const [language, ...selectors] of examples) {
        const code = page.locator(`.doc-content .chroma [data-lang="${language}"]`);
        const tokens = await code.evaluate(
          (block, selectors) =>
            selectors.map((selector) => getComputedStyle(block.querySelector(selector)).color),
          selectors
        );
        expect(new Set(tokens).size).toBe(selectors.length);
        colors.push(tokens);
      }
      return colors;
    };
    const dark = await readColors();
    await page.getByRole('button', { name: 'Toggle light/dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const light = await readColors();
    for (const [index, palette] of light.entries()) expect(palette).not.toEqual(dark[index]);
  });

  test('interior navigation keeps group labels inert and serves tracked branding', async ({
    page,
  }) => {
    await page.goto('getting-started/index.html');

    const logo = page.locator('.brand-logo');
    await expect(logo).toBeVisible();
    await expect
      .poll(() => logo.evaluate((image) => image.complete && image.naturalWidth > 0))
      .toBe(true);

    const sidebar = page.locator('.doc-sidebar');
    await expect(sidebar.locator('.sidebar-group-label')).toHaveText('Resources');
    await expect(sidebar.getByRole('link', { name: 'Resources', exact: true })).toHaveCount(0);

    const sidebarTargets = await sidebar
      .locator('a')
      .evaluateAll((links) => links.map((link) => new URL(link.href).pathname));
    expect(sidebarTargets).toContain('/public-e2e/getting-started/');
    expect(sidebarTargets).toContain('/public-e2e/downloads/');
    expect(new Set(sidebarTargets).size).toBeGreaterThan(10);

    await sidebar.getByRole('link', { name: 'Downloads', exact: true }).click();
    await expect(page).toHaveURL(/\/downloads\/$/);
    await expect(page.locator('h1')).toContainText('Downloads');
  });

  test('the homepage release line and logo-title lockup use the compact centered hero', async ({
    page,
  }) => {
    const release = page.locator('.hero-release');
    const titleRow = page.locator('.hero-title-row');
    const logo = titleRow.locator('.hero-logo');
    const title = titleRow.locator('.hero-title');

    await expect(release).toHaveText(`Version v${packageDocument.version} released · MIT License`);
    await expect(logo).toBeVisible();
    await expect(title).toHaveText('hawk.js');

    const layout = await page.evaluate(() => {
      const hero = document.querySelector('.hero');
      const row = document.querySelector('.hero-title-row').getBoundingClientRect();
      const logoBox = document.querySelector('.hero-logo').getBoundingClientRect();
      const titleBox = document.querySelector('.hero-title').getBoundingClientRect();
      return {
        paddingTop: Number.parseFloat(getComputedStyle(hero).paddingTop),
        paddingBottom: Number.parseFloat(getComputedStyle(hero).paddingBottom),
        releaseMarginTop: Number.parseFloat(
          getComputedStyle(document.querySelector('.hero-release')).marginTop
        ),
        rowCenter: row.left + row.width / 2,
        viewportCenter: window.innerWidth / 2,
        verticallyAligned: Math.abs(
          logoBox.top + logoBox.height / 2 - (titleBox.top + titleBox.height / 2)
        ),
      };
    });
    expect(layout.paddingTop).toBeGreaterThanOrEqual(48);
    expect(Math.abs(layout.paddingTop - layout.paddingBottom)).toBeLessThanOrEqual(1);
    expect(layout.releaseMarginTop).toBeGreaterThan(0);
    expect(Math.abs(layout.rowCenter - layout.viewportCenter)).toBeLessThanOrEqual(2);
    expect(layout.verticallyAligned).toBeLessThanOrEqual(2);
  });

  test('homepage feature cards link to their relevant documentation', async ({ page }) => {
    const cards = page.locator('.feature-grid .feature-card');
    const links = cards.locator('.feature-card__link');
    await expect(cards).toHaveCount(9);
    await expect(links).toHaveCount(9);
    await expect(links.nth(0)).toHaveAttribute('href', /pagefind-setup\/$/);
    await expect(links.nth(2)).toHaveAttribute('href', /guides\/theming\/$/);
    await expect(links.nth(4)).toHaveAttribute('href', /guides\/animation-plugins\/$/);
    await expect(links.nth(7)).toHaveAttribute('href', /guides\/pins-and-embedding\/$/);
    await expect(links.nth(8)).toHaveAttribute('href', /getting-started\/$/);
    await expect(cards.locator('.feature-index svg')).toHaveCount(9);
  });

  test('homepage capability cards use scalable icons and semantic emphasis', async ({ page }) => {
    const cards = page.locator('.feature-card');
    const icons = cards.locator('.feature-index svg');
    await expect(cards).toHaveCount(9);
    await expect(icons).toHaveCount(9);
    await expect(icons.first()).toHaveAttribute('viewBox', '0 0 24 24');
    await expect(cards.locator('p strong')).toHaveCount(9);
    await expect(cards.locator('p em')).toHaveCount(8);
    await expect(icons.first()).toHaveCSS('stroke-linecap', 'round');
    await expect(page.locator('.feature-heading h3')).toHaveText("Hawk's features");
  });

  test('homepage headings, guides, demo note, and footer retain their editorial layout', async ({
    page,
  }) => {
    const guideMarkers = page.locator('.guide-card__index');
    await expect(guideMarkers.first()).not.toHaveText(/^\d+$/);
    await expect(guideMarkers.first()).toHaveCSS('font-family', /Rubik Spray Paint/);

    const comment = page.locator('.home-note__comment');
    await expect(comment).toContainText('This site’s own search box');
    await expect(comment.locator(':scope > span')).toHaveText(['/*', '*/']);
    await expect(comment.getByRole('link', { name: 'Playground' })).toHaveAttribute(
      'href',
      '/public-e2e/playground/'
    );

    const footerColumns = page.locator('.footer-grid > .footer-column');
    await expect(footerColumns.locator('strong')).toHaveText([
      'Resources',
      'Documentation',
      'Project',
    ]);
    await expect(page.locator('.footer-grid > *')).toHaveCount(4);

    await page.setViewportSize({ width: 1024, height: 900 });
    const compactGuidePositions = await page
      .locator('.guide-card')
      .evaluateAll((cards) => cards.slice(0, 2).map((card) => card.getBoundingClientRect().left));
    expect(Math.abs(compactGuidePositions[0] - compactGuidePositions[1])).toBeLessThanOrEqual(2);

    await page.setViewportSize({ width: 1280, height: 900 });
    const wideGuidePositions = await page
      .locator('.guide-card')
      .evaluateAll((cards) => cards.slice(0, 2).map((card) => card.getBoundingClientRect().left));
    expect(Math.abs(wideGuidePositions[0] - wideGuidePositions[1])).toBeGreaterThan(2);
  });

  test('docs, modal, tables, and playground do not overflow phone or tablet viewports', async ({
    page,
  }) => {
    for (const width of [360, 390, 768, 960, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('index.html');
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(width);

      await page.goto('guides/theming/index.html');
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(width);
      await expect(page.locator('.doc-content table').first()).toBeVisible();

      await page.locator('[data-search-trigger]').first().click();
      const dialogBox = await page.locator('.hawk-modal-dialog').boundingBox();
      expect(dialogBox.width).toBeLessThanOrEqual(width);
      await page.keyboard.press('Escape');

      await page.goto('playground/index.html');
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(width);
      await expect(page.locator('.page-shell--playground')).toHaveCount(1);
      await expect(page.locator('.doc-page--playground .doc-header')).toHaveCount(0);

      await page.goto('themes/index.html');
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(width);
    }
  });

  test('the mobile table of contents is a native disclosure with breakpoint state recovery', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 900 });
    await page.goto('api/index.html');

    const disclosure = page.locator('[data-toc-disclosure]');
    const summary = disclosure.locator('summary');
    await expect(disclosure).toBeVisible();
    await expect(disclosure).not.toHaveAttribute('open', '');
    expect((await summary.boundingBox()).height).toBeGreaterThanOrEqual(44);

    await summary.click();
    await expect(disclosure).toHaveAttribute('open', '');
    await expect(disclosure.locator('a[href^="#"]').first()).toBeVisible();

    await page.setViewportSize({ width: 960, height: 900 });
    await expect(summary).toBeVisible();
    await expect(disclosure).toHaveAttribute('open', '');

    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(disclosure).toHaveAttribute('open', '');
    await expect(summary).toBeHidden();

    await page.setViewportSize({ width: 360, height: 900 });
    await expect(disclosure).not.toHaveAttribute('open', '');
  });

  test('the mobile documentation menu replaces the logo and resets across breakpoints', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 900 });
    await page.goto('getting-started/index.html');

    const menu = page.locator('[data-mobile-nav]');
    const summary = menu.locator('summary');
    await expect(page.locator('.header-start > .brand')).toBeHidden();
    await expect(summary).toBeVisible();
    expect((await summary.boundingBox()).height).toBeGreaterThanOrEqual(44);
    await summary.click();
    await expect(menu).toHaveAttribute('open', '');
    await expect(menu.locator('a', { hasText: 'Playground' })).toBeVisible();
    await expect(menu.locator('a', { hasText: 'API reference' })).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(360);

    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open', '');
    await expect(summary).toBeFocused();

    await summary.click();
    await page.setViewportSize({ width: 960, height: 900 });
    await expect(menu).toHaveAttribute('open', '');
    await expect(summary).toBeVisible();
    await expect(page.locator('.header-start > .brand')).toBeHidden();

    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(menu).not.toHaveAttribute('open', '');
    await expect(summary).toBeHidden();
    await expect(page.locator('.header-shortcuts a')).toHaveText([
      'Get started',
      'Playground',
      'API reference',
    ]);
    await expect(page.locator('.header-start > .brand')).toHaveAttribute(
      'href',
      /getting-started\/$/
    );
    expect((await page.locator('.search-trigger-btn').boundingBox()).width).toBeLessThanOrEqual(
      180
    );
    await expect
      .poll(() =>
        page.evaluate(() => {
          const shortcuts = document.querySelector('.header-shortcuts');
          const github = document.querySelector('[aria-label="Hawk on GitHub"]');
          return Boolean(
            shortcuts.compareDocumentPosition(github) & Node.DOCUMENT_POSITION_FOLLOWING
          );
        })
      )
      .toBe(true);
  });

  test('theme gallery mounts one isolated profile at a time', async ({ page }) => {
    await page.goto('themes/index.html');
    const cards = page.locator('[data-gallery-theme]');
    const playgroundLinks = page.locator('.theme-gallery-playground');
    await expect(cards).toHaveCount(25);
    await expect(playgroundLinks).toHaveCount(25);
    await expect(page.locator('[data-gallery-theme="midnight-wave"]')).toContainText(
      'Midnight Wave'
    );
    await expect(playgroundLinks.nth(1)).toHaveAttribute(
      'href',
      /playground\/?\?preset=pastel-dusk$/
    );

    await cards.nth(1).click();
    await expect(page.locator('.hawk-modal:visible')).toHaveCount(1);
    await expect(cards.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Escape');

    await cards.nth(2).click();
    await expect(page.locator('.hawk-modal:visible')).toHaveCount(1);
    await expect(cards.nth(2)).toHaveAttribute('aria-pressed', 'true');

    await page.keyboard.press('Escape');
    const simpleDark = page.locator('[data-gallery-theme="simple-dark"]');
    await simpleDark.click();
    const simpleModal = page.locator('.hawk-modal:visible');
    await expect(simpleModal).toHaveAttribute('data-hawk-position', 'top-center');
    await expect(simpleModal).toHaveAttribute('data-hawk-density', 'compact');
    await expect(simpleModal.locator('.hawk-modal-body')).toHaveAttribute('data-hawk-columns', '1');
    await expect(simpleModal.locator('.hawk-modal-dialog')).toHaveCSS(
      'background-color',
      'rgba(11, 13, 17, 0)'
    );
    await expect(simpleModal.locator('.hawk-modal-dialog')).toHaveCSS(
      'border-color',
      'rgba(255, 255, 255, 0)'
    );
    await expect(simpleModal.locator('.hawk-modal-dialog')).toHaveCSS('box-shadow', 'none');
    await expect(simpleModal.locator('.hawk-modal-backdrop')).toHaveCSS(
      'backdrop-filter',
      'blur(14px)'
    );
  });

  test('Minimal keeps discovery links and puts keyboard-accessible sizes beside Escape', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto('themes/index.html');
    await page.locator('[data-gallery-theme="minimal"]').click();
    const modal = page.locator('.hawk-modal:visible');
    const input = modal.locator('.hawk-modal-input');
    const disclosure = modal.locator('.hawk-density-disclosure.hawk-density-slideout');
    const summary = disclosure.locator('summary');
    const compact = disclosure.getByRole('button', { name: 'Compact' });
    await expect(input).toBeFocused();
    await input.fill('frontmatter');
    for (const group of ['matches', 'pages', 'headings']) {
      await expect(modal.locator(`[data-hawk-discovery-group="${group}"] a`).first()).toBeVisible();
    }
    await expect(disclosure.locator('.hawk-density-btn').first()).toBeHidden();
    const toggleBounds = await summary.boundingBox();
    const escapeBounds = await modal.locator('.hawk-modal-esc').boundingBox();
    expect(toggleBounds.y).toBeCloseTo(escapeBounds.y, 0);
    expect(toggleBounds.x + toggleBounds.width).toBeLessThan(escapeBounds.x);
    expect(toggleBounds.height).toBeGreaterThanOrEqual(44);

    await page.keyboard.press('Tab');
    await expect(summary).toBeFocused();
    await expect(summary).toHaveAccessibleName('Result density');
    await page.keyboard.press('Enter');
    const fit = disclosure.getByRole('button', { name: 'Fit', exact: true });
    const medium = disclosure.getByRole('button', { name: 'Medium', exact: true });
    await expect(fit).toHaveAttribute('aria-pressed', 'true');
    await expect(disclosure.locator('.hawk-density-toggle')).toHaveCSS('opacity', '1');
    const fitBounds = await fit.boundingBox();
    const mediumBounds = await medium.boundingBox();
    const compactBounds = await compact.boundingBox();
    const expandedToggleBounds = await summary.boundingBox();
    const expandedEscapeBounds = await modal.locator('.hawk-modal-esc').boundingBox();
    expect(fitBounds.x).toBeLessThan(mediumBounds.x);
    expect(mediumBounds.x).toBeLessThan(compactBounds.x);
    expect(compactBounds.x + compactBounds.width).toBeLessThan(expandedToggleBounds.x);
    expect(compactBounds.y + compactBounds.height / 2).toBeCloseTo(
      expandedToggleBounds.y + expandedToggleBounds.height / 2,
      0
    );
    expect(expandedToggleBounds.x).toBeCloseTo(toggleBounds.x, 0);
    expect(expandedEscapeBounds.x).toBeCloseTo(escapeBounds.x, 0);
    await page.keyboard.press('Tab');
    await expect(fit).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(summary).toBeFocused();
    await expect(fit).toBeHidden();
    await expect(modal).toBeVisible();

    await summary.click();
    await compact.click();
    await expect(summary).toBeFocused();
    await expect(modal).toHaveAttribute('data-hawk-density', 'compact');
    await expect(compact).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(modal).toHaveCount(0);
  });

  test('Minimal opens in the playground with its slideout layout and discovery settings', async ({ page }) => {
    await page.goto('playground/?preset=minimal');
    await expect(page.locator('#pg-theme-preset')).toHaveValue('minimal');
    await expect(page.locator('#pg-density-layout')).toHaveValue('slideout');
    for (const field of ['row', 'matches', 'pages', 'headings']) {
      await expect(page.locator('#pg-discovery-' + field)).toBeChecked();
    }
    await page.locator('[data-playground-trigger]').first().click();
    await expect(page.locator('#hawk-playground-search .hawk-density-slideout')).toBeVisible();
  });

  test('a gallery preset hydrates the editable playground controls', async ({ page }) => {
    await page.goto('playground/index.html?preset=paper-mint');

    await expect(page.locator('#pg-status')).toContainText('preset: Paper mint');
    await expect(page.locator('#pg-position')).toHaveValue('center');
    await expect(page.locator('#pg-density')).toHaveValue('fit');
    await expect(page.locator('#pg-scale')).toHaveValue('0.94');
    await expect(page.locator('#pg-reveal-animation')).toHaveValue('fade');
    await expect(page.locator('[data-hawk-token="--hawk-accent"]')).toHaveValue('#008f6c');
    await expect(page.locator('[data-hawk-token="--hawk-bg-canvas"]')).toHaveValue('#f5faf8');
  });

  test('template themes keep preview surfaces distinct in dark and light palettes', async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('themes/index.html');
    for (const theme of ['metro-dark', 'glacier-blue']) {
      await page.locator(`[data-gallery-theme="${theme}"]`).click();
      const modal = page.locator('.hawk-modal:visible');
      const input = modal.locator('.hawk-modal-input');
      await expect(input).toBeFocused();
      await input.fill('frontmatter');
      await expect(modal.locator('.hawk-result-item').first()).toBeVisible();
      await page.waitForLoadState('networkidle');
      const surfaces = await modal.evaluate((root) => ({
        dialog: getComputedStyle(root.querySelector('.hawk-modal-dialog')).backgroundColor,
        preview: getComputedStyle(root.querySelector('.hawk-preview-pane')).backgroundColor,
      }));
      expect(surfaces.preview).not.toBe(surfaces.dialog);
      await expect(modal.locator('.hawk-modal-input')).toHaveCSS('color-scheme', theme === 'glacier-blue' ? 'light' : 'dark');
      const inheritedTabAccent = await modal.evaluate((root) => getComputedStyle(root.querySelector('[data-filter="all"]')).getPropertyValue('--hawk-tab-accent').trim());
      expect(inheritedTabAccent).toBe('');
      await modal
        .locator('.hawk-modal-dialog')
        .screenshot({ path: testInfo.outputPath(`${theme}.png`), animations: 'disabled' });
      await page.keyboard.press('Escape');
      await expect(modal).toBeHidden();
    }
  });

  test('playground TypeFlow controls use the Hawk wrapper defaults', async ({ page }) => {
    await page.goto('playground/index.html');

    for (const id of ['title', 'anchor', 'content']) {
      await expect(page.locator(`#pg-tf-${id}-style`)).toHaveValue('zoom-in-space');
      await expect(page.locator(`#pg-tf-${id}-direction`)).toHaveValue('left');
      await expect(page.locator(`#pg-tf-${id}-speed`)).toHaveValue('2');
      await expect(page.locator(`#pg-tf-${id}-cursor`)).toHaveValue('');
    }
    await expect(page.locator('#pg-tf-title-cursor-blink')).not.toBeChecked();
    await expect(page.locator('#pg-tf-anchor-cursor-blink')).not.toBeChecked();
    await expect(page.locator('#pg-tf-rotate-type-style')).toHaveValue('zoom-in-space');
    await expect(page.locator('#pg-tf-rotate-type-speed')).toHaveValue('2');
    await expect(page.locator('#pg-tf-rotate-type-cursor')).toHaveValue('');
    await expect(page.locator('#pg-tf-rotate-type-cursor-blink')).not.toBeChecked();
    await expect(page.locator('#pg-tf-rotate-erase-speed')).toHaveValue('2');
  });

  test('every playground color token has a live Pickr swatch without losing gradients', async ({
    page,
  }) => {
    await page.goto('playground/index.html');

    // 22 single-color tokens (each with a swatch) plus the 3 backdrop scrim tokens — gradient,
    // opacity, blur — that aren't a single pickable color and so have no swatch (see the
    // Backdrop scrim fieldset in docs/layouts/playground/single.html).
    const inputs = page.locator('[data-hawk-token]');
    const swatches = page.locator('[data-pickr-trigger]');
    await expect(inputs).toHaveCount(25);
    await expect(swatches).toHaveCount(22);
    await expect(swatches.first()).toHaveCSS('background-color', 'rgb(54, 69, 79)');

    await swatches.first().click();
    await expect(page.locator('.pcr-app.visible')).toBeVisible();
    await page.keyboard.press('Escape');

    const firstInput = inputs.first();
    await firstInput.fill('linear-gradient(135deg, #111827, #20e3b2)');
    await expect(swatches.first()).toHaveCSS(
      'background-image',
      /linear-gradient\(135deg, rgb\(17, 24, 39\), rgb\(32, 227, 178\)\)/
    );
    await expect(firstInput).toHaveValue('linear-gradient(135deg, #111827, #20e3b2)');
  });

  test('typing a real query returns a real result with a working preview', async ({ page }) => {
    await page.locator('[data-search-trigger]').first().click();
    await page.locator('.hawk-modal-input').fill('pagefind');

    // "matching result", not just "a result exists" — eagerResults' own unfiltered listing (its
    // counter reads "N entries", not "N matching results") can otherwise satisfy a looser check
    // before this debounced query's own results replace it; see #executeSearch's
    // #searchGeneration comment in hawk.js.
    await expect(page.locator('.hawk-modal-counter')).toContainText('matching result');
    const firstResult = page.locator('.hawk-result-item').first();
    await expect(firstResult).toBeVisible();

    // The preview pane renders real fetched page content, not just Pagefind's excerpt.
    await expect(page.locator('.hawk-preview-content')).not.toHaveText('');
  });

  test('TypeFlow renders long previews immediately and reveals only the visible blocks', async ({ page }) => {
    const inspectPreview = () => page.evaluate(async () => {
      const { HawkAnimationTypeflow } = await import('./webutil/libs/hawk-animation-typeflow.mjs');
      const pane = document.createElement('aside');
      pane.className = 'hawk-preview-pane';
      pane.style.cssText = 'position:fixed;top:0;width:400px;height:200px;overflow:auto';
      const content = document.createElement('div');
      content.className = 'hawk-preview-content';
      pane.append(content);
      document.body.append(pane);

      try {
        const html = '<p><a href="/guide/" target="_blank">Guide</a></p>'
          + '<p>Long preview paragraph with enough text to span more than one line.</p>'.repeat(300)
          + '<pre><code><span class="k">const</span> lastLine = true;</code></pre>'
          + '<p><a href="java&#9;script:void(0)" onclick="return false">Rejected link</a></p>';
        const controller = HawkAnimationTypeflow.typeContent(content, html);
        const { top, bottom } = pane.getBoundingClientRect();
        const animations = content.getAnimations({ subtree: true });
        const summary = {
          paragraphs: content.querySelectorAll('p').length,
          highlightedTail: content.querySelector('pre code .k')?.textContent,
          scrollable: pane.scrollHeight > pane.clientHeight,
          safeLink: content.querySelector('a').getAttribute('rel'),
          rejectedLink: content.querySelector('p:last-child a').getAttributeNames(),
          animated: animations.length,
          offscreenEffect: animations.some(({ effect }) => {
            const rect = effect.target.getBoundingClientRect();
            return rect.top < top || rect.bottom > bottom;
          }),
        };
        pane.scrollTop = pane.scrollHeight;
        pane.dispatchEvent(new Event('scroll'));
        return {
          ...summary,
          cancelled: controller ? !(await controller.promise).completed : false,
          remaining: content.getAnimations({ subtree: true }).length,
        };
      } finally {
        pane.remove();
      }
    });

    const preview = await inspectPreview();
    expect(preview).toMatchObject({
      paragraphs: 302,
      highlightedTail: 'const',
      scrollable: true,
      safeLink: 'noopener noreferrer',
      rejectedLink: [],
      offscreenEffect: false,
      cancelled: true,
      remaining: 0,
    });
    expect(preview.animated).toBeGreaterThan(0);
    expect(preview.animated).toBeLessThanOrEqual(8);

    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await inspectPreview()).toMatchObject({ paragraphs: 302, animated: 0, remaining: 0 });
  });

  test('frontmatter tags appear above the excerpt and dates stay hidden by default', async ({
    page,
  }) => {
    await page.locator('[data-search-trigger]').first().click();
    await page.locator('.hawk-modal-input').fill('frontmatter');
    await expect(page.locator('.hawk-modal-counter')).toContainText('matching result');

    const result = page.locator('.hawk-result-item[href*="pagefind-setup"]').first();
    await expect(result).toBeVisible();
    await expect(result.locator('.hawk-result-date')).toHaveCount(0);
    await expect(result.locator('.hawk-result-tag')).toContainText([
      'Pagefind',
      'metadata',
      'frontmatter',
    ]);
    await expect(result.locator('.hawk-result-meta + .hawk-result-desc')).toBeVisible();
  });

  test('typed operators show inset badges and filter the real Pagefind index', async ({ page }) => {
    await page.locator('[data-search-trigger]').first().click();
    const input = page.locator('.hawk-modal-input');
    const badges = page.locator('.hawk-query-badge');
    await input.fill('tags: ');
    await expect(badges).toHaveText(['tags:']);
    await expect(badges.first()).toBeVisible();
    await expect(badges.first()).toHaveAttribute('data-pending', '');
    await input.fill('tags: "related pages"');
    await expect(badges).toHaveText(['tags: "related pages"']);
    const badgePaint = await badges.first().evaluate((badge) => {
      const style = getComputedStyle(badge, '::before');
      return {
        background: style.backgroundColor,
        outline: style.boxShadow,
        left: style.insetInlineStart,
        right: style.insetInlineEnd,
      };
    });
    expect(badgePaint.background).not.toBe('rgba(0, 0, 0, 0)');
    expect(badgePaint.outline).not.toBe('none');
    expect(badgePaint).toMatchObject({ left: '-2px', right: '-2px' });

    const query = 'tags: "related pages" filter:category=Guides sort:date:asc frontmatter';
    await input.fill(query);
    await expect(badges).toHaveText(['tags: "related pages"', 'filter:category=Guides', 'sort:date:asc']);
    await expect(page.locator('.hawk-result-item[href*="pagefind-setup"]').first()).toBeVisible();
    await expect(page.locator('.hawk-result-item:not([href*="pagefind-setup"])')).toHaveCount(0);
    const alignment = await input.evaluate((field) => {
      const inputBounds = field.getBoundingClientRect();
      const badgeBounds = field.parentElement.querySelector('.hawk-query-badge').getBoundingClientRect();
      return {
        inset:
          badgeBounds.left >= inputBounds.left &&
          badgeBounds.right <= inputBounds.right &&
          badgeBounds.top >= inputBounds.top &&
          badgeBounds.bottom <= inputBounds.bottom,
        verticalOffset: Math.abs(
          badgeBounds.top + badgeBounds.height / 2 - inputBounds.top - inputBounds.height / 2
        ),
      };
    });
    expect(alignment.inset).toBe(true);
    // The inline badge and the native input use different font boxes.
    expect(alignment.verticalOffset).toBeLessThan(2);
    await expect(input).toHaveValue(query);

    await input.fill('case:category=guides frontmatter');
    await expect(page.locator('.hawk-results-pane .hawk-empty')).toBeVisible();
    await input.fill('category:guides frontmatter');
    await expect(page.locator('.hawk-result-item[href*="pagefind-setup"]').first()).toBeVisible();
    await input.fill('case:category=Guides frontmatter');
    await expect(badges).toHaveText(['case:category=Guides']);
    await expect(page.locator('.hawk-result-item[href*="pagefind-setup"]').first()).toBeVisible();

    await input.press('ControlOrMeta+a');
    await input.press('Backspace');
    await expect(badges).toHaveCount(0);
    await expect(input).toBeFocused();
  });

  test('the discovery row uses real Pagefind matches and stacks all groups at 360px', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 900 });
    await page.locator('[data-search-trigger]').first().click();
    await page.locator('.hawk-modal-input').fill('frontmatter');
    await expect(page.locator('.hawk-modal-counter')).toContainText('matching result');

    const row = page.locator('.hawk-discovery-row');
    await expect(row).toBeVisible();
    await expect(row.locator('.hawk-discovery-group')).toHaveCount(3);
    await expect(row.locator('[data-hawk-discovery-group="matches"] a').first()).toBeVisible();
    await expect(row.locator('[data-hawk-discovery-group="pages"] a').first()).toBeVisible();
    await expect(row.locator('[data-hawk-discovery-group="headings"] a').first()).toHaveAttribute(
      'href',
      /#[^#]+$/
    );
    await expect(row).toHaveCSS('grid-template-columns', /\d+(\.\d+)?px/);
    expect(
      (await row.locator('.hawk-discovery-link').first().boundingBox()).height
    ).toBeGreaterThanOrEqual(44);
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(360);
  });

  test('phone and tablet search layouts match maintained screenshots', async ({
    page,
  }, testInfo) => {
    for (const [width, snapshot] of [
      [360, 'hawk-search-phone.png'],
      [768, 'hawk-search-tablet.png'],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('guides/pagefind-setup/index.html');
      await page.locator('[data-search-trigger]').first().click();
      const input = page.locator('.hawk-modal-input');
      // open() focuses and selects the input asynchronously. Wait before filling so
      // that callback cannot select the query later on a faster CI runner.
      await expect(input).toBeFocused();
      await input.fill('frontmatter');
      await expect(page.locator('.hawk-modal-counter')).toContainText('matching result');
      await expect(page.locator('.hawk-discovery-row')).toHaveAttribute('aria-busy', 'false');
      // Fragment hydration can render several batches. Wait for the real index's requests
      // to settle before capturing, then normalize Git-derived dates: committing a docs
      // change must not invalidate an otherwise identical layout screenshot.
      await page.waitForLoadState('networkidle');
      await page.locator('.hawk-result-date').evaluateAll((dates) => {
        for (const date of dates) {
          date.textContent = '2000-01-01';
        }
      });
      await page.addStyleTag({
        content:
          '*, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }',
      });
      const renderingPath = testInfo.outputPath(`rendering-${width}.json`);
      writeFileSync(
        renderingPath,
        JSON.stringify(
          await page.evaluate(() => ({
            userAgent: navigator.userAgent,
            devicePixelRatio: window.devicePixelRatio,
            fonts: [...document.fonts].map(({ family, weight, status }) => ({
              family,
              weight,
              status,
            })),
            dialog: document.querySelector('.hawk-modal-dialog').getBoundingClientRect().toJSON(),
          })),
          null,
          2
        )
      );
      await testInfo.attach(`rendering-${width}.json`, {
        path: renderingPath,
        contentType: 'application/json',
      });
      await expect(page.locator('.hawk-modal-dialog')).toHaveScreenshot(snapshot, {
        animations: 'disabled',
        // Chromium can rasterize the focused query glyphs a few pixels differently between
        // otherwise identical captures. Keep structural/color changes strict while tolerating
        // that sub-pixel text antialiasing noise.
        maxDiffPixelRatio: 0.01,
      });
      await page.keyboard.press('Escape');
    }
  });

  test('anchor results are visually identified as indented subpages', async ({ page }) => {
    await page.locator('[data-search-trigger]').first().click();
    await page.locator('.hawk-modal-input').fill('frontmatter');
    await expect(page.locator('.hawk-modal-counter')).toContainText('matching result');
    await expect(page.locator('.hawk-result-item--subpage').first()).toBeVisible();
  });

  test('the configured home page exclusion removes it from the real Pagefind listing', async ({
    page,
  }) => {
    await page.locator('[data-search-trigger]').first().click();
    await expect(page.locator('.hawk-modal-counter')).toContainText('entries');

    const paths = await page
      .locator('.hawk-result-item')
      .evaluateAll((items) => items.map((item) => new URL(item.href).pathname));
    expect(paths).not.toContain('/public-e2e/');
    expect(paths).not.toContain('/public-e2e/index.html');
  });

  test('the results pane actually scrolls a long list instead of silently clipping it', async ({
    page,
  }) => {
    // Regression test for a real CSS Grid bug jsdom can't catch (no layout engine): without an
    // explicit grid-template-rows track and min-height:0 on the panes, .hawk-results-pane grew
    // to fit all content instead of being clamped by .hawk-modal-body, and the outer
    // overflow:hidden silently clipped everything past ~480px — results existed in the DOM and
    // in state.matches, but were visually unreachable past the first handful of rows.
    await page.locator('[data-search-trigger]').first().click();
    await page.locator('.hawk-modal-input').fill('pagefind'); // a broad term with enough matches to overflow
    // Not just "a result is visible" — eagerResults' own unfiltered listing (page load, no query)
    // can satisfy that the instant it renders, whether or not it happens to still be racing this
    // debounced query at that moment (both go through #executeSearch; see its own #searchGeneration
    // comment). The counter text is query-specific ("N matching results" vs eagerResults'
    // "N entries"), so waiting on it actually waits for *this* query's own results.
    await expect(page.locator('.hawk-modal-counter')).toContainText('matching result');

    const { offsetHeight, scrollHeight } = await page
      .locator('.hawk-results-pane')
      .evaluate((el) => ({
        offsetHeight: el.offsetHeight,
        scrollHeight: el.scrollHeight,
      }));
    expect(scrollHeight).toBeGreaterThan(offsetHeight);

    const lastResult = page.locator('.hawk-result-item').last();
    await lastResult.scrollIntoViewIfNeeded();
    await expect(lastResult).toBeInViewport();
  });

  test('ArrowDown/ArrowUp move the selection and Enter navigates to the selected result', async ({
    page,
  }) => {
    await page.locator('[data-search-trigger]').first().click();
    await page.locator('.hawk-modal-input').fill('guide');
    await expect(page.locator('.hawk-modal-counter')).toContainText('matching result');

    await page.keyboard.press('ArrowDown');
    const selected = page.locator('.hawk-result-item.is-selected');
    await expect(selected).toHaveCount(1);
    const targetHref = await selected.getAttribute('href');

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(targetHref.replace(/\/$/, '') + '/?$'));
  });

  test('Tab focus is trapped inside the modal: Shift+Tab from the input wraps to the last stop', async ({
    page,
  }) => {
    await page.locator('[data-search-trigger]').first().click();
    const input = page.locator('.hawk-modal-input');
    await expect(input).toBeFocused();

    await page.keyboard.press('Shift+Tab');
    const activeClass = await page.evaluate(() => document.activeElement?.className ?? '');
    // Wrapped to a stop inside the modal (results/preview pane, or the last density/esc button),
    // never escaping to the page behind the backdrop (e.g. the header's brand link).
    expect(activeClass).not.toBe('brand');
    const isInsideModal = await page.evaluate(
      () => !!document.activeElement?.closest('.hawk-modal')
    );
    expect(isInsideModal).toBe(true);
  });

  test('the default size slideout changes and persists the layout across reopen', async ({ page }) => {
    await page.locator('[data-search-trigger]').first().click();
    const slideout = page.locator('.hawk-density-slideout');
    const compact = slideout.getByRole('button', { name: 'Compact', exact: true });
    await expect(compact).toBeHidden();
    await slideout.locator('summary').click();
    await compact.click();
    await expect(page.locator('.hawk-modal')).toHaveAttribute('data-hawk-density', 'compact');

    await page.keyboard.press('Escape');
    await page.locator('[data-search-trigger]').first().click();
    await expect(page.locator('.hawk-modal')).toHaveAttribute('data-hawk-density', 'compact');
    await expect(compact).toBeHidden();

    const stored = await page.evaluate(() => localStorage.getItem('hawk:density'));
    expect(stored).toBe('compact');
  });
});
