import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const MAIN_PAGES = [
	{ route: '/', file: 'index.html', expectedCanonical: 'https://benweston.site/' },
	{ route: '/about', file: 'about/index.html', expectedCanonical: 'https://benweston.site/about/' },
	{
		route: '/experience',
		file: 'experience/index.html',
		expectedCanonical: 'https://benweston.site/experience/',
	},
];

const REDIRECT_PAGES = [
	{ route: '/home', file: 'home/index.html', destination: '/' },
	{ route: '/projects', file: 'projects/index.html', destination: '/#projects' },
];

const REQUIRED_STATIC_FILES = [
	'404.html',
	'robots.txt',
	'sitemap-index.xml',
	'sitemap-0.xml',
	'favicon.svg',
	'favicon.ico',
	'apple-touch-icon.png',
	'favicon-32x32.png',
	'favicon-16x16.png',
];

function readDistFile(relativePath) {
	return fs.readFileSync(path.join(DIST_DIR, relativePath), 'utf8');
}

function stripNonVisibleHtml(html) {
	return html
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<[^>]+>/g, ' ');
}

function resolveDistTarget(urlPath) {
	const cleanPath = urlPath.split('#')[0].split('?')[0];
	if (!cleanPath || cleanPath === '/') {
		return path.join(DIST_DIR, 'index.html');
	}
	const trimmed = cleanPath.replace(/^\/+/, '');
	const directFile = path.join(DIST_DIR, trimmed);
	if (fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
		return directFile;
	}
	const dirIndex = path.join(DIST_DIR, trimmed, 'index.html');
	if (fs.existsSync(dirIndex) && fs.statSync(dirIndex).isFile()) {
		return dirIndex;
	}
	return null;
}

test('dist/ output directory and core static assets exist', () => {
	assert.ok(fs.existsSync(DIST_DIR), 'Expected dist/ directory to exist (run `npm run build` first)');

	for (const file of REQUIRED_STATIC_FILES) {
		const fullPath = path.join(DIST_DIR, file);
		assert.ok(fs.existsSync(fullPath), `Missing expected static asset: dist/${file}`);
	}

	const sitemap = readDistFile('sitemap-0.xml');
	for (const { expectedCanonical } of MAIN_PAGES) {
		assert.ok(
			sitemap.includes(`<loc>${expectedCanonical}</loc>`),
			`Expected sitemap-0.xml to include ${expectedCanonical}`,
		);
	}

	const robots = readDistFile('robots.txt');
	assert.match(robots, /^User-agent:\s*\*/m, 'robots.txt must define User-agent: *');
	assert.ok(
		robots.includes('Sitemap: https://benweston.site/sitemap-index.xml'),
		'robots.txt must declare sitemap-index.xml',
	);

	const notFoundHtml = readDistFile('404.html');
	assert.match(notFoundHtml, /<html\b[^>]*\blang="en-GB"/i, '404.html must set lang="en-GB"');
	assert.match(
		notFoundHtml,
		/<meta\b[^>]*\bname="robots"[^>]*\bcontent="noindex"/i,
		'404.html must set noindex meta tag',
	);
	assert.equal((notFoundHtml.match(/<h1\b/gi) ?? []).length, 1, '404.html must have one <h1>');
});

