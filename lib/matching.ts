import type EbayListing from '@/app/Types/EbayListing';

// Each group lists common seller spellings for one catalog platform.
const aliases: Record<string, string[]> = {
	'atari-jaguar': ['Jaguar'],
	'microsoft-xbox': ['original xbox', 'xbox original', 'xbox'],
	'microsoft-xbox-360': ['xbox 360', 'x360'],
	'microsoft-xbox-one': ['xbox one', 'xb1'],
	'microsoft-xbox-series-x-s': ['xbox series x', 'series x', 'xbox series s', 'xbox series'],
	'neo-geo': ['neo geo', 'neogeo'],
	nes: ['nes', 'nintendo entertainment system'],
	'nintendo-3ds': ['3ds'],
	'nintendo-64': ['n64', 'nintendo 64'],
	'nintendo-ds': ['nintendo ds', 'nds', 'ds'],
	'nintendo-game-boy': ['game boy', 'gameboy', 'gb'],
	'nintendo-game-boy-advance': ['game boy advance', 'gba', 'gameboy advance'],
	'nintendo-game-boy-color': ['gbc', 'game boy color', 'gameboy color'],
	'nintendo-gamecube': ['gamecube', 'game cube', 'ngc'],
	'nintendo-switch': ['switch'],
	'nintendo-switch-2': ['switch 2'],
	'nintendo-wii': ['wii'],
	'nintendo-wii-u': ['wii u', 'wiiu'],
	'panasonic-3do': ['3do'],
	'sega-32x': ['32x'],
	'sega-cd': ['sega cd', 'mega cd'],
	'sega-dreamcast': ['dreamcast'],
	'sega-genesis': ['genesis', 'mega drive'],
	'sega-master-system': ['master system'],
	'sega-saturn': ['saturn'],
	'sony-playstation': ['ps1', 'psx', 'playstation 1', 'playstation'],
	'sony-playstation-2': ['ps2', 'playstation 2'],
	'sony-playstation-3': ['ps3', 'playstation 3'],
	'sony-playstation-4': ['ps4', 'playstation 4'],
	'sony-playstation-5': ['ps5', 'playstation 5'],
	'super-nintendo-entertainment-system-snes': ['snes', 'super nintendo'],
};
export function searchTerm(game: string, slug: string) {
	const platform = aliases[slug]?.[0] ?? slug.replaceAll('-', ' ');
	return (game.replace(/\s*\([^()]*\)\s*$/, '') + ' ' + platform).trim();
}

function clean(value: string) {
	return value
		.normalize('NFKD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replace(/\bgrand theft auto\b/g, 'gta')
		.replace(/\bgta\s*([3456])\b/g, 'gta $1')
		.replace(/\bplay\s*station\s*([1-5])\b/g, 'ps$1')
		.replace(/\bps\s+([1-5])\b/g, 'ps$1')
		.replace(/\bxbox360\b/g, 'xbox 360')
		.replace(/['’]/g, '')
		.replace(/[^\p{L}\p{N}]+/gu, ' ')
		.trim();
}
const numerals: Record<string, string> = {
	ii: '2',
	iii: '3',
	iv: '4',
	v: '5',
	vi: '6',
	vii: '7',
	viii: '8',
	ix: '9',
};
function titleWords(s: string) {
	return clean(s)
		.split(' ')
		.map((w) => numerals[w] ?? w)
		.join(' ');
}
const unwanted =
	/\b(case|box|cover|artwork|insert|manual|steelbook|booklet|packaging|art|map)( and (case|manual|artwork|box|cover|inserts?))* only\b|\b(no|without|missing) (game|disc|disk|cart|cartridge|game disc)\b|\b(empty|replacement|repro|reproduction|replica|lot|bundle|digital|download|code only|download code|activation key|account|dlc|guide|poster|not working|for parts|inlay|box art|artwork only|console bundle|pick your|choose your|you pick|console only|case and manual no disc)\b/;
const variants = Object.entries(aliases)
	.flatMap(([slug, words]) => words.map((w) => ({ slug, word: clean(w) })))
	.sort((a, b) => b.word.length - a.word.length);
export function matchingListings(items: EbayListing[], game: string, slug: string) {
	const expected = titleWords(game.replace(/\s*\([^()]*\)\s*$/, ''));
	const seen = new Set<string>();
	return items.filter((item) => {
		if (
			!item.itemId ||
			seen.has(item.itemId) ||
			!item.title ||
			!expected ||
			item.itemLocation?.country !== 'US' ||
			!item.buyingOptions?.includes('FIXED_PRICE')
		)
			return false;
		let title = ' ' + titleWords(item.title) + ' ';
		if (unwanted.test(title.replace(' ' + expected + ' ', ' '))) return false;
		// Consume longer names first so e.g. Wii U cannot match Wii.
		if (!title.includes(' ' + expected + ' ')) return false;
		const suffix = title.split(' ' + expected + ' ')[1];
		if (/^(?:\d{1,2}|x|xi|xii|part \d+)(?: |$)/.test(suffix)) return false;
		let matched = false;
		for (const v of variants) {
			const token = ' ' + v.word + ' ';
			if (!title.includes(token)) continue;
			if (v.slug !== slug) return false;
			matched = true;
			title = title.replaceAll(token, ' ');
		}
		if (!matched) return false;
		seen.add(item.itemId);
		return true;
	});
}
