import type EbayListing from '@/app/Types/EbayListing';
import type { GameListingRow } from '@/app/Types/GameListingRow';
const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const dollars = (n: number) => formatter.format(n);

export function summarize(items: EbayListing[]) {
	const groups = new Map<string, GameListingRow[]>();
	let cheapest: GameListingRow | undefined;
	for (const item of items) {
		const url = item.itemAffiliateWebUrl || item.itemWebUrl;
		const shipping = item.shippingOptions?.[0]?.shippingCost;
		const shippingKnown =
			shipping?.currency === 'USD' &&
			!!shipping.value?.trim() &&
			Number.isFinite(Number(shipping.value)) &&
			Number(shipping.value) >= 0;
		const priceNum =
			(Math.round(Number(item.price?.value) * 100) +
				(shippingKnown ? Math.round(Number(shipping.value) * 100) : 0)) /
			100;
		if (
			!url?.startsWith('https://') ||
			item.price?.currency !== 'USD' ||
			!Number.isFinite(priceNum) ||
			!(Number(item.price.value) > 0) ||
			!item.seller ||
			!item.itemLocation
		)
			continue;
		const condition = item.condition || 'Unspecified';
		const row = {
			id: item.itemId,
			url,
			title: item.title,
			priceNum,
			shippingKnown,
			price: dollars(priceNum) + (shippingKnown ? '' : ' + shipping TBD'),
			feedback: item.seller.feedbackPercentage + '% (' + item.seller.feedbackScore + ')',
			location: item.itemLocation.country,
		};
		const rows = groups.get(condition) ?? [];
		rows.push(row);
		groups.set(condition, rows);
		if (shippingKnown && (!cheapest || priceNum < cheapest.priceNum)) cheapest = row;
	}
	const order = ['Brand New', 'New', 'Like New', 'Very Good', 'Good', 'Acceptable'];
	const rank = (s: string) => {
		const i = order.indexOf(s.replace(' - Refurbished', ''));
		return i < 0 ? order.length : i;
	};
	const conditions = Array.from(groups)
		.sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
		.map(([condition, rows]) => {
			rows.sort(
				(a, b) => Number(b.shippingKnown) - Number(a.shippingKnown) || a.priceNum - b.priceNum,
			);
			const known = rows.filter((r) => r.shippingKnown);
			return {
				condition,
				rows,
				count: known.length,
				low: known[0]?.price,
				average: known.length
					? dollars(known.reduce((sum, r) => sum + r.priceNum, 0) / known.length)
					: undefined,
			};
		});
	const used = conditions
		.filter((c) => /^(?:used|pre-owned|like new|very good|good|acceptable)$/i.test(c.condition))
		.flatMap((c) => c.rows)
		.filter((r) => r.shippingKnown)
		.sort((a, b) => a.priceNum - b.priceNum);
	const stats = used.length
		? {
				count: used.length,
				low: Math.round(used[0].priceNum * 100),
				mean: Math.round(
					used.reduce((total, r) => total + Math.round(r.priceNum * 100), 0) / used.length,
				),
			}
		: null;
	const packages = [
		{
			label: 'Complete in box',
			pattern: /\b(cib|complete in (?:box|case)|complete with manual)\b/i,
		},
		{
			label: 'Disc or cartridge only',
			pattern: /\b(disc|disk|cart|cartridge|game) only\b|\b(loose|no case)\b/i,
		},
	].flatMap(({ label, pattern }) => {
		const rows = used.filter((r) => pattern.test(r.title));
		return rows.length ? [{ label, low: rows[0].price, count: rows.length }] : [];
	});
	return { conditions, cheapest, stats, packages };
}
