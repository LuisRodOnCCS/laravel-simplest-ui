import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'workbench/resources/css/simplest-ui.css',
                'workbench/resources/js/simplest-ui.js',
            ],
            refresh: [
                'workbench/resources/views/**',
                'resources/views/**',
            ],
            hotFile: 'vendor/orchestra/testbench-core/laravel/public/hot',
        }),
    ],
    build: {
        outDir: 'vendor/orchestra/testbench-core/laravel/public/build',
        emptyOutDir: true,
    },
});
