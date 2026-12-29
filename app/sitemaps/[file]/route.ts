import { all, catalog, origin, letterPath, gamePath } from '@/lib/catalog';
import { manufacturers } from '@/lib/manufacturers';
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
	return [{ file: 'directory.xml' }, ...all().map((p) => ({ file: p.slug + '.xml' }))];
}
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
	const file = (await params).file;
	const p = catalog(file.replace(/\.xml$/, ''));
	const paths = !p
		? ['/', '/privacy', ...manufacturers.map((m) => '/' + m.slug)]
		: [
				'/' + p.slug,
				...Array.from(p.groups)
					.filter(([, g]) => g.length)
					.map(([l]) => letterPath(p, l)),
				...p.games.map((g) => gamePath(p, g)),
			];
	return new Response(
		'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
			paths.map((path) => '<url><loc>' + origin + path + '</loc></url>').join('') +
			'</urlset>',
		{ headers: { 'Content-Type': 'application/xml' } },
	);
}
