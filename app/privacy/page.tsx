import { Breadcrumbs } from '@/components/Catalog';

export const metadata = {
	title: 'Privacy Policy and Affiliate Disclosure | UsedVideo.Games',
	description: 'How UsedVideo.Games uses analytics, browser storage and eBay affiliate links.',
	alternates: { canonical: '/privacy' },
};
export default function PrivacyPage() {
	return (
		<article className="directory privacy">
			<Breadcrumbs items={[['Privacy policy', '/privacy']]} />
			<h1>Privacy policy</h1>
			<p>
				You can browse UsedVideo.Games without creating an account. When you request a page, our
				hosting provider, Netlify, receives connection information such as your IP address and
				the requested URL to deliver the site.
			</p>
			<h2>Analytics and browser storage</h2>
			<p>
				We load Google Analytics to understand how visitors use the site. Google may receive
				information about your browser and the pages you visit and may use cookies. Read{' '}
				<a href="https://policies.google.com/technologies/partner-sites">
					how Google uses information from partner sites
				</a>{' '}
				or see{' '}
				<a href="https://support.google.com/analytics/answer/181881">
					Google’s Analytics opt-out options
				</a>
				.
			</p>
			<p>
				The site reads a saved theme preference from your browser’s local storage if one exists.
				You can remove site data and manage cookies in your browser settings.
			</p>
			<h2 id="affiliate-links">Affiliate disclosure</h2>
			<p>
				When you open a game page, our server searches eBay using the game and console names. We
				may earn a commission when you buy through an eBay link. Affiliate links can identify our
				referral to eBay.
			</p>
			<p>
				Purchases and payments take place on eBay. See{' '}
				<a href="https://www.ebay.com/help/policies/member-behavior-policies/user-privacy-notice-privacy-policy?id=4260">
					eBay’s privacy notice
				</a>{' '}
				for how it handles your information.
			</p>
		</article>
	);
}
