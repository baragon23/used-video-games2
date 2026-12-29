import { notFound } from 'next/navigation';
import { catalog, all } from '@/lib/catalog';
import { Breadcrumbs, Featured, Letters } from '@/components/Catalog';
import ConsoleDirectory from '@/components/ConsoleDirectory';
import { directory, manufacturers } from '@/lib/manufacturers';
type Props = { params: Promise<{ console: string }> };
export function generateStaticParams() {
	return [...all(), ...manufacturers].map((p) => ({ console: p.slug }));
}
async function load({ params }: Props) {
	const slug = (await params).console;
	return catalog(slug) ?? directory(slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
	const p = await load(props);
	if ('platforms' in p)
		return {
			title: p.title + ' – Compare eBay Prices',
			description: p.description,
			alternates: { canonical: '/' + p.slug },
		};
	return {
		title: 'Used ' + p.name + ' Games – Compare Prices & Listings',
		description:
			'Browse ' +
			p.games.length +
			' ' +
			p.name +
			' games by title. Compare eBay asking prices, condition and seller feedback.',
		alternates: { canonical: '/' + p.slug },
	};
}
export default async function Page(props: Props) {
	const p = await load(props);
	if ('platforms' in p)
		return (
			<div className="directory">
				<Breadcrumbs items={[[p.name, '/' + p.slug]]} />
				<h1>{p.title}</h1>
				<p>{p.description}</p>
				<ConsoleDirectory current={p.slug} platforms={p.platforms} />
			</div>
		);
	return (
		<>
			<Breadcrumbs items={[[p.name, '/' + p.slug]]} />
			<h1>Used {p.name} Games</h1>
			<p>
				Browse {p.games.length.toLocaleString('en-US')} games by title. Select 123 for numbers
				and symbols.
			</p>
			<Letters p={p} />
			<Featured p={p} />
		</>
	);
}
