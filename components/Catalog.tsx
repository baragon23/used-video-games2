import Link from 'next/link';
import { Catalog, gamePath, letterPath, origin } from '@/lib/catalog';
import type Game from '@/app/Types/Game';
export function Schema({ value }: { value: object }) {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{
				__html: JSON.stringify({ '@context': 'https://schema.org', ...value }).replace(
					/</g,
					'\\u003c',
				),
			}}
		/>
	);
}
export function Breadcrumbs({ items }: { items: string[][] }) {
	const crumbs = [['Home', '/'], ...items];
	return (
		<>
			<nav aria-label="Breadcrumb" className="crumbs">
				{crumbs.map(([name, path], i) => (
					<span key={path}>
						{i > 0 ? ' / ' : ''}
						{i === crumbs.length - 1 ? (
							<span aria-current="page">{name}</span>
						) : (
							<Link prefetch={false} href={path}>
								{name}
							</Link>
						)}
					</span>
				))}
			</nav>
			<Schema
				value={{
					'@type': 'BreadcrumbList',
					itemListElement: crumbs.map(([name, path], i) => ({
						'@type': 'ListItem',
						position: i + 1,
						name,
						item: origin + path,
					})),
				}}
			/>
		</>
	);
}
export function Letters({ p, current }: { p: Catalog; current?: string }) {
	return (
		<nav className="letters" aria-label="Games by first letter">
			{Array.from(p.groups).map(([l, g]) =>
				g.length ? (
					<Link
						key={l}
						prefetch={false}
						aria-current={current === l ? 'page' : undefined}
						href={letterPath(p, l)}
					>
						{l.toUpperCase()}
					</Link>
				) : (
					<span key={l}>{l.toUpperCase()}</span>
				),
			)}
		</nav>
	);
}
export function Games({ p, games }: { p: Catalog; games: Game[] }) {
	return (
		<ul className="games">
			{games.map((g) => (
				<li key={g.id}>
					<Link prefetch={false} href={gamePath(p, g)}>
						{g.name}
					</Link>
				</li>
			))}
		</ul>
	);
}

export function Featured({ p, compact = false }: { p: Catalog; compact?: boolean }) {
	return (
		<section className="featured">
			{!compact && <h2>Featured games for {p.name}</h2>}
			<ul className={compact ? 'featured-list' : 'games'}>
				{p.featured.map((g) => (
					<li key={g.id}>
						<Link prefetch={false} href={gamePath(p, g)}>
							{g.name}
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
