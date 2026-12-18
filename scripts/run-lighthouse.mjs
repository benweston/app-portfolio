import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const chromePath = process.env.CHROME_PATH || chromium.executablePath();
if (!chromePath || !fs.existsSync(chromePath)) {
	console.error(
		'Could not find Chromium binary. Run `npx playwright install chromium` or set CHROME_PATH.',
	);
	process.exit(1);
}

const lhciBin = path.join(process.cwd(), 'node_modules', '.bin', 'lhci');
const result = spawnSync(lhciBin, ['autorun', '--config=./lighthouserc.json'], {
	stdio: 'inherit',
	env: {
		...process.env,
		CHROME_PATH: chromePath,
	},
});

process.exit(result.status ?? 1);
