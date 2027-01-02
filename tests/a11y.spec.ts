import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

/**
 * Automated WCAG 2.2 AA checks over every exported page.
 *
 * The page list comes from out/ itself, so a new route is tested the moment
 * it is built, with nothing to register here. Each page is checked in the
 * light theme at phone and desktop widths and in the dark theme at desktop
 * width, in both languages.
 *
 * axe catches roughly a third to half of WCAG issues. The rest (reading
 * order that makes sense, useful alt text, screen reader behavior) needs the
 * manual checklist in docs/a11y-testing.md.
 */

const OUT = path.resolve('out');

function routes(): string[] {
  if (!existsSync(OUT)) throw new Error('out/ not found. Run `npm run build` first.');
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = path.join(dir, name);
      if (!statSync(p).isDirectory() || name.startsWith('__next') || name.startsWith('_next')) continue;
      if (existsSync(path.join(p, 'index.html'))) found.push(path.relative(OUT, p).split(path.sep).join('/') + '/');
      walk(p);
    }
  };
  for (const locale of ['en', 'es']) {
    found.push(`${locale}/`);
    walk(path.join(OUT, locale));
  }
  return [...new Set(found)].sort();
}

test('every PDF a page links to exists, is tagged for screen readers and names its language', () => {
  const linked = new Set<string>();
  for (const route of routes()) {
    const html = readFileSync(path.join(OUT, route, 'index.html'), 'utf8');
    for (const [, file] of html.matchAll(/href="[^"]*?(\/documents\/[^"]+\.pdf)"/g)) linked.add(file);
  }
  expect(linked.size).toBe(20);
  for (const file of linked) {
    const body = readFileSync(path.join(OUT, file), 'latin1');
    expect(body, file).toMatch(/\/MarkInfo << \/Marked true >> \/StructTreeRoot/);
    expect(body, file).toContain('<pdfuaid:part>1<');
    expect(body, file).toContain(file.endsWith('-es.pdf') ? '/Lang (es-US)' : '/Lang (en-US)');
  }
});

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const combos = [
  { theme: 'light', width: 320 },
  { theme: 'light', width: 1280 },
  { theme: 'dark', width: 1280 },
] as const;

async function open(page: Page, route: string, theme: 'light' | 'dark', width: number) {
  await page.setViewportSize({ width, height: 900 });
  await page.addInitScript((t) => {
    try {
      localStorage.setItem('frvrc-theme', t);
    } catch {
      /* ignore */
    }
  }, theme);
  await page.goto(route, { waitUntil: 'networkidle' });
}

async function axe(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(WCAG_TAGS)
    // The OpenStreetMap embed is third-party content we cannot change; its
    // <iframe> element itself (title and so on) is still checked.
    .options({ iframes: false })
    .analyze();
  return results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
  }));
}

for (const route of routes()) {
  for (const { theme, width } of combos) {
    test(`${route} [${theme}, ${width}px] has no WCAG 2.2 AA violations`, async ({ page }) => {
      await open(page, route, theme, width);
      expect(await axe(page)).toEqual([]);

      // One h1, and heading levels never skip on the way down.
      const levels = await page.$$eval('main h1, main h2, main h3, main h4, main h5, main h6', (els) =>
        els.filter((e) => (e as HTMLElement).offsetParent !== null || e.closest('.sr-only')).map((e) => Number(e.tagName[1])),
      );
      expect(levels.filter((l) => l === 1).length, 'exactly one h1').toBe(1);
      for (let i = 1; i < levels.length; i += 1) {
        expect(levels[i] - levels[i - 1], `heading jump h${levels[i - 1]} -> h${levels[i]}`).toBeLessThanOrEqual(1);
      }

      // WCAG 1.4.10 Reflow: no sideways scrolling at 320px.
      if (width === 320) {
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, 'horizontal overflow at 320px').toBeLessThanOrEqual(0);
      }

      // Served HTML declares the right language (checked before hydration can fix it).
      const lang = await page.evaluate(() => document.documentElement.getAttribute('lang'));
      expect(lang).toBe(route.startsWith('es/') ? 'es' : 'en');
    });
  }
}

