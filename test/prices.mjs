import assert from 'node:assert/strict';
import { summarize } from '../lib/prices.ts';
function listing(value, shipping, condition = 'Good') {
	return {
		condition,
		price: { currency: 'USD', value },
		itemWebUrl: 'https://www.ebay.com/itm/1',
		seller: { feedbackScore: 100, feedbackPercentage: '99' },
		itemLocation: { country: 'US' },
		shippingOptions:
			shipping === undefined ? [] : [{ shippingCost: { currency: 'USD', value: shipping } }],
	};
}
const { conditions, cheapest } = summarize([
	listing('10', '2'),
	listing('8', '0'),
	listing('1'),
	listing('20', '0', 'Other'),
]);
assert.equal(cheapest.price, '$8.00');
assert.equal(conditions[0].average, '$10.00');
assert.equal(conditions[0].count, 2);
assert.deepEqual(
	conditions[0].rows.map((r) => r.price),
	['$8.00', '$12.00', '$1.00 + shipping TBD'],
);
assert.equal(conditions[1].condition, 'Other');
assert.equal(summarize([listing('5')]).cheapest, undefined);
assert.equal(summarize([]).conditions.length, 0);
console.log('Price checks passed');

import { matchingListings } from '../lib/matching.ts';
const items = [
	'GTA 5 PS4',
	'Grand Theft Auto V Playstation 4 Disc Only',
	'GTA 5 PS4 Case Only',
	'GTA 5 PS5',
	'GTA V PS4 Digital Code',
	'GTA V PS4 Bundle',
	'Grand Theft Auto IV PS4',
	'GTA V PS4 No Disc',
	'GTA V PS4 Manual Only',
	'GTA V PS4 replacement case',
].map((title, i) => ({
	...listing('9', '0'),
	itemId: String(i),
	title,
	buyingOptions: ['FIXED_PRICE'],
}));
const matched = matchingListings([...items, items[0]], 'Grand Theft Auto V', 'sony-playstation-4');
assert.deepEqual(
	matched.map((i) => i.itemId),
	['0', '1'],
);
assert.equal(
	matchingListings([{ ...items[0], title: 'Wii Play Nintendo Wii' }], 'Wii Play', 'nintendo-wii')
		.length,
	1,
);
assert.equal(
	matchingListings(
		[{ ...items[0], title: 'Super Mario Kart Wii U' }],
		'Super Mario Kart',
		'nintendo-wii',
	).length,
	0,
);
assert.deepEqual(
	summarize([listing('10', '2'), listing('8', '0'), listing('1'), listing('5', '0', 'Brand New')])
		.stats,
	{ low: 800, mean: 1000, count: 2 },
);
assert.deepEqual(summarize(matched).packages, [
	{ label: 'Disc or cartridge only', low: '$9.00', count: 1 },
]);
console.log('Listing filter checks passed');
