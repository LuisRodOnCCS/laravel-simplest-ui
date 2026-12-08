import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'vite';

// Vite serves the repository root so the page can link the installed package
// exactly as documented, without copying or bundling its CSS and JavaScript.
const repositoryRoot = fileURLToPath(new URL('../../', import.meta.url));
const pageURL = '/tests/browser/fixtures/overlay-transformed-ancestor.html';

const server = await createServer({
    root: repositoryRoot,
    configFile: false,
    logLevel: 'error',
    // Restrict dependency scanning to the fixture page. Scanning the repository
    // root follows the vendor junction under tests/Fixtures/Livewire back to the
    // root and can stall the optimizer for minutes on Windows.
    optimizeDeps: {
        entries: ['tests/browser/fixtures/overlay-transformed-ancestor.html'],
        include: ['lit', 'lit-html', 'lit/decorators.js'],
    },
    server: {
        host: '127.0.0.1',
        port: 0,
        watch: { ignored: ['**/tests/Fixtures/Livewire/vendor/**'] },
    },
});
await server.listen();

// Warm the module graph once. Module scripts block DOMContentLoaded, so the
// first navigation would otherwise pay for it while other test files compete
// for CPU, and the timeout would be flaky.
await server.warmupRequest('/node_modules/@luisrodonccs/simplest-ui/dist/components.js');

const baseURL = `http://127.0.0.1:${server.httpServer.address().port}`;

after(async () => {
    await server.close();
});

const engines = Object.fromEntries(
    Object.entries({ chromium, firefox, webkit }).filter(([name]) => (process.env.SUI_BROWSER_ENGINES
        ?? 'chromium,firefox,webkit').split(',').map((engine) => engine.trim()).includes(name)),
);
const viewports = [
    { width: 375, height: 812 },
    { width: 1280, height: 800 },
];
const cases = [
    { host: 'drawer-transform', label: 'drawer inside a transformed card' },
    { host: 'modal-transform', label: 'modal inside a transformed card' },
    { host: 'drawer-control', label: 'drawer outside any transformed ancestor' },
];

const nearlyEqual = (left, right) => Math.abs(left - right) < 1;

async function measureOverlay(page, hostId) {
    return page.evaluate((id) => {
        const host = document.getElementById(id);
        const backdrop = host.shadowRoot.querySelector('.backdrop');
        const panel = host.shadowRoot.querySelector('.panel');
        const backdropRect = backdrop.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        const panelPoint = document.elementFromPoint(
            panelRect.left + panelRect.width / 2,
            panelRect.top + panelRect.height / 2,
        );
        const headerPoint = document.elementFromPoint(8, 8);

        return {
            element: host.localName,
            open: host.open,
            bodyOverflow: document.body.style.overflow,
            backdrop: {
                left: backdropRect.left,
                top: backdropRect.top,
                width: backdropRect.width,
                height: backdropRect.height,
            },
            panel: {
                left: panelRect.left,
                top: panelRect.top,
                right: panelRect.right,
                bottom: panelRect.bottom,
            },
            viewport: { width: window.innerWidth, height: window.innerHeight },
            panelPoint: panelPoint?.localName ?? null,
            panelPointInside: Boolean(panelPoint)
                && (panelPoint === host
                    || host.contains(panelPoint)
                    || panelPoint.getRootNode() === host.shadowRoot),
            headerTopmost: headerPoint?.localName ?? null,
        };
    }, hostId);
}

function assertOverlayContract(measurement, label) {
    assert.equal(measurement.open, true, `${label}: overlay did not open`);
    assert.equal(measurement.bodyOverflow, 'hidden', `${label}: scroll lock was not applied`);

    // The defect: `position: fixed` resolves against a transformed ancestor, so
    // the backdrop is confined to that ancestor instead of the viewport.
    assert.ok(
        nearlyEqual(measurement.backdrop.left, 0) && nearlyEqual(measurement.backdrop.top, 0),
        `${label}: backdrop must start at the viewport origin, measured ${JSON.stringify(measurement.backdrop)} for ${JSON.stringify(measurement.viewport)}`,
    );
    assert.ok(
        nearlyEqual(measurement.backdrop.width, measurement.viewport.width)
        && nearlyEqual(measurement.backdrop.height, measurement.viewport.height),
        `${label}: backdrop must cover the viewport, measured ${JSON.stringify(measurement.backdrop)} for ${JSON.stringify(measurement.viewport)}`,
    );
    assert.ok(
        measurement.panel.left >= -1 && measurement.panel.right <= measurement.viewport.width + 1,
        `${label}: panel must stay within the viewport, measured ${JSON.stringify(measurement.panel)} for ${JSON.stringify(measurement.viewport)}`,
    );
    assert.equal(
        measurement.panelPointInside,
        true,
        `${label}: pointer events at the panel center must land inside the overlay, got ${measurement.panelPoint}`,
    );
    assert.equal(
        measurement.headerTopmost,
        measurement.element,
        `${label}: the overlay backdrop must cover the sticky header`,
    );
}

for (const [engineName, engine] of Object.entries(engines)) {
    test(`${engineName}: overlays inside transformed ancestors`, async (t) => {
        const browser = await engine.launch();
        try {
            // One navigation per engine: changing the viewport is cheaper than a
            // full reload and keeps the Vite-backed page out of repeated cold
            // transforms while the other browser tests run in parallel.
            const page = await browser.newPage({ viewport: viewports[0], reducedMotion: 'reduce' });
            page.setDefaultTimeout(60000);
            await page.goto(`${baseURL}${pageURL}`, { waitUntil: 'domcontentloaded', timeout: 120000 });
            await page.waitForFunction(() => customElements.get('sui-drawer')
                && customElements.get('sui-modal')
                && document.styleSheets.length >= 2);

            for (const viewport of viewports) {
                await page.setViewportSize(viewport);
                await page.waitForFunction(({ width, height }) => window.innerWidth === width && window.innerHeight === height, viewport);

                for (const { host, label } of cases) {
                    await t.test(`${viewport.width}x${viewport.height} ${label}`, async () => {
                        await page.evaluate((id) => {
                            document.getElementById(id).open = true;
                        }, host);
                        await page.waitForFunction((id) => {
                            const element = document.getElementById(id);
                            return element.open === true && element.shadowRoot?.querySelector('.backdrop');
                        }, host);

                        try {
                            assertOverlayContract(await measureOverlay(page, host), `${engineName} ${label}`);
                        } finally {
                            await page.evaluate((id) => document.getElementById(id).close(), host);
                            await page.waitForFunction((id) => document.getElementById(id).open === false, host);
                        }
                    });
                }
            }

            await page.close();
        } finally {
            await browser.close();
        }
    });
}
