import { defineConfig } from '@playwright/test';

const DEV = 'http://127.0.0.1:5183';
const BUILD = 'http://127.0.0.1:4183';
const env = { VITE_CACHE_DIR: 'node_modules/.vite-e2e' };

/** Every test runs twice: against the development server and against the production build. */
export default defineConfig({
    testDir: 'e2e',
    timeout: 15_000,
    fullyParallel: true,
    workers: process.env.CI ? 2 : 6,
    forbidOnly: !!process.env.CI,
    reporter: 'list',
    use: { channel: 'chrome', actionTimeout: 4_000, viewport: { width: 1400, height: 900 }, trace: 'retain-on-failure' },
    projects: [
        { name: 'dev', use: { baseURL: DEV } },
        { name: 'build', use: { baseURL: BUILD } },
    ],
    webServer: [
        { command: 'npx vite --host 127.0.0.1 --port 5183 --strictPort', url: DEV, env },
        { command: 'npx vite build && npx vite preview --host 127.0.0.1 --port 4183 --strictPort', url: BUILD, env },
    ],
});
