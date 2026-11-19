import { existsSync, readFileSync } from 'node:fs';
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
        generateBundle(_options, bundle) {
            const packages = new Map();

            for (const output of Object.values(bundle)) {
                if (output.type !== 'chunk') continue;

                for (const id of Object.keys(output.modules)) {
                    const normalized = id.replaceAll('\\', '/');
                    const match = normalized.match(/^(.*\/node_modules\/(?:@[^/]+\/)?[^/]+)\//);
                    if (!match) continue;

                    const directory = match[1];
                    const metadataPath = join(directory, 'package.json');
                    if (!existsSync(metadataPath)) {
                        this.error(`Missing package metadata for bundled module: ${id}`);
                    }
                    const metadata = JSON.parse(readFileSync(metadataPath, 'utf8'));
                    const licencePath = ['LICENSE', 'LICENSE.txt', 'LICENSE.md', 'LICENCE'].map(
                        (name) => join(directory, name),
                    ).find((path) => existsSync(path));

                    if (!licencePath) {
                        this.error(`Missing licence for bundled dependency: ${metadata.name}`);
                    }
                    packages.set(metadata.name, {
                        version: metadata.version,
                        licence: readFileSync(licencePath, 'utf8').trim(),
                    });
                }
            }

            const notices = [...packages.entries()]
                .sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0)
                .map(([name, details]) => `${name} ${details.version}\n\n${details.licence}\n`)
                .join('\n---\n\n');
            this.emitFile({ type: 'asset', fileName: 'THIRD_PARTY_NOTICES.txt', source: notices });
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
