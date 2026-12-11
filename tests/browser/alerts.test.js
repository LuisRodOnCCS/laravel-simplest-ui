import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_BROWSER_BASE_URL || 'http://127.0.0.1:8127';

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
        test(`${name}: alerts collapse persists at ${viewport.width}px`, async () => {
            const browser = await engine.launch();

            try {
                const context = await browser.newContext({ viewport });
                const page = await context.newPage();
                page.setDefaultTimeout(20000);
                await page.goto(`${baseURL}/demo`, { waitUntil: 'networkidle' });

                const panel = page.locator('[data-sui-alerts-panel]');
                const toggle = page.locator('[data-sui-alerts-toggle]');
                const hideLabel = page.locator('[data-sui-alerts-label="hide"]');
                const showLabel = page.locator('[data-sui-alerts-label="show"]');

                assert.equal(await panel.isVisible(), true, 'alerts are visible on the first visit');
                assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
                assert.equal(await hideLabel.isVisible(), true);
                assert.equal(await showLabel.isVisible(), false);

                await toggle.click();
                await page.waitForFunction(() => document.documentElement.dataset.suiAlerts === 'hidden');
                assert.equal(await panel.isVisible(), false);
                assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
                assert.equal(await hideLabel.isVisible(), false);
                assert.equal(await showLabel.isVisible(), true);
                assert.equal(await page.evaluate(() => localStorage.getItem('sui-alerts')), 'hidden');

                // The pre-paint script hides the panel before the first paint
                // after a reload, so the region never flashes back open.
                await page.reload({ waitUntil: 'domcontentloaded' });
                assert.equal(await panel.isVisible(), false);
                assert.equal(await showLabel.isVisible(), true);

                // The preference is per origin: it follows the user across pages.
                await page.goto(baseURL, { waitUntil: 'networkidle' });
                await page.goto(`${baseURL}/demo`, { waitUntil: 'networkidle' });
                assert.equal(await panel.isVisible(), false);

                await toggle.click();
                await page.waitForFunction(() => document.documentElement.dataset.suiAlerts === undefined);
                assert.equal(await panel.isVisible(), true);
                assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
                assert.equal(await page.evaluate(() => localStorage.getItem('sui-alerts')), null);

                await page.reload({ waitUntil: 'networkidle' });
                assert.equal(await panel.isVisible(), true);
                assert.equal(await hideLabel.isVisible(), true);
                assert.equal(await showLabel.isVisible(), false);

                await context.close();
            } finally {
                await browser.close();
            }
        });
    }
}