for (const { route, file, expectedCanonical } of MAIN_PAGES) {
	test(`page ${route} satisfies HTML, SEO, accessibility, and zero-JS contracts`, () => {
		const fullPath = path.join(DIST_DIR, file);
		assert.ok(fs.existsSync(fullPath), `Missing built page: dist/${file}`);

		const html = readDistFile(file);

		// Locale & document structure
		assert.match(html, /<html\b[^>]*\blang="en-GB"/i, `${route} must set lang="en-GB"`);
		assert.match(html, /<a\b[^>]*class="skip-link"[^>]*href="#main-content"/i, `${route} must include skip-to-content link`);
		assert.match(html, /<header\b/i, `${route} must include semantic <header>`);
		assert.match(html, /<nav\b/i, `${route} must include semantic <nav>`);
		assert.match(html, /<main\b[^>]*\bid="main-content"/i, `${route} must include <main id="main-content">`);
		assert.match(html, /<footer\b/i, `${route} must include semantic <footer>`);

		// Structured data (JSON-LD)
		const jsonLdMatch = html.match(
			/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i,
		);
		assert.ok(jsonLdMatch, `${route} missing JSON-LD structured data`);
		const jsonLd = JSON.parse(jsonLdMatch[1]);
		assert.equal(jsonLd['@context'], 'https://schema.org');
		assert.ok(
			Array.isArray(jsonLd['@graph']) &&
				jsonLd['@graph'].some((item) => item['@type'] === 'WebSite') &&
				jsonLd['@graph'].some((item) => item['@type'] === 'Person'),
			`${route} JSON-LD must define WebSite and Person entities`,
		);

		// Exactly one <h1> per page
		const h1Matches = html.match(/<h1\b/gi) ?? [];
		assert.equal(h1Matches.length, 1, `${route} should contain exactly one <h1>`);

		// Primary SEO & social tags
		assert.match(html, /<title>[^<]*Ben Weston[^<]*<\/title>/i, `${route} missing Ben Weston <title>`);
		assert.match(
			html,
			/<meta\b[^>]*\bname="description"[^>]*\bcontent="[^"]{20,}"/i,
			`${route} missing descriptive meta description`,
		);
		assert.ok(
			html.includes(`rel="canonical" href="${expectedCanonical}"`),
			`${route} missing expected canonical URL ${expectedCanonical}`,
		);
		assert.match(html, /property="og:title"/i, `${route} missing og:title`);
		assert.match(html, /property="og:description"/i, `${route} missing og:description`);
		assert.match(html, /property="og:image"/i, `${route} missing og:image`);
		assert.match(html, /name="twitter:card"/i, `${route} missing twitter:card`);

		// Every <img> must include a non-empty alt attribute
		const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
		for (const img of imgTags) {
			assert.match(img, /\balt="[^"]+"/i, `${route} has <img> without non-empty alt: ${img}`);
		}

		// Zero external JS bundles (only tiny inline theme scripts allowed)
		const externalScripts = html.match(/<script\b[^>]*\bsrc=/gi) ?? [];
		assert.equal(
			externalScripts.length,
			0,
			`${route} must not ship external JS bundles (found: ${externalScripts.join(', ')})`,
		);

		// All internal href="/..." links and local src="/..." assets resolve in dist/
		const internalLinks = [...html.matchAll(/\b(?:href|src)="(\/[^"]*)"/gi)].map((m) => m[1]);
		for (const target of internalLinks) {
			if (target.startsWith('//')) continue;
			const resolved = resolveDistTarget(target);
			assert.ok(resolved, `${route} references unresolved internal target: ${target}`);
		}

		// Editorial & privacy standards (GEMINI.md)
		const visibleText = stripNonVisibleHtml(html);
		assert.ok(!visibleText.includes('—'), `${route} visible copy must not contain em dashes`);
		assert.ok(
			!/\bGCP\b|Google Cloud Platform/i.test(visibleText),
			`${route} must use "Google Cloud", never "Google Cloud Platform" or "GCP"`,
		);
		assert.ok(
			!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(visibleText),
			`${route} must not expose email addresses in public markup`,
		);
	});
}

