import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const baseURL = process.env.SUI_LIVEWIRE_BASE_URL || 'http://127.0.0.1:8129';
const browser = await chromium.launch();
try {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await page.addInitScript(() => {
        const originalAdd = EventTarget.prototype.addEventListener;
        const originalRemove = EventTarget.prototype.removeEventListener;
        const tracked = new Map();
        const counts = { open: 0, close: 0, scroll: 0, media: 0 };
        const category = (target, type) => {
            if (target === document && type === 'sui:overlay-open') return 'open';
            if (target === document && type === 'sui:overlay-close') return 'close';
            if (target === window && type === 'scroll') return 'scroll';
            if (target instanceof MediaQueryList && target.media === '(max-width: 767px)' && type === 'change') return 'media';
            return null;
        };
        EventTarget.prototype.addEventListener = function (type, callback, options) {
            const key = category(this, type);
            const capture = typeof options === 'boolean' ? options : Boolean(options?.capture);
            if (key && callback) {
                let listeners = tracked.get(this);
                if (!listeners) tracked.set(this, listeners = []);
                if (!listeners.some((entry) => entry.type === type && entry.callback === callback && entry.capture === capture)) {
                    listeners.push({ type, callback, capture, key });
                    counts[key]++;
                }
            }
            return originalAdd.call(this, type, callback, options);
        };
        EventTarget.prototype.removeEventListener = function (type, callback, options) {
            const capture = typeof options === 'boolean' ? options : Boolean(options?.capture);
            const listeners = tracked.get(this);
            const index = listeners?.findIndex((entry) => entry.type === type && entry.callback === callback && entry.capture === capture) ?? -1;
            if (index >= 0) {
                counts[listeners[index].key]--;
                listeners.splice(index, 1);
                if (!listeners.length) tracked.delete(this);
            }
            return originalRemove.call(this, type, callback, options);
        };
        window.__suiListenerCounts = counts;
    });
    await page.goto(`${baseURL}/first`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.querySelector('[data-sui-navigation-ready]'));
    const baseline = await page.evaluate(() => ({ ...window.__suiListenerCounts }));
    assert.equal(baseline.open, 1);
    assert.equal(baseline.close, 1);
    assert.equal(baseline.media, 1);

    for (let iteration = 0; iteration < 20; iteration++) {
        await page.getByRole('button', { name: 'Open navigation' }).click();
        await page.locator('[data-sui-navigation-drawer][open]').waitFor({ state: 'attached' });
        await page.setViewportSize({ width: 1024, height: 812 });
        await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);
        await page.setViewportSize({ width: 375, height: 812 });
        await page.evaluate(() => window.Livewire.navigate('/plain'));
        await page.waitForURL('**/plain');
        await page.getByRole('heading', { name: 'plain' }).waitFor();
        await page.waitForFunction(() => window.__suiListenerCounts.media === 0);
        const plain = await page.evaluate(() => ({ ...window.__suiListenerCounts }));
        assert.deepEqual(plain, { ...baseline, media: 0 }, `listeners after leaving shell, iteration ${iteration}`);
        await page.evaluate(() => window.Livewire.navigate('/first'));
        await page.waitForURL('**/first');
        await page.waitForFunction(() => document.querySelector('[data-sui-navigation-ready]'));
        assert.deepEqual(await page.evaluate(() => ({ ...window.__suiListenerCounts })), baseline, `listeners after returning, iteration ${iteration}`);
    }
    console.log('20 shell/plain navigation cycles: listener counts remained stable');
} finally {
    await browser.close();
}
