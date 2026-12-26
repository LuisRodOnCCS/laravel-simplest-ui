import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_LIVEWIRE_BASE_URL || 'http://127.0.0.1:8129';
const assetMode = process.env.SUI_FIXTURE_ASSET_MODE || 'package';
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
const browser = await engine.launch();
try {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await page.goto(`${baseURL}/first`, { waitUntil: 'networkidle' });
    const ignored = await page.evaluate(() => {
        const element = document.createElement('div');
        element.id = 'not-an-overlay';
        document.body.append(element);
        document.dispatchEvent(new CustomEvent('sui:overlay-open', { detail: { id: element.id } }));
        document.dispatchEvent(new CustomEvent('sui:overlay-close', { detail: { id: 'missing' } }));
        document.dispatchEvent(new CustomEvent('sui:overlay-open', { detail: { id: 123 } }));
        const unchanged = !('open' in element);
        element.remove();
        return unchanged;
    });
    assert.equal(ignored, true);
    await page.getByLabel('Name', { exact: true }).fill('Ada');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.getByText('Saved Ada', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Add activity tab' }).click();
    await page.getByRole('tab', { name: 'Activity' }).click();
    await page.getByText('Activity panel').waitFor();
    assert.equal(await page.getByRole('tab', { name: 'Activity' }).getAttribute('aria-selected'), 'true');
    for (const kind of ['drawer', 'modal']) {
        const overlay = page.locator(`#fixture-${kind}`);
        const open = page.getByRole('button', { name: `Open ${kind}` });
        await open.focus();
        await open.click();
        await page.waitForFunction((id) => document.getElementById(id).open, `fixture-${kind}`);
        await page.getByRole('button', { name: `Save ${kind}` }).click();
        await overlay.getByText('The name field is required.').waitFor({ state: 'attached' });
        assert.equal(await overlay.evaluate((element) => element.open), true, `${kind} remains open after validation`);
        await page.getByLabel(`${kind === 'drawer' ? 'Drawer' : 'Modal'} name`).fill('Ada');
        await page.getByRole('button', { name: `Save ${kind}` }).click();
        await page.waitForFunction((id) => !document.getElementById(id).open, `fixture-${kind}`);
        await overlay.getByText('Saved Ada').waitFor({ state: 'attached' });
        // 0.4.0 restores focus when the exit completes, after `open` is false.
        await page.waitForFunction((id) => !document.getElementById(id).shadowRoot.querySelector('dialog')?.open, `fixture-${kind}`);
        assert.equal(await open.evaluate((element) => document.activeElement === element), true);
        await open.click();
        await page.waitForFunction((id) => document.getElementById(id).open, `fixture-${kind}`);
        await page.keyboard.press('Escape');
        await page.waitForFunction((id) => !document.getElementById(id).open, `fixture-${kind}`);
        await page.waitForFunction((id) => !document.getElementById(id).shadowRoot.querySelector('dialog')?.open, `fixture-${kind}`);
        assert.equal(await open.evaluate((element) => document.activeElement === element), true);
        await page.waitForFunction(() => document.body.style.overflow !== 'hidden');
    }
    const trigger = page.locator('[data-sui-navigation-trigger]');
    await trigger.click();
    await page.locator('[data-sui-navigation-drawer][open]').waitFor({ state: 'attached' });
    const secondLink = page.getByRole('link', { name: 'Second' });
    assert.notEqual(await secondLink.getAttribute('wire:navigate'), null, 'nav items opt into Livewire navigation');
    await page.evaluate(() => { window.__spaNavigation = true; });
    await secondLink.click();
    await page.waitForURL('**/second');
    await page.getByRole('heading', { name: 'second' }).waitFor();
    assert.equal(await page.evaluate(() => window.__spaNavigation), true, 'nav items navigate without a full reload');
    await page.getByRole('button', { name: 'Open drawer' }).click();
    await page.waitForFunction(() => document.getElementById('fixture-drawer').open);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('fixture-drawer').open);
    await page.locator('[data-sui-navigation-trigger]').click({ timeout: 5000 });
    await page.locator('[data-sui-navigation-drawer][open]').waitFor({ state: 'attached', timeout: 5000 });
    assert.equal(await page.locator('nav[aria-label="Fixture navigation"]').count(), 1);
    await page.getByRole('link', { name: 'First' }).click();
    await page.waitForURL('**/first');
    await page.getByRole('heading', { name: 'first' }).waitFor();
    await page.waitForFunction(() => document.body.style.overflow !== 'hidden');
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForFunction(() => document.querySelector('[data-sui-floating-header]').classList.contains('ui-app-shell__header--scrolled'));
    await page.locator('[data-sui-navigation-trigger]').click();
    await page.locator('[data-sui-navigation-drawer][open]').waitFor({ state: 'attached' });
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);
    const closeCalls = await page.evaluate(async () => {
        const overlay = document.getElementById('fixture-drawer');
        const original = overlay.close.bind(overlay);
        let calls = 0;
        overlay.close = (...args) => { calls++; return original(...args); };
        document.dispatchEvent(new CustomEvent('sui:overlay-open', { detail: { id: overlay.id } }));
        await overlay.updateComplete;
        document.dispatchEvent(new CustomEvent('sui:overlay-close', { detail: { id: overlay.id } }));
        await overlay.updateComplete;
        return calls;
    });
    assert.equal(closeCalls, 1, 'one bridge listener handles the close event after repeated navigation');
    for (const kind of ['drawer', 'modal']) {
        const open = page.getByRole('button', { name: `Open ${kind}` });
        await open.focus();
        await open.click();
        await page.waitForFunction((id) => document.getElementById(id).open, `fixture-${kind}`);
        assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');
        await page.evaluate(() => window.Livewire.navigate('/second'));
        await page.waitForURL('**/second');
        await page.getByRole('heading', { name: 'second' }).waitFor();
        await page.waitForFunction(() => document.body.style.overflow !== 'hidden');
        assert.equal(await page.locator(`#fixture-${kind}[open]`).count(), 0);
        assert.equal(await page.evaluate(() => document.activeElement?.isConnected), true);
        const newTrigger = page.locator('[data-sui-navigation-trigger]');
        await newTrigger.click();
        await page.locator('[data-sui-navigation-drawer][open]').waitFor({ state: 'attached' });
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);
        await page.evaluate(() => window.Livewire.navigate('/first'));
        await page.waitForURL('**/first');
        await page.getByRole('heading', { name: 'first' }).waitFor();
    }
    await page.locator('[data-sui-navigation-trigger]').click();
    await page.locator('[data-sui-navigation-drawer][open]').waitFor({ state: 'attached' });
    await page.evaluate(() => window.Livewire.navigate('/second'));
    await page.waitForURL('**/second');
    await page.getByRole('heading', { name: 'second' }).waitFor();
    await page.waitForFunction(() => document.body.style.overflow !== 'hidden');
    await page.locator('[data-sui-navigation-trigger]').click();
    await page.locator('[data-sui-navigation-drawer][open]').waitFor({ state: 'attached' });
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('[data-sui-navigation-drawer]').open);

    // The collapsed alerts state lives on <html>, so Livewire navigation keeps
    // it; only the server-rendered aria-expanded needs resyncing.
    const alertsPanel = page.locator('[data-sui-alerts-panel]');
    const alertsToggle = page.locator('[data-sui-alerts-toggle]');
    assert.equal(await alertsPanel.isVisible(), true);
    assert.equal(await alertsToggle.getAttribute('aria-expanded'), 'true');
    await alertsToggle.click();
    await page.waitForFunction(() => document.documentElement.dataset.suiAlerts === 'hidden');
    assert.equal(await alertsPanel.isVisible(), false);
    await page.evaluate(() => window.Livewire.navigate('/first'));
    await page.waitForURL('**/first');
    await page.getByRole('heading', { name: 'first' }).waitFor();
    assert.equal(await alertsPanel.isVisible(), false, 'alerts stay collapsed after navigation');
    await page.waitForFunction(() => document.querySelector('[data-sui-alerts-toggle]')?.getAttribute('aria-expanded') === 'false');
    await alertsToggle.click();
    await page.waitForFunction(() => document.documentElement.dataset.suiAlerts === undefined);
    assert.equal(await alertsPanel.isVisible(), true);

    // The theme tabs re-sync from localStorage after Livewire navigation.
    await page.locator('[data-sui-theme-tabs] [role="tab"]').nth(2).click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await page.locator('[data-sui-alerts-toggle]').click();
    await page.waitForFunction(() => document.documentElement.dataset.suiAlerts === 'hidden');

    // Sample every frame: Livewire copies the server-rendered <html>
    // attributes, and the adapter must restore the client state before paint.
    // Seed one frame before navigating and wait for two more after navigation
    // so the contract does not depend on navigation outlasting one frame.
    const baselineFrames = await page.evaluate(() => new Promise((resolve) => {
        window.__rootFrames = [];
        window.__rootSampling = true;
        const tick = () => {
            if (!window.__rootSampling) return;
            window.__rootFrames.push([
                document.documentElement.getAttribute('data-theme'),
                document.documentElement.getAttribute('data-sui-alerts'),
            ]);
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(() => {
            tick();
            resolve(window.__rootFrames.length);
        });
    }));
    assert.ok(baselineFrames > 0, 'the frame sampler started before navigation');

    await page.evaluate(() => window.Livewire.navigate('/second'));
    await page.waitForURL('**/second');
    await page.getByRole('heading', { name: 'second' }).waitFor();
    await page.waitForFunction(() => document.querySelector('[data-sui-theme-tabs]')?.getAttribute('value') === 'dark');
    await page.waitForFunction((minimum) => window.__rootFrames.length >= minimum, baselineFrames + 2);

    const frames = await page.evaluate(() => {
        window.__rootSampling = false;
        return window.__rootFrames;
    });

    assert.ok(frames.length > baselineFrames + 1, 'frames were sampled after navigation');
    assert.ok(
        frames.every(([theme]) => theme === 'dark'),
        'the theme never reverted to the server default during navigation',
    );
    assert.ok(
        frames.every(([, alerts]) => alerts === 'hidden'),
        'collapsed alerts survived navigation',
    );
    assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');

    const scripts = await page.locator('script[src]').evaluateAll((elements) => elements.map((element) => element.getAttribute('src')));
    const expectedPrefix = assetMode === 'package' ? '/vendor/laravel-simplest-ui/build/' : '/build/assets/';
    assert.equal(scripts.filter((src) => src.includes(expectedPrefix)).length, 1);
    const otherPrefix = assetMode === 'package' ? '/build/assets/' : '/vendor/laravel-simplest-ui/build/';
    assert.equal(scripts.filter((src) => new URL(src, baseURL).pathname.startsWith(otherPrefix)).length, 0);
    console.log(`${name}: Livewire form and navigate (${assetMode}) passed`);
} finally {
    await browser.close();
}
}