test('redirect pages and firebase.json multisite config match', () => {
	for (const { route, file, destination } of REDIRECT_PAGES) {
		const html = readDistFile(file);
		assert.ok(
			html.includes(`url=${destination}`),
			`Expected dist/${file} (${route}) to redirect to ${destination}`,
		);
	}

	const firebaseConfig = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'firebase.json'), 'utf8'));
	assert.ok(Array.isArray(firebaseConfig.hosting), 'firebase.json hosting must be an array');

	for (const targetName of ['live', 'stage']) {
		const site = firebaseConfig.hosting.find((entry) => entry.target === targetName);
		assert.ok(site, `firebase.json missing hosting target "${targetName}"`);
		assert.equal(site.public, 'dist');
		assert.equal(site.cleanUrls, true);

		for (const { route, destination } of REDIRECT_PAGES) {
			const match = site.redirects?.find(
				(r) => r.source === route && r.destination === destination && r.type === 301,
			);
			assert.ok(
				match,
				`firebase.json target "${targetName}" missing 301 redirect ${route} -> ${destination}`,
			);
		}

		// Security & immutable asset caching headers
		const globalHeaders = site.headers?.find((h) => h.source === '**')?.headers ?? [];
		for (const key of [
			'Content-Security-Policy',
			'X-Content-Type-Options',
			'X-Frame-Options',
			'Referrer-Policy',
			'Permissions-Policy',
		]) {
			assert.ok(
				globalHeaders.some((h) => h.key === key && h.value.length > 0),
				`firebase.json target "${targetName}" missing global security header ${key}`,
			);
		}

		const astroCacheHeaders = site.headers?.find((h) => h.source === '/_astro/**')?.headers ?? [];
		assert.ok(
			astroCacheHeaders.some(
				(h) => h.key === 'Cache-Control' && h.value.includes('immutable'),
			),
			`firebase.json target "${targetName}" missing immutable Cache-Control for /_astro/**`,
		);
	}
});

test('compiled CSS preserves scroll-driven animation-timeline and accessibility guards', () => {
	const astroAssetDir = path.join(DIST_DIR, '_astro');
	const cssFiles = fs
		.readdirSync(astroAssetDir)
		.filter((name) => name.endsWith('.css'))
		.map((name) => fs.readFileSync(path.join(astroAssetDir, name), 'utf8'));

	assert.ok(cssFiles.length > 0, 'Expected at least one compiled CSS bundle in dist/_astro/');
	const combinedCss = cssFiles.join('\n');

	// Regression guard: ensure Vite/LightningCSS keeps animation-timeline as longhand
	assert.match(
		combinedCss,
		/@supports\s*\(animation-timeline:\s*scroll\(\)\)/,
		'Compiled CSS missing @supports (animation-timeline: scroll()) guard',
	);
	assert.match(
		combinedCss,
		/animation-timeline:\s*scroll\(root\)/,
		'Compiled CSS must preserve longhand animation-timeline: scroll(root)',
	);

	// Accessibility guards
	assert.match(
		combinedCss,
		/prefers-reduced-motion:\s*reduce/,
		'Compiled CSS missing prefers-reduced-motion: reduce media query',
	);
	assert.match(
		combinedCss,
		/prefers-reduced-transparency:\s*reduce/,
		'Compiled CSS missing prefers-reduced-transparency: reduce media query',
	);
});

test('embedded search index is valid and every target anchor resolves on its page', () => {
	const homeHtml = readDistFile('index.html');
	const experienceHtml = readDistFile('experience/index.html');

	assert.match(homeHtml, /id="search-trigger"/, 'Home page missing header search trigger');
	assert.match(homeHtml, /id="search-dialog"/, 'Home page missing search dialog');

	const indexMatch = homeHtml.match(
		/<script\b[^>]*id="search-index-data"[^>]*>([\s\S]*?)<\/script>/i,
	);
	assert.ok(indexMatch, 'Home page missing embedded search index JSON');

	const entries = JSON.parse(indexMatch[1]);
	assert.ok(Array.isArray(entries) && entries.length >= 10, 'Expected populated search index');

	const categories = new Set(entries.map((entry) => entry.category));
	for (const expectedCategory of ['Core Stack', 'Projects', 'Experience', 'Education']) {
		assert.ok(categories.has(expectedCategory), `Search index missing category ${expectedCategory}`);
	}

	const routeHtml = new Map([
		['/', homeHtml],
		['/experience', experienceHtml],
	]);

	for (const entry of entries) {
		const targetHtml = routeHtml.get(entry.route);
		assert.ok(targetHtml, `Unexpected search entry route: ${entry.route}`);
		assert.ok(
			targetHtml.includes(`id="${entry.id}"`),
			`Search target #${entry.id} not found in built HTML for ${entry.route}`,
		);
	}
});
