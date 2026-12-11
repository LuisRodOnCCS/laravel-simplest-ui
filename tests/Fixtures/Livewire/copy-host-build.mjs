import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const fixture = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(fixture, '../../..');
const source = resolve(root, 'vendor/orchestra/testbench-core/laravel/public/build');
const destination = resolve(fixture, 'vendor/orchestra/testbench-core/laravel/public/build');
if (!existsSync(resolve(source, 'manifest.json'))) {
    throw new Error('Build workbench assets first with npm run build at the repository root.');
}
mkdirSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true });
console.log(`Copied workbench Vite assets to ${destination}`);
