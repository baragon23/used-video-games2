// Run after npm run build.
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const port = '34987';
const base = 'http://127.0.0.1:' + port;
const origin = 'https://www.usedvideo.games';
const server = spawn(
	process.execPath,
	[
		'--require',
		'./test/mock-ebay.cjs',
		'node_modules/next/dist/bin/next',
		'start',
		'-H',
		'127.0.0.1',
		'-p',
		port,
	],
	{
		stdio: 'inherit',
		env: {
			...process.env,
			EBAY_CLIENT_ID: 'test',
			EBAY_CLIENT_SECRET: 'test',
		},
		windowsHide: true,
	},
);
async function check(path, status = 200, redirect) {
	const res = await fetch(base + path, { redirect: 'manual' });
	assert.equal(res.status, status, path);
	if (redirect) assert.equal(new URL(res.headers.get('location'), base).pathname, redirect);
	const html = await res.text();
	if (status === 200 && res.headers.get('content-type')?.includes('text/html')) {
		assert.match(html, /<header class="site-header"><a [^>]*href="\/"[^>]*>/, path);
		assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, path);
	}
	return html;
}
const locations = (xml) =>
	Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]).pathname);
try {
	for (let i = 0; i < 80; i++) {
		if (server.exitCode !== null) throw Error('Server failed to start');
		await delay(150);
		try {
			await fetch(base);
			break;
		} catch {}
	}
	const home = await check('/');
	// Emotion must flush styles into the head before React hydrates the MUI tree.
	const [head, body] = home.split('</head>');
	assert.match(head, /<style data-emotion=/);
	assert.doesNotMatch(body, /<style data-emotion=/);
	assert.match(home, /<title>Used Video Games/);
	assert.match(home, /<h1>Compare Used Video Game Prices<\/h1>/);
	assert.doesNotMatch(head, /property="og:|name="twitter:/);
	assert.doesNotMatch(body, /<h6/);
	assert.equal((body.match(/<details>/g) ?? []).length, 8);
	const schemas = (html) =>
		Array.from(html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g), (m) =>
			JSON.parse(m[1]),
		);
	const homepageData = schemas(home);
	assert.equal(homepageData.find((x) => x['@type'] === 'WebSite').name, 'UsedVideo.Games');
	assert.equal(homepageData.find((x) => x['@type'] === 'Organization').url, origin + '/');
	const consoleURLs = (html) =>
		schemas(html)
			.find((x) => x['@type'] === 'ItemList')
			.itemListElement.map((item) => item.url);
	const homeConsoles = consoleURLs(home);
	assert.equal(homeConsoles.length, 31);
	const directories = ['nintendo', 'playstation', 'xbox', 'sega', 'atari', 'other-consoles'];
	const grouped = [];
	for (const slug of directories) {
		assert(home.includes('href="/' + slug + '"'));
		const page = await check('/' + slug);
		assert(page.includes('rel="canonical" href="' + origin + '/' + slug + '"'));
		const consoles = consoleURLs(page);
		assert(consoles.length > 0);
		grouped.push(...consoles);
	}
	assert.deepEqual(grouped.sort(), homeConsoles.sort());
	assert.match(await check('/privacy'), /id="affiliate-links"/);
	const featured = Array.from(home.matchAll(/<a [^>]*href="(\/[^/"]+\/[^/"]+)"/g), (m) => m[1]);
	assert.equal(new Set(featured).size, featured.length, 'Duplicate featured game links');
	assert(featured.includes('/nintendo-wii/wii-play'));
	assert(featured.includes('/nintendo-wii/just-dance-3'));
	assert.equal(featured.length, 310);
	for (const path of new Set(featured.map((url) => url.split('/')[1]))) {
		const html = await check('/' + path);
		const games = Array.from(html.matchAll(/<li><a [^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g));
		assert.equal(games.length, 10, path);
		assert.deepEqual(
			games.map((m) => m[1]),
			featured.filter((url) => url.startsWith('/' + path + '/')),
		);
		const names = games.map((m) => m[2].replaceAll('&#x27;', "'").replaceAll('&amp;', '&'));
		assert.deepEqual(
			names,
			[...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true })),
			path,
		);
	}
	assert.match(await check('/robots.txt'), /Sitemap: https:\/\/www.usedvideo.games\/sitemap.xml/);
	const files = locations(await check('/sitemap.xml'));
	assert.equal(files.length, 32);
	const paths = new Set();
	const links = new Set();
	for (const file of files) {
		for (const path of locations(await check(file))) {
			assert(!paths.has(path), path);
			paths.add(path);
			if (path.includes('/letter/')) {
				const html = readFileSync('.next/server/app' + path + '.html', 'utf8');
				assert(html.includes('href="' + origin + path + '"'), path);
				for (const m of html.matchAll(/<a [^>]*href="([^"]+)"/g)) links.add(m[1]);
			}
		}
	}
	const games = [...paths].filter((p) => p.split('/').length === 3);
	for (const slug of [...directories, 'privacy', '']) assert(paths.has('/' + slug));
	assert(home.includes(games.length.toLocaleString('en-US')));
	assert(games.length >= 45949);
	for (const game of games) assert(links.has(game), game);
	console.log(games.length, 'game URLs linked');
	await check('/nintendo-switch-2/dog-6?id=699000', 308, '/nintendo-switch/dog-6');
	await check('/atari-jaguar?id=112&name=Atari+Jaguar', 308, '/atari-jaguar');
	await check(
		'/atari-jaguar/doom?id=52884&name=Doom&platform=Atari+Jaguar',
		308,
		'/atari-jaguar/doom-2',
	);
	assert.match(await check('/atari-jaguar'), /href="\/atari-jaguar\/letter\/d"/);
	assert.match(await check('/atari-jaguar/letter/d'), /href="\/atari-jaguar\/doom-2"/);
	const game = await check('/atari-jaguar/doom-2');
	assert.doesNotMatch(game, /id="game-info-title"/);
	const ps4 = await check('/sony-playstation-4/grand-theft-auto-v');
	const ps3 = await check('/sony-playstation-3/grand-theft-auto-v');
	assert.match(ps4, /\$14\.50/);
	assert.match(
		ps4,
		/<aside[^>]*>[\s\S]*Lowest used[\s\S]*Criminal Enterprise Starter Pack[\s\S]*Also available on[\s\S]*<\/aside>/,
	);
	assert.match(ps3, /Before you buy/);
	assert.doesNotMatch(ps3, /Lowest used/);
	assert.match(game, /Check the .*cartridge/);
	assert.doesNotMatch(ps4, /case only|game-info-title/);
	assert.match(ps3, /temporarily unavailable/);
	assert.match(game, /No matching physical copies/);
	for (const value of [
		'<title>DOOM for Atari Jaguar',
		'name="description"',
		'rel="canonical" href="' + origin + '/atari-jaguar/doom-2"',
		'BreadcrumbList',
		'VideoGame',
	])
		assert(game.includes(value), value);
	for (const path of [
		'/no-such-system',
		'/atari-jaguar/missing-title',
		'/atari-jaguar/letter/zz',
		'/sitemaps/bogus.xml',
	])
		await check(path, 404);
	console.log('SEO checks passed');
} finally {
	server.kill();
}
