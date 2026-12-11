import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_LIVEWIRE_BASE_URL || 'http://127.0.0.1:8129';
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    const browser = await engine.launch();
    try {
        const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
        await page.goto(`${baseURL}/first`, { waitUntil: 'networkidle' });
        await page.getByRole('button', { name: 'Add activity tab' }).click();
        await page.getByRole('tab', { name: 'Activity' }).click();
        await page.getByText('Activity panel').waitFor();
        assert.equal(await page.getByRole('tab', { name: 'Activity' }).getAttribute('aria-selected'), 'true');
        console.log(`${name}: dynamically added tab passed`);
    } finally {
        await browser.close();
    }
}
