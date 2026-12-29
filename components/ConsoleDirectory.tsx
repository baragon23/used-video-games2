import Link from 'next/link';
import { Featured, Schema } from './Catalog';
import { type Catalog, origin } from '@/lib/catalog';
import { manufacturers } from '@/lib/manufacturers';

export default function ConsoleDirectory({
	platforms,
	current,
}: {
	platforms: Catalog[];
	current?: string;
}) {
	const heading = current ? 'Browse by console' : 'Browse used games by console';
	return (
		<section aria-labelledby="console-directory">
			<h2 id="console-directory">{heading}</h2>
			<nav aria-label="Browse by manufacturer" className="manufacturers">
				{manufacturers.map((m) => (
					<Link
						key={m.slug}
						prefetch={false}
						aria-current={m.slug === current ? 'page' : undefined}
						href={'/' + m.slug}
					>
						{m.name}
					</Link>
				))}
			</nav>
			<Schema
				value={{
					'@type': 'ItemList',
					name: heading,
					numberOfItems: platforms.length,
					itemListElement: platforms.map((p, i) => ({
						'@type': 'ListItem',
						position: i + 1,
						name: p.name,
						url: origin + '/' + p.slug,
					})),
				}}
			/>
			<div className="console-grid">
				{platforms.map((p) => (
					<section key={p.slug}>
						<h3>
							<Link prefetch={false} href={'/' + p.slug}>
								{p.name} games
							</Link>
						</h3>
						<Featured p={p} compact />
						<Link className="all-games" prefetch={false} href={'/' + p.slug}>
							All {p.name} games <span aria-hidden="true">→</span>
						</Link>
					</section>
				))}
			</div>
		</section>
	);
}
