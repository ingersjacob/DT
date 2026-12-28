import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    // Relative paths, so the build works from any host or subfolder.
    base: './',
    // The browser tests use their own folder, so that they can run while the app is open.
    cacheDir: process.env.VITE_CACHE_DIR,
    plugins: [react()],
    test: {
        projects: [
            { extends: true, test: { name: 'core', include: ['tests/*/*.test.{ts,tsx}'] } },
            {
                extends: true,
                test: {
                    name: 'ported',
                    include: ['tests/unit/*.test.js'],
                    globals: true,
                    setupFiles: 'tests/support/old-test-adapter.ts',
                },
            },
        ],
    },
});
