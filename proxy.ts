import { NextRequest, NextResponse } from 'next/server';
import { catalog, gamePath } from './lib/catalog';

export function proxy(request: NextRequest) {
	const url = request.nextUrl.clone();
	const [, slug, part] = url.pathname.split('/');
	const p = catalog(slug);
	if (!p) return NextResponse.next();
	const id = Number(url.searchParams.get('id'));
	if (part) {
		const game = p.byId.get(id) ?? p.aliases.get(id) ?? p.bySlug.get(part);
		if (game) url.pathname = gamePath(p, game);
		else if (slug === 'nintendo-switch-2') {
			// Older Switch 2 lists linked every original Switch game under this prefix.
			const original = catalog('nintendo-switch')!;
			const legacy = original.byId.get(id);
			if (!legacy) return NextResponse.next();
			url.pathname = gamePath(original, legacy);
		} else return NextResponse.next();
	}
	for (const key of ['id', 'name', 'platform']) url.searchParams.delete(key);
	return NextResponse.redirect(url, 308);
}
export const config = { matcher: [{ source: '/:console/:game?', has: [{ type: 'query', key: 'id' }] }] };
