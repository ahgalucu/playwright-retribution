import { defineConfig } from '@playwright/test';
import { config as loadEnv } from 'dotenv';
import path from 'path';

loadEnv({ path: path.resolve(__dirname, '.env.local') });

const baseURL = process.env.TEST_BASE_URL || 'http://localhost:35500';

export default defineConfig({
    testDir: './tests',
    timeout: 30_000,
    retries: 1,
    fullyParallel: false,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
});
