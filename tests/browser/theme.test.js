import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_BROWSER_BASE_URL || 'http://127.0.0.1:8127';

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    test(`${name}: theme tabs choose light, dark and system and persist`, async () => {
        const browser = await engine.launch();

        try {
            const context = await browser.newContext({ colorScheme: 'light' });
            const page = await context.newPage();
            page.setDefaultTimeout(20000);
            await page.goto(`${baseURL}/demo`, { waitUntil: 'networkidle' });

            // Select by position so the suite does not depend on the workbench
            // locale: the control is always System, Light, Dark in that order.
            const tabs = page.locator('[data-sui-theme-tabs] [role="tab"]');
            const system = tabs.nth(0);
            const light = tabs.nth(1);
            const dark = tabs.nth(2);
            // The workbench renders data-theme="dark"; the pre-paint script
            // applies the system preference for a first visit.
            await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
            assert.equal(await page.evaluate(() => document.documentElement.dataset.themeChoice), 'system');
            assert.equal(await system.getAttribute('aria-selected'), 'true');

            await page.evaluate(() => {
                window.__themeEvents = [];
                window.__themeSwitching = [];
                document.addEventListener('sui:theme-change', (event) => {
                    window.__themeEvents.push(event.detail?.choice);
                });
                new MutationObserver(() => {
                    window.__themeSwitching.push(document.documentElement.hasAttribute('data-sui-theme-switching'));
                }).observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: ['data-sui-theme-switching'],
                });
            });

            await dark.click();
            await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
            await page.waitForFunction(() => !document.documentElement.hasAttribute('data-sui-theme-switching'));
            assert.deepEqual(
                await page.evaluate(() => window.__themeSwitching),
                [true, false],
                'transitions are disabled for the theme frame and restored after it',
            );
            assert.equal(await page.evaluate(() => document.documentElement.dataset.themeChoice), 'dark');
            assert.equal(await page.evaluate(() => localStorage.getItem('sui-theme')), 'dark');
            assert.equal(await dark.getAttribute('aria-selected'), 'true');
            assert.equal(await system.getAttribute('aria-selected'), 'false');
            assert.deepEqual(await page.evaluate(() => window.__themeEvents), ['dark']);

            await page.reload({ waitUntil: 'domcontentloaded' });
            assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
            assert.equal(await dark.getAttribute('aria-selected'), 'true');

            await light.click();
            await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
            assert.equal(await page.evaluate(() => localStorage.getItem('sui-theme')), 'light');
            assert.equal(await light.getAttribute('aria-selected'), 'true');

            await system.click();
            await page.waitForFunction(() => document.documentElement.dataset.themeChoice === 'system');
            assert.equal(await page.evaluate(() => localStorage.getItem('sui-theme')), null);
            assert.equal(await system.getAttribute('aria-selected'), 'true');

            // System follows the media query while the choice is System.
            await page.emulateMedia({ colorScheme: 'dark' });
            await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
            await page.emulateMedia({ colorScheme: 'light' });
            await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');

            await context.close();

            // A fresh context with a dark system preference resolves System to
            // dark, and choosing Light overrides it.
            const darkContext = await browser.newContext({ colorScheme: 'dark' });
            const darkPage = await darkContext.newPage();
            darkPage.setDefaultTimeout(20000);
            await darkPage.goto(`${baseURL}/demo`, { waitUntil: 'networkidle' });
            await darkPage.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
            assert.equal(await darkPage.evaluate(() => document.documentElement.dataset.themeChoice), 'system');

            await darkPage.locator('[data-sui-theme-tabs] [role="tab"]').nth(1).click();
            await darkPage.waitForFunction(() => document.documentElement.dataset.theme === 'light');
            assert.equal(await darkPage.evaluate(() => localStorage.getItem('sui-theme')), 'light');

            await darkContext.close();
        } finally {
            await browser.close();
        }
    });
}
