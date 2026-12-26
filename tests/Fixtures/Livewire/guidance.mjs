import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_LIVEWIRE_BASE_URL || 'http://127.0.0.1:8129';

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    const browser = await engine.launch();
    try {
        const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
        await page.goto(`${baseURL}/guidance`, { waitUntil: 'networkidle' });

        for (const mode of ['plain', 'synced', 'local']) {
            const root = page.locator(`[data-tabs-mode="${mode}"]`);
            await root.getByRole('tab', { name: 'Activity' }).click();
            await page.waitForFunction((selectedMode) => {
                const container = document.querySelector(`[data-tabs-mode="${selectedMode}"]`);
                const tabs = container.querySelector('sui-tabs');
                const selected = [...tabs.shadowRoot.querySelectorAll('[role="tab"]')]
                    .find((tab) => tab.textContent.trim() === 'Activity');
                const activePanel = container.querySelector(`[data-tab-panel="${selectedMode}-activity"]`);
                const detailsPanel = container.querySelector(`[data-tab-panel="${selectedMode}-details"]`);
                return selected?.getAttribute('aria-selected') === 'true'
                    && activePanel?.hidden === false
                    && detailsPanel?.hidden === true;
            }, mode);

            await page.locator('[data-tabs-refresh]').click();
            await page.waitForFunction(() => document.querySelector('[data-tabs-message]')?.textContent.includes('Panel content v2'));
            await page.waitForFunction((selectedMode) => {
                const container = document.querySelector(`[data-tabs-mode="${selectedMode}"]`);
                const tabs = container.querySelector('sui-tabs');
                const selected = [...tabs.shadowRoot.querySelectorAll('[role="tab"]')]
                    .find((tab) => tab.textContent.trim() === 'Activity');
                const activePanel = container.querySelector(`[data-tab-panel="${selectedMode}-activity"]`);
                const detailsPanel = container.querySelector(`[data-tab-panel="${selectedMode}-details"]`);
                return selected?.getAttribute('aria-selected') === 'true'
                    && activePanel?.hidden === false
                    && detailsPanel?.hidden === true;
            }, mode);
        }

        await page.getByRole('button', { name: 'Open guidance client' }).click();
        await page.waitForFunction(() => document.getElementById('guidance-flow-client')?.open === true);
        assert.equal(await page.locator('#guidance-flow-confirm').evaluate((element) => element.open), false);

        await page.locator('#guidance-flow-client').getByRole('tab', { name: 'Contacts' }).click();
        await page.waitForFunction(() => document.querySelector('#guidance-flow-client [data-guidance-panel="contacts"]')?.hidden === false);

        await page.locator('#guidance-flow-client').getByRole('button', { name: 'Request delete' }).click();
        await page.waitForFunction(() => document.getElementById('guidance-flow-confirm')?.open === true);
        await page.waitForFunction(() => document.getElementById('guidance-flow-client')?.open === false);
        assert.equal(await page.locator('#guidance-flow-client').evaluate((element) => element.isConnected), true);
        assert.equal(await page.locator('#guidance-flow-confirm').evaluate((element) => element.isConnected), true);
        assert.equal(await page.locator('#guidance-flow-confirm').evaluate((element) => element.open), true);
        await page.waitForFunction(() => document.querySelector('[data-flow-log]')?.textContent.includes('Parent closed; opening child.'));

        await page.locator('#guidance-flow-confirm').getByRole('button', { name: 'Keep client' }).click();
        await page.waitForFunction(() => document.getElementById('guidance-flow-confirm')?.open === false);
        await page.waitForFunction(() => document.getElementById('guidance-flow-client')?.open === true);
        await page.waitForFunction(() => document.querySelector('#guidance-flow-client [data-guidance-panel="contacts"]')?.hidden === false);
        assert.equal(
            await page.locator('#guidance-flow-client').getByRole('tab', { name: 'Contacts' }).getAttribute('aria-selected'),
            'true',
        );
        await page.waitForFunction(() => document.querySelector('[data-flow-status]')?.textContent.includes('Returned to contacts tab'));
        await page.waitForFunction(() => document.querySelector('[data-flow-log]')?.textContent.includes('restored parent on contacts'));

        await page.keyboard.press('Escape');
        await page.waitForFunction(() => document.getElementById('guidance-flow-client')?.open === false);
        console.log(`${name}: Livewire guidance tabs and single-overlay flow passed`);
    } finally {
        await browser.close();
    }
}
