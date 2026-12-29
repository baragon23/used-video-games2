import { notFound } from 'next/navigation';
import Link from 'next/link';
import { all, catalog, group, letterPath, gamePath, origin } from '@/lib/catalog';
import { Breadcrumbs, Schema } from '@/components/Catalog';
import BuyerSidebar from '@/components/BuyerSidebar';
import { pricesFor } from '@/lib/ebay';
import EbayContainer from '@/components/EbayContainer';

type Props = { params: Promise<{ console: string; slug: string }> };
export const dynamic = 'force-dynamic';
async function load({ params }: Props) {
	const { console: platform, slug } = await params;
	const p = catalog(platform) ?? notFound();
	const g = p.bySlug.get(slug) ?? notFound();
	return { p, g, path: gamePath(p, g) };
}
export async function generateMetadata(props: Props) {
	const { p, g, path } = await load(props);
	return {
		title: g.name + ' for ' + p.name + ' – Used Game Prices & Listings',
		description:
			'Compare used ' +
			g.name +
			' prices for ' +
			p.name +
			'. Browse eBay listings by condition, shipping cost and seller feedback.',
		alternates: { canonical: path },
	};
}
export default async function Page(props: Props) {
	const { p, g, path } = await load(props);
	const results = await pricesFor(g.name, p.slug);
	const letter = group(g.name);
	const others = all().filter((c) => c !== p && c.byId.has(g.id));
	return (
		<>
			<Breadcrumbs
				items={[
					[p.name, '/' + p.slug],
					[letter.toUpperCase(), letterPath(p, letter)],
					[g.name, path],
				]}
			/>
			<Schema
				value={{
					'@type': 'VideoGame',
					name: g.name,
					url: origin + path,
					gamePlatform: p.name,
				}}
			/>
			<h1>
				{g.name} – {p.name}
			</h1>
			<div className="detail">
				<div>
					<h2>Compare eBay listings</h2>
					<p>
						Check each listing for the correct {p.name} edition and included accessories. We
						may earn a commission on purchases.
					</p>
					<EbayContainer game={g.name} platform={p.name} results={results} />
				</div>
				<BuyerSidebar
					game={g.name}
					gameId={g.id}
					slug={p.slug}
					platform={p.name}
					results={results}
				>
					{others.length > 0 && (
						<>
							<h2>Also available on</h2>
							<ul>
								{others.map((c) => (
									<li key={c.slug}>
										<Link prefetch={false} href={gamePath(c, c.byId.get(g.id)!)}>
											{c.name}
										</Link>
									</li>
								))}
							</ul>
						</>
					)}
				</BuyerSidebar>
			</div>
		</>
	);
}
