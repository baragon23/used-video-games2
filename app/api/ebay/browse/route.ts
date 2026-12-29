import { browse } from '@/lib/ebay';
import { NextResponse } from 'next/server';
export async function GET(request: Request) {
	const q = new URL(request.url).searchParams.get('q')?.trim();
	if (!q) return NextResponse.json({ error: 'Missing query parameter "q"' }, { status: 400 });
	try {
		return NextResponse.json(await browse(q), {
			headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300' },
		});
	} catch {
		return NextResponse.json({ error: 'eBay search unavailable' }, { status: 502 });
	}
}
