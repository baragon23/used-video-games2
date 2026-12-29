import { all, origin } from '@/lib/catalog';
export const dynamic = 'force-static';
export function GET() {
	const links = all().map(
		(p) => '<sitemap><loc>' + origin + '/sitemaps/' + p.slug + '.xml</loc></sitemap>',
	);
	links.unshift('<sitemap><loc>' + origin + '/sitemaps/directory.xml</loc></sitemap>');
	return new Response(
		'<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
			links.join('') +
			'</sitemapindex>',
		{ headers: { 'Content-Type': 'application/xml' } },
	);
}
