import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { defineConfig } from 'vite';

const require = createRequire(import.meta.url);
const packageJson = require.resolve('@luisrodonccs/simplest-ui/package.json');
const upstream = JSON.parse(readFileSync(packageJson, 'utf8'));

export default defineConfig({
    base: './',
    publicDir: false,
    plugins: [{
        name: 'simplest-ui-metadata',
        generateBundle() {
            this.emitFile({
                type: 'asset',
                fileName: 'simplest-ui.LICENSE',
                source: readFileSync(join(dirname(packageJson), 'LICENSE'), 'utf8'),
            });
            this.emitFile({ type: 'asset', fileName: 'sui.version', source: `${upstream.version}\n` });
        },
    }],
    build: {
        outDir: 'public/build',
        emptyOutDir: true,
        manifest: 'manifest.json',
        rolldownOptions: {
            input: ['resources/css/simplest-ui.css', 'resources/js/simplest-ui.js'],
        },
    },
});
