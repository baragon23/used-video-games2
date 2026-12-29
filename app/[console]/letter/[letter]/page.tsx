import { notFound } from 'next/navigation';
import { catalog, all, letterPath } from '@/lib/catalog';
import { Breadcrumbs, Games, Letters } from '@/components/Catalog';
type Props = { params: Promise<{ console: string; letter: string }> };
export function generateStaticParams() {
	return all().flatMap((p) =>
		Array.from(p.groups)
			.filter(([, g]) => g.length)
			.map(([letter]) => ({ console: p.slug, letter })),
	);
}
async function load({ params }: Props) {
	const { console: slug, letter } = await params;
	const p = catalog(slug) ?? notFound();
	const games = p.groups.get(letter);
	if (!games?.length) notFound();
	return {
		p,
		letter,
		games,
		path: letterPath(p, letter),
		label: letter === '123' ? 'Numbers and symbols' : letter.toUpperCase(),
	};
}
export async function generateMetadata(props: Props) {
	const { p, label, games, path } = await load(props);
	return {
		title: p.name + ' Games – ' + label + ' | Used Video Games',
		description:
			'Compare used prices for ' +
			games.length +
			' ' +
			p.name +
			' titles including ' +
			games
				.slice(0, 3)
				.map((g) => g.name)
				.join(', ') +
			'.',
		alternates: { canonical: path },
	};
}
export default async function Page(props: Props) {
	const { p, label, games, path, letter } = await load(props);
	return (
		<>
			<Breadcrumbs
				items={[
					[p.name, '/' + p.slug],
					[label, path],
				]}
			/>
			<h1>
				{p.name} Games – {label}
			</h1>
			<Letters p={p} current={letter} />
			<Games p={p} games={games} />
		</>
	);
}