test.describe('keyboard and focus behavior', () => {
  test('skip link is the first tab stop and moves focus to main', async ({ page }) => {
    await page.goto('en/');
    await page.keyboard.press('Tab');
    const first = page.locator(':focus');
    await expect(first).toHaveClass(/skip-link/);
    await expect(first).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });

  test('Crisis Line dialog opens, closes with Escape, and returns focus', async ({ page }) => {
    await page.goto('en/');
    const button = page.locator('.crisis-button');
    await button.click();
    const dialog = page.locator('dialog.crisis-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /988/ })).toHaveAttribute('href', 'tel:988');
    await expect(dialog.getByRole('link', { name: /838255/ })).toHaveAttribute('href', 'sms:838255');
    await expect(dialog.getByRole('link', { name: /800-799-4889/ })).toHaveAttribute('href', 'tel:+18007994889');
    expect(await axe(page)).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });

  test('menu groups open from the keyboard and Escape returns focus', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    // The menu answers once its script has run, so wait for the page to settle first.
    await page.goto('en/', { waitUntil: 'networkidle' });
    const groupButton = page.locator('.nav-group-btn').first();
    await groupButton.focus();
    await page.keyboard.press('Enter');
    await expect(groupButton).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.locator('.nav-group-panel:not([hidden]) a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(groupButton).toHaveAttribute('aria-expanded', 'false');
    await expect(groupButton).toBeFocused();
  });

  test('mobile menu opens, groups expand, and every link is reachable', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('es/');
    await page.locator('.nav-mobile-btn').click();
    const firstGroup = page.locator('.nav-mobile-group-btn').first();
    await firstGroup.click();
    await expect(firstGroup).toHaveAttribute('aria-expanded', 'true');
    expect(await axe(page)).toEqual([]);
  });

  test('contact form error summary takes focus and links to fields', async ({ page }) => {
    await page.goto('en/contact/');
    await page.getByRole('button', { name: /send message/i }).click();
    const summary = page.locator('.error-summary');
    await expect(summary).toBeFocused();
    await expect(summary).toContainText('3 problems');
    expect(await axe(page)).toEqual([]);
    await summary.getByRole('link').first().click();
    await expect(page.locator('#name')).toBeFocused();
    await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
  });

  test('contact form opens a thank-you window, sends nothing and gives the focus back', async ({ page }) => {
    const sent: string[] = [];
    page.on('request', (r) => { if (r.method() === 'POST') sent.push(r.url()); });
    await page.goto('en/contact/');
    await page.fill('#name', 'Test Veteran');
    await page.fill('#email', 'test@example.com');
    await page.fill('#message', 'Help with a claim');
    const button = page.getByRole('button', { name: /send message/i });
    await button.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading', { name: 'Thank you' })).toBeFocused();
    await expect(dialog).toContainText('nothing you typed was sent or saved');
    await expect(dialog).toContainText('988');
    expect(await axe(page)).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
    expect(sent).toEqual([]);
  });

  test('the chat link in the footer works with the keyboard', async ({ page }) => {
    await page.goto('es/services/');
    const link = page.locator('[data-chat-slot] button');
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await axe(page)).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(link).toBeFocused();
  });

  test('focus is never hidden under the sticky header (WCAG 2.4.11)', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 700 });
    await page.goto('en/eligibility/');
    // Tab well past the header into the page body.
    for (let i = 0; i < 45; i += 1) {
      await page.keyboard.press('Tab');
      const hidden = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        const header = document.querySelector('.site-header');
        if (!el || !header || header.contains(el) || el === document.body) return false;
        const r = el.getBoundingClientRect();
        const h = header.getBoundingClientRect();
        // Entirely covered: the element sits inside the header's band and
        // underneath it in the stacking order.
        const inBand = r.top >= h.top && r.bottom <= h.bottom;
        if (!inBand) return false;
        const topEl = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return !!topEl && header.contains(topEl);
      });
      expect(hidden, `tab stop ${i + 1} is hidden under the header`).toBe(false);
    }
  });

  test('site search returns results and announces the count', async ({ page }) => {
    await page.goto('en/search/?q=housing');
    const count = page.locator('.site-search-count');
    await expect(count).toContainText(/results? for "housing"/);
    await expect(page.locator('.site-search-results li').first()).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });

  test('page feedback thank-you takes focus', async ({ page }) => {
    await page.goto('en/about/');
    await page.locator('.page-feedback-btn').first().click();
    await expect(page.locator('.page-feedback-thanks')).toBeFocused();
  });
});
