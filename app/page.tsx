import { Schema } from '@/components/Catalog';
import ConsoleDirectory from '@/components/ConsoleDirectory';
import BuyerGuide from '@/components/BuyerGuide';
import { all, origin } from '@/lib/catalog';

const platforms = all();
const counts = [
	['Game pages', platforms.reduce((sum, p) => sum + p.games.length, 0)],
	['Consoles', platforms.length],
	['Featured games', platforms.reduce((sum, p) => sum + p.featured.length, 0)],
] as const;
export const metadata = {
	title: 'Used Video Games – Compare Prices on Retro & Modern Games',
	description: `Compare used video game prices across ${platforms.length} consoles. Find retro and modern games on eBay and compare condition, shipping costs and seller feedback.`,
	alternates: { canonical: '/' },
};

export default function HomePage() {
	return (
		<div className="directory">
			<Schema
				value={{
					'@type': 'WebSite',
					'@id': origin + '/#website',
					name: 'UsedVideo.Games',
					url: origin + '/',
					publisher: { '@id': origin + '/#publisher' },
				}}
			/>
			<Schema
				value={{
					'@type': 'Organization',
					'@id': origin + '/#publisher',
					name: 'UsedVideo.Games',
					url: origin + '/',
				}}
			/>
			<header>
				<h1>Compare Used Video Game Prices</h1>
				<p>
					From NES cartridges to PS5 discs, compare eBay listings for games located in the US.
					Pick a console and a game to see the lowest asking prices by condition, check seller
					feedback and compare totals including shipping when available.
				</p>
				<dl className="catalog-counts">
					{counts.map(([label, count]) => (
						<div key={label}>
							<dt>{label}</dt>
							<dd>{count.toLocaleString('en-US')}</dd>
						</div>
					))}
				</dl>
			</header>
			<ConsoleDirectory platforms={platforms} />
			<BuyerGuide />
		</div>
	);
}
