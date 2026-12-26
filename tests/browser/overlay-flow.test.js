import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_BROWSER_BASE_URL || 'http://127.0.0.1:8127';
const engines = { chromium, firefox, webkit };

for (const [name, engine] of Object.entries(engines)) {
    test(`${name}: single active overlay restores parent context`, async () => {
        const browser = await engine.launch();
        try {
            const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
            await page.goto(`${baseURL}/demo/nested-flow`, { waitUntil: 'networkidle' });

            const parent = page.locator('#flow-client');
            const child = page.locator('#flow-confirm');

            await page.getByRole('button', { name: 'Open client details' }).click();
            await page.waitForFunction(() => document.getElementById('flow-client')?.open === true);
            assert.equal(await child.evaluate((element) => element.open), false);

            await parent.getByRole('tab', { name: 'Contacts' }).click();
            await page.waitForFunction(() => document.querySelector('#flow-client [data-tab="contacts"]')?.hidden === false);
            assert.equal(await parent.getByRole('tab', { name: 'Contacts' }).getAttribute('aria-selected'), 'true');

            await parent.getByRole('button', { name: 'Delete client' }).click();
            await page.waitForFunction(() => document.getElementById('flow-confirm')?.open === true);
            await page.waitForFunction(() => document.getElementById('flow-client')?.open === false);
            assert.equal(await page.evaluate(() => document.getElementById('flow-client')?.isConnected), true, 'parent markup must stay mounted until close completes');
            assert.equal(await child.evaluate((element) => element.open), true);
            assert.equal(await parent.evaluate((element) => element.open), false);

            await child.getByRole('button', { name: 'Keep client' }).click();
            await page.waitForFunction(() => document.getElementById('flow-confirm')?.open === false);
            await page.waitForFunction(() => document.getElementById('flow-client')?.open === true);
            await page.waitForFunction(() => document.querySelector('#flow-client [data-tab="contacts"]')?.hidden === false);
            assert.equal(await parent.getByRole('tab', { name: 'Contacts' }).getAttribute('aria-selected'), 'true');
            assert.equal(await page.locator('[data-flow-event-log]').textContent(), 'Child closed; restored parent on contacts.');

            await page.keyboard.press('Escape');
            await page.waitForFunction(() => document.getElementById('flow-client')?.open === false);
        } finally {
            await browser.close();
        }
    });
}
