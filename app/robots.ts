import { origin } from '@/lib/catalog';
export default function robots() {
	return {
		rules: { userAgent: '*', allow: '/', disallow: '/api/' },
		sitemap: origin + '/sitemap.xml',
	};
}
