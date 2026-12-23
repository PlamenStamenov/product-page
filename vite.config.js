import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Relative paths let the build run from any folder, such as GitHub Pages.
    base: './',
    test: {
        environment: 'jsdom',
        setupFiles: './src/test/setup.js',
    },
});
