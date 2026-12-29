import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { bestsellers } from './bestsellers';
import platforms from './platforms';
import type Game from '@/app/Types/Game';

export const origin = 'https://www.usedvideo.games';
export const letters = ['123', ...'abcdefghijklmnopqrstuvwxyz'];
export function group(name: string) {
	const c = name[0]?.toLowerCase();
	return /^[a-z]$/.test(c) ? c : '123';
}
function normalize(name: string) {
	return name
		.normalize('NFKD')
		.toLowerCase()
		.replace(/[()'’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}
function build(p: (typeof platforms)[number]) {
	const games: Game[] =
		p.slug === 'nintendo-switch-2'
			? []
			: JSON.parse(readFileSync(join(process.cwd(), 'public', 'games', p.id + '.json'), 'utf8'))
					.games;
	const byId = new Map(games.map((g) => [g.id, g]));
	const names = new Map(games.map((g) => [normalize(g.name), g]));
	const aliases = new Map<number, Game>();
	// Preserve legacy game links, including titles no longer featured.
	p.games.forEach((item) => {
		let game = byId.get(item.id) ?? names.get(normalize(item.name));
		if (!game) {
			game = { ...item, slug: normalize(item.name) || String(item.id) };
			games.push(game);
			byId.set(game.id, game);
		}
		aliases.set(item.id, game);
	});
	const chart = bestsellers[p.slug];
	const featured = chart.games
		.map(([id, name]) => {
			let game = byId.get(id);
			if (!game) {
				if (id >= 0) throw new Error('Unknown featured game: ' + p.slug + ' ' + name);
				game = { id, name, slug: normalize(name) };
				games.push(game);
				byId.set(id, game);
			} else if (p.slug === 'nintendo-switch-2') {
				// Correct the old display names while retaining their published URL slugs.
				game.name = name;
			}
			return game;
		})
		.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base', numeric: true }));
	if (featured.length !== 10 || new Set(featured.map((g) => g.id)).size !== 10)
		throw new Error('Expected ten distinct games for ' + p.slug);
	const bySlug = new Map<string, Game>();
	const groups = new Map(letters.map((l) => [l, [] as Game[]]));
	for (const g of games) {
		while (bySlug.has(g.slug)) g.slug += '-' + g.id;
		bySlug.set(g.slug, g);
		groups.get(group(g.name))!.push(g);
	}
	for (const list of groups.values()) list.sort((a, b) => a.name.localeCompare(b.name, 'en'));
	return { ...p, games, featured, groups, byId, bySlug, aliases };
}
export type Catalog = ReturnType<typeof build>;
const cache = new Map<string, Catalog>();
export function catalog(slug: string) {
	const p = platforms.find((p) => p.slug === slug);
	if (!p) return;
	if (!cache.has(slug)) cache.set(slug, build(p));
	return cache.get(slug)!;
}
export function all() {
	return platforms.map((p) => catalog(p.slug)!);
}
export const gamePath = (p: Catalog, g: Game) => '/' + p.slug + '/' + g.slug;
export const letterPath = (p: Catalog, l: string) => '/' + p.slug + '/letter/' + l;
