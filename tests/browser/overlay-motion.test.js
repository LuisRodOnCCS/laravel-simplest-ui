import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

// Verifies the Simplest UI 0.4.0 overlay motion and the new interactive avatar
// group through the Laravel workbench. It complements the transformed-ancestor
// reproduction: this probe runs against a rendered application, not raw markup.
const baseURL = process.env.SUI_BROWSER_BASE_URL || 'http://127.0.0.1:8127';

async function openGroupAndOverlays(page) {
    const group = page.locator('sui-avatar-group');
    await group.scrollIntoViewIfNeeded();
    await group.locator('button').click();
    await page.waitForFunction(() => document.querySelector('sui-avatar-group').open);
    assert.equal(await group.locator('li').count(), 4);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('sui-avatar-group').open);

    for (const id of ['filters', 'confirm']) {
        await page.evaluate(async (hostId) => {
            const host = document.getElementById(hostId);
            host.style.setProperty('--sui-duration-normal', '600ms');
            host.open = true;
            await host.updateComplete;
        }, id);
        const entry = await page.evaluate((hostId) => {
            const host = document.getElementById(hostId);
            const panel = host.shadowRoot.querySelector('.panel');
            return {
                modal: host.shadowRoot.querySelector('dialog').matches(':modal'),
                animation: panel.getAnimations().some((animation) => animation.playState === 'running'),
            };
        }, id);
        assert.equal(entry.modal, true);
        assert.equal(entry.animation, true, `${id}: entry animation`);

        await page.evaluate((hostId) => document.getElementById(hostId).close(), id);
        await page.waitForFunction((hostId) => document.getElementById(hostId).hasAttribute('data-closing'), id);
        const exiting = await page.evaluate((hostId) => {
            const host = document.getElementById(hostId);
            return {
                modal: host.shadowRoot.querySelector('dialog').matches(':modal'),
                locked: document.body.style.overflow === 'hidden',
                animated: host.shadowRoot.querySelector('.panel').getAnimations().some((animation) => animation.playState === 'running'),
            };
        }, id);
        assert.deepEqual(exiting, { modal: true, locked: true, animated: true });
        await page.waitForFunction((hostId) => !document.getElementById(hostId).shadowRoot.querySelector('dialog')?.open, id);
        assert.notEqual(await page.evaluate(() => document.body.style.overflow), 'hidden');
    }
}

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    test(`${name}: overlay motion and interactive avatar group`, async () => {
        const browser = await engine.launch();
        try {
            const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });
            await page.goto(`${baseURL}/demo`, { waitUntil: 'networkidle' });
            await page.waitForFunction(() => customElements.get('sui-avatar-group'));
            assert.equal(await page.getByRole('group', { name: 'Notifications' }).count(), 1);

            await openGroupAndOverlays(page);

            await page.emulateMedia({ reducedMotion: 'reduce' });
            await page.evaluate(async () => {
                const modal = document.getElementById('confirm');
                modal.open = true;
                await modal.updateComplete;
                modal.close();
                await modal.updateComplete;
            });
            await page.waitForFunction(() => !document.getElementById('confirm').shadowRoot.querySelector('dialog')?.open);
        } finally {
            await browser.close();
        }
    });
}

// Known Simplest UI 0.4.0 defect (SUI-AUDIT-020 in audits/UPSTREAM-ISSUES.md):
// after this page has opened and closed both overlays once, Escape no longer
// reaches the stacked overlays in Firefox. Neither close() nor the document
// keydown handler runs, so the drawer stays open. Enable Firefox when the
// registry entry closes.
for (const [name, engine] of Object.entries({ chromium, webkit })) {
    test(`${name}: Escape closes only the topmost overlay`, async () => {
        const browser = await engine.launch();
        try {
            const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
            await page.goto(`${baseURL}/demo`, { waitUntil: 'networkidle' });
            await page.waitForFunction(() => customElements.get('sui-drawer') && customElements.get('sui-modal'));

            await page.evaluate(async () => {
                const modal = document.getElementById('confirm');
                modal.open = true;
                await modal.updateComplete;
            });
            await page.waitForFunction(() => document.getElementById('confirm').shadowRoot.querySelector('dialog')?.open);
            await page.evaluate(async () => {
                const drawer = document.getElementById('filters');
                drawer.open = true;
                await drawer.updateComplete;
            });
            await page.waitForFunction(() => {
                const drawer = document.getElementById('filters');
                const modal = document.getElementById('confirm');
                return drawer.open && modal.open
                    && drawer.shadowRoot.querySelector('dialog')?.open
                    && modal.shadowRoot.querySelector('dialog')?.open;
            });

            await page.keyboard.press('Escape');
            await page.waitForFunction(() => !document.getElementById('filters').open);
            assert.equal(await page.evaluate(() => document.getElementById('confirm').open), true);
            await page.waitForFunction(() => !document.getElementById('filters').shadowRoot.querySelector('dialog')?.open);
            assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');

            await page.keyboard.press('Escape');
            await page.waitForFunction(() => !document.getElementById('confirm').shadowRoot.querySelector('dialog')?.open);
            assert.notEqual(await page.evaluate(() => document.body.style.overflow), 'hidden');
        } finally {
            await browser.close();
        }
    });
}
