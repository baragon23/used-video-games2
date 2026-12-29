// Loaded only in the production test server. Never use real credentials or eBay requests.
const original = global.fetch;
global.fetch = async function (input, options) {
	const url = new URL(input.url ?? input);
	if (url.hostname !== 'api.ebay.com') return original(input, options);
	if (url.pathname.includes('/oauth2/'))
		return Response.json({ access_token: 'test', expires_in: 3600 });
	const q = (url.searchParams.get('q') || '').toUpperCase();
	if (q.includes('PS3')) return new Response(null, { status: 503 });
	if (!q.includes('PS4')) return Response.json({ total: 0 });
	const item = {
		title: 'Grand Theft Auto V PS4',
		itemId: '1',
		price: { value: '12.00', currency: 'USD' },
		itemLocation: { country: 'US' },
		condition: 'Good',
		seller: { feedbackPercentage: '99', feedbackScore: 100 },
		buyingOptions: ['FIXED_PRICE'],
		itemWebUrl: 'https://www.ebay.com/itm/1',
		shippingOptions: [{ shippingCost: { currency: 'USD', value: '2.50' } }],
	};
	return Response.json({
		total: 2,
		itemSummaries: [item, { ...item, title: 'GTA 5 PS4 case only', itemId: '2' }],
	});
};
