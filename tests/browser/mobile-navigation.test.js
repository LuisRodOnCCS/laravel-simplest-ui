import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_BROWSER_BASE_URL || 'http://127.0.0.1:8127';
const mobile = { width: 375, height: 812 };
const engines = { chromium, firefox, webkit };

async function coversHeader(page, selector) {
    await page.waitForFunction((target) => {
        const header = document.querySelector('.ui-app-shell__header');
        const rect = header.getBoundingClientRect();
        const hit = document.elementFromPoint(rect.left + 10, rect.top + 10);
        if (!hit) return false;

        // Overlay content may be slotted (light DOM) or rendered in its shadow
        // root, so accept the host, a descendant, or a shadow descendant.
        if (hit.closest(target)) return true;

        const root = hit.getRootNode();

        return Boolean(root instanceof ShadowRoot && root.host?.closest(target));
    }, selector);
}

for (const [name, engine] of Object.entries(engines)) {
    test(`${name}: responsive shell navigation and overlays`, async () => {
        const browser = await engine.launch();
        try {
            const page = await browser.newPage({ viewport: mobile });
            await page.goto(`${baseURL}/demo`, { waitUntil: 'networkidle' });
            const root = page.locator('[data-sui-mobile-navigation]');
            const trigger = page.locator('[data-sui-navigation-trigger]');
            const drawer = root.locator('[data-sui-navigation-drawer]');
            const sidebar = root.locator('[data-sui-navigation-sidebar]');
            const nav = 'nav[aria-label="Workbench sections"]';

            assert.equal(await trigger.isVisible(), true);
            assert.equal(await root.locator(nav).count(), 1);
            assert.equal(await sidebar.isVisible(), false);
            await page.evaluate(() => window.scrollTo(0, 500));
            await page.waitForFunction(() => document.querySelector('.ui-app-shell__header').classList.contains('ui-app-shell__header--scrolled'));

            await trigger.click();
            await page.waitForFunction(() => document.querySelector('[data-sui-navigation-drawer]').open);
            await coversHeader(page, '[data-sui-navigation-drawer]');
            assert.equal(await trigger.getAttribute('aria-expanded'), 'true');
            assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');
            assert.equal(await drawer.locator(nav).count(), 1);
            const controls = await page.evaluate(() => {
                const properties = ['width', 'height', 'backgroundColor', 'color', 'borderRadius', 'borderColor', 'boxShadow'];
                return ['[data-sui-navigation-trigger]', '[data-sui-navigation-close]'].map((selector) => {
                    const button = document.querySelector(selector);
                    const style = getComputedStyle(button);
                    return {
                        icon: button.querySelector('svg path')?.getAttribute('d'),
                        styles: Object.fromEntries(properties.map((property) => [property, style[property]])),
                    };
                });
            });
            assert.deepEqual(controls[0].styles, controls[1].styles);
            assert.equal(controls[0].icon, 'M4 6h16M4 12h16M4 18h16');
            assert.equal(controls[1].icon, 'M5 5l14 14M19 5L5 19');

            await page.keyboard.press('Escape');
            await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);
            await page.waitForFunction(() => document.querySelector('[data-sui-navigation-trigger]').getAttribute('aria-expanded') === 'false');
            assert.notEqual(await page.evaluate(() => document.body.style.overflow), 'hidden');
            assert.equal(await trigger.evaluate((element) => document.activeElement === element), true);
            await trigger.click();
            await page.locator('[data-sui-navigation-close]').click();
            await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);
            await trigger.click();
            await drawer.getByRole('link', { name: 'Forms' }).click();
            await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);
            assert.equal(new URL(page.url()).hash, '#forms');

            await page.evaluate(async () => {
                const filters = document.querySelector('#filters');
                filters.open = true;
                await filters.updateComplete;
            });
            await coversHeader(page, '#filters');
            await page.evaluate(async () => {
                const filters = document.querySelector('#filters');
                filters.open = false;
                await filters.updateComplete;
            });
            await trigger.click();
            await page.setViewportSize({ width: 1024, height: 812 });
            await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);
            assert.equal(await sidebar.locator(nav).count(), 1);
            assert.equal(await trigger.isVisible(), false);
            await page.waitForFunction(() => document.activeElement?.closest('[data-sui-navigation-sidebar]') !== null);
            await page.evaluate(() => {
                const nav = document.querySelector('[data-sui-navigation-sidebar] nav');
                for (let i = 0; i < 40; i++) {
                    const link = document.createElement('a');
                    link.href = `#extra-${i}`;
                    link.textContent = `Extra ${i}`;
                    link.className = 'ui-nav__item';
                    nav.append(link);
                }
                window.scrollTo(0, 500);
            });
            const sticky = await sidebar.evaluate((element) => {
                const style = getComputedStyle(element);
                const before = element.getBoundingClientRect().top;
                element.scrollTop = element.scrollHeight;
                const last = element.querySelector('nav a:last-child').getBoundingClientRect();
                const bounds = element.getBoundingClientRect();
                return {
                    position: style.position, before, scrollTop: element.scrollTop,
                    lastVisible: last.bottom <= bounds.bottom && last.top >= bounds.top,
                };
            });
            assert.equal(sticky.position, 'sticky');
            assert.ok(Math.abs(sticky.before) <= 1);
            assert.ok(sticky.scrollTop > 0);
            assert.equal(sticky.lastVisible, true);
            for (const mode of ['scroll', 'static']) {
                const result = await sidebar.evaluate((element, selected) => {
                    element.classList.remove('ui-app-shell__sidebar--sticky', 'ui-app-shell__sidebar--scroll');
                    if (selected === 'scroll') element.classList.add('ui-app-shell__sidebar--scroll');
                    const last = element.querySelector('nav a:last-child');
                    last.scrollIntoView({ block: 'nearest' });
                    const rect = last.getBoundingClientRect();
                    const bounds = element.getBoundingClientRect();
                    return {
                        position: getComputedStyle(element).position,
                        visible: rect.top >= 0 && rect.bottom <= innerHeight && rect.top >= bounds.top && rect.bottom <= bounds.bottom,
                    };
                }, mode);
                assert.equal(result.position, 'static');
                assert.equal(result.visible, true);
            }
            await page.evaluate(async () => {
                const filters = document.querySelector('#filters');
                filters.open = true;
                await filters.updateComplete;
            });
            await coversHeader(page, '#filters');

            const noJs = await browser.newPage({ javaScriptEnabled: false, viewport: mobile });
            await noJs.goto(`${baseURL}/demo`, { waitUntil: 'load' });
            assert.equal(await noJs.locator('[data-sui-navigation-sidebar]').isVisible(), true);
            assert.equal(await noJs.locator('[data-sui-navigation-drawer]').isVisible(), false);
        } finally {
            await browser.close();
        }
    });
}
