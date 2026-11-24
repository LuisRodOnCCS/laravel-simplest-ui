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
        return document.elementFromPoint(rect.left + 10, rect.top + 10)?.matches(target);
    }, selector);
}

for (const [name, engine] of Object.entries(engines)) {
    test(`${name}: responsive shell navigation and overlays`, async () => {
        const browser = await engine.launch();
        try {
            const page = await browser.newPage({ viewport: mobile });
            await page.goto(baseURL, { waitUntil: 'networkidle' });
            const root = page.locator('[data-sui-mobile-navigation]');
            const trigger = page.getByRole('button', { name: 'Open navigation' });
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
            assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
            assert.notEqual(await page.evaluate(() => document.body.style.overflow), 'hidden');
            assert.equal(await trigger.evaluate((element) => document.activeElement === element), true);
            await trigger.click();
            await page.getByRole('button', { name: 'Close navigation' }).click();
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
            assert.equal(await page.evaluate(() => document.activeElement.closest('[data-sui-navigation-sidebar]') !== null), true);
            await page.evaluate(async () => {
                const filters = document.querySelector('#filters');
                filters.open = true;
                await filters.updateComplete;
            });
            await coversHeader(page, '#filters');

            const noJs = await browser.newPage({ javaScriptEnabled: false, viewport: mobile });
            await noJs.goto(baseURL, { waitUntil: 'load' });
            assert.equal(await noJs.locator('[data-sui-navigation-sidebar]').isVisible(), true);
            assert.equal(await noJs.locator('[data-sui-navigation-drawer]').isVisible(), false);
        } finally {
            await browser.close();
        }
    });
}
