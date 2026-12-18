import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const styles = readFileSync(
    new URL('../../node_modules/@luisrodonccs/simplest-ui/dist/styles.css', import.meta.url),
    'utf8',
);

const mobile = { width: 375, height: 800 };

const engines = Object.fromEntries(
    Object.entries({ chromium, firefox, webkit }).filter(([name]) => (process.env.SUI_BROWSER_ENGINES
        ?? 'chromium,firefox,webkit').split(',').map((engine) => engine.trim()).includes(name)),
);

const pageWith = (shell) => `<!doctype html>
<html lang="en">
<head><style>${styles}</style></head>
<body style="margin: 0">${shell}</body>
</html>`;

async function boxes(page, selectors) {
    return Object.fromEntries(await Promise.all(selectors.map(async (selector) => [
        selector,
        await page.locator(selector).boundingBox(),
    ])));
}

for (const [name, engine] of Object.entries(engines)) {
    test(`${name}: short mobile app shell keeps auto rows content-sized`, async () => {
        const browser = await engine.launch();
        try {
            const page = await browser.newPage({ viewport: mobile });

            await page.setContent(pageWith(`
                <div class="ui-app-shell">
                    <div class="ui-app-shell__bar">Brand</div>
                    <div class="ui-app-shell__content">
                        <header class="ui-app-shell__header">Title</header>
                        <main class="ui-app-shell__main">Short content</main>
                    </div>
                </div>
            `));
            const withoutSidebar = await boxes(page, ['.ui-app-shell__bar', '.ui-app-shell__header']);
            const bar = withoutSidebar['.ui-app-shell__bar'];
            const header = withoutSidebar['.ui-app-shell__header'];

            assert.ok(bar.height < 80, `bar grew to ${bar.height}px without a sidebar`);
            assert.ok(
                Math.abs(header.y - (bar.y + bar.height)) < 1,
                `header should follow the bar without a gap: bar ${JSON.stringify(bar)}, header ${JSON.stringify(header)}`,
            );

            await page.setContent(pageWith(`
                <div class="ui-app-shell">
                    <div class="ui-app-shell__bar">Brand</div>
                    <aside class="ui-app-shell__sidebar">Navigation</aside>
                    <div class="ui-app-shell__content">
                        <header class="ui-app-shell__header">Title</header>
                        <main class="ui-app-shell__main">Short content</main>
                    </div>
                </div>
            `));
            const withSidebar = await boxes(page, ['.ui-app-shell__bar', '.ui-app-shell__sidebar', '.ui-app-shell__content']);
            const barWithSidebar = withSidebar['.ui-app-shell__bar'];
            const sidebar = withSidebar['.ui-app-shell__sidebar'];
            const content = withSidebar['.ui-app-shell__content'];

            assert.ok(barWithSidebar.height < 80, `bar grew to ${barWithSidebar.height}px with a sidebar`);
            assert.ok(sidebar.height < 120, `sidebar grew to ${sidebar.height}px`);
            assert.ok(
                Math.abs(content.y - (barWithSidebar.y + barWithSidebar.height + sidebar.height)) < 1,
                `content should follow the bar and sidebar without a gap: ${JSON.stringify(withSidebar)}`,
            );
        } finally {
            await browser.close();
        }
    });
}
