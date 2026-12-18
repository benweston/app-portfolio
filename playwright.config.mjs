import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PREVIEW_PORT ?? 4322);
const BASE_URL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
	testDir: './tests/e2e',
	fullyParallel: true,
	forbidOnly: Boolean(process.env.CI),
	retries: process.env.CI ? 1 : 0,
	workers: process.env.CI ? 2 : undefined,
	reporter: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: BASE_URL,
		trace: 'on-first-retry',
	},
	projects: [
		{
			name: 'desktop-chromium',
			use: {
				...devices['Desktop Chrome'],
				viewport: { width: 1440, height: 900 },
			},
		},
		{
			name: 'mobile-chromium',
			use: {
				...devices['Pixel 7'],
			},
		},
	],
	webServer: {
		command: `npx astro preview --host 127.0.0.1 --port ${PORT} --ignore-lock`,
		url: BASE_URL,
		reuseExistingServer: !process.env.CI,
		timeout: 30_000,
	},
});
