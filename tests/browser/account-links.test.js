import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const baseURL = process.env.SUI_BROWSER_BASE_URL || 'http://127.0.0.1:8127';

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    test(`${name}: account links render from configuration and navigate`, async () => {
        const browser = await engine.launch();

        try {
            const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
            page.setDefaultTimeout(20000);
            await page.goto(baseURL, { waitUntil: 'networkidle' });

            const account = page.locator('header nav');
            await account.waitFor();
            const links = account.locator('a');
            assert.equal(await links.count(), 2);
            assert.deepEqual(await links.allTextContents(), ['Sign in', 'Register']);

            const hrefs = await links.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')));
            assert.ok(hrefs[0].endsWith('/demo/auth/sign-in'), `sign-in href: ${hrefs[0]}`);
            assert.ok(hrefs[1].endsWith('/demo/auth/register'), `register href: ${hrefs[1]}`);

            await links.first().click();
            await page.waitForURL('**/demo/auth/sign-in');
            await page.getByRole('heading', { name: 'Sign in' }).first().waitFor();
        } finally {
            await browser.close();
        }
    });
}
