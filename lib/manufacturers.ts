import { all } from './catalog';

export const manufacturers = [
	{
		slug: 'nintendo',
		name: 'Nintendo',
		title: 'Used Nintendo Games',
		description:
			'Compare Nintendo game prices from NES and Game Boy to Wii and Switch. Choose the system printed on your cartridge or disc to find matching listings.',
		matches: /^(nintendo-|nes$|super-nintendo-)/,
	},
	{
		slug: 'playstation',
		name: 'Sony PlayStation',
		title: 'Used PlayStation Games',
		description:
			'Browse games for the original PlayStation through PS5. For a game released on multiple generations, compare the edition printed on the disc with the case.',
		matches: /^sony-playstation/,
	},
	{
		slug: 'xbox',
		name: 'Microsoft Xbox',
		title: 'Used Xbox Games',
		description:
			'Compare games for the original Xbox, Xbox 360, Xbox One and Xbox Series X/S. Check that your console has a disc drive before buying a physical copy.',
		matches: /^microsoft-xbox/,
	},
	{
		slug: 'sega',
		name: 'Sega',
		title: 'Used Sega Games',
		description:
			'Explore Sega cartridges and discs from the Master System to the Dreamcast. Check whether a Genesis title needs a Sega CD or 32X add-on before you buy.',
		matches: /^sega-/,
	},
	{
		slug: 'atari',
		name: 'Atari',
		title: 'Used Atari Jaguar Games',
		description:
			'Browse Atari Jaguar games by title and compare current asking prices. Check whether the seller includes the original controller overlay for games that use one.',
		matches: /^atari-/,
	},
	{
		slug: 'other-consoles',
		name: 'Other consoles',
		title: 'Used Neo Geo and 3DO Games',
		description:
			'Compare Neo Geo and Panasonic 3DO games. Ask for a photo of the actual game and check the format, especially when a Neo Geo listing mentions AES, MVS or CD.',
		matches: /^(neo-geo|panasonic-3do)$/,
	},
];
export function directory(slug: string) {
	const manufacturer = manufacturers.find((m) => m.slug === slug);
	if (!manufacturer) return;
	return { ...manufacturer, platforms: all().filter((p) => manufacturer.matches.test(p.slug)) };
}
