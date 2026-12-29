import { unstable_cache } from 'next/cache';
import { getEbayToken } from './getEbayToken';
import { matchingListings, searchTerm } from './matching';
import { summarize } from './prices';
import type EbayListing from '@/app/Types/EbayListing';

export async function browse(q: string) {
	const token = await getEbayToken();
	const params = new URLSearchParams({
		q,
		category_ids: '139973',
		filter: 'itemLocationCountry:US,buyingOptions:{FIXED_PRICE}',
		limit: '100',
	});
	const response = await fetch('https://api.ebay.com/buy/browse/v1/item_summary/search?' + params, {
		headers: {
			Authorization: 'Bearer ' + token,
			'X-EBAY-C-ENDUSERCTX': 'affiliateCampaignId=5338707380',
		},
		signal: AbortSignal.timeout(5500),
		cache: 'no-store',
	});
	if (!response.ok) throw new Error('eBay search status ' + response.status);
	const data = await response.json();
	if (data.errors || (!Array.isArray(data.itemSummaries) && data.total !== 0))
		throw new Error('Invalid search response');
	return data;
}

// Cache only the fields we display. The time bucket prevents stale-while-revalidate
// from serving an old snapshot after a long gap between visits.
const interval = 15 * 60 * 1000;
const cached = unstable_cache(
	async (game: string, slug: string, bucket: number) => {
		if (!Number.isFinite(bucket)) throw new Error('Invalid price window');
		const data = await browse(searchTerm(game, slug));
		const items: EbayListing[] = data.itemSummaries ?? [];
		const results = summarize(matchingListings(items, game, slug));
		return { ...results, checked: Date.now(), sample: items.length };
	},
	['game-prices-v2', process.env.EBAY_CLIENT_ID === 'test' ? 'fixture' : 'live'],
	{ revalidate: 900 },
);

export async function pricesFor(game: string, slug: string) {
	if (!process.env.EBAY_CLIENT_ID || !process.env.EBAY_CLIENT_SECRET) return null;
	try {
		return await cached(game, slug, Math.floor(Date.now() / interval));
	} catch (error) {
		console.warn(
			'Price lookup failed',
			slug,
			error instanceof Error && error.message.startsWith('eBay search status')
				? error.message
				: 'unavailable',
		);
		return null;
	}
}
