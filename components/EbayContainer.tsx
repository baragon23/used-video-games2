import EbayConditionTable from './EbayConditionTable';
import type { pricesFor } from '@/lib/ebay';
import { dollars } from '@/lib/prices';

type Props = { game: string; platform: string; results: Awaited<ReturnType<typeof pricesFor>> };
export default function EbayContainer({ game, platform, results }: Props) {
	const { stats, cheapest, conditions = [] } = results ?? {};
	const total = conditions.reduce((n, c) => n + c.rows.length, 0);
	return (
		<>
			{!results ? (
				<p role="status">eBay prices are temporarily unavailable. Try again later.</p>
			) : (
				<>
					{stats ? (
						<p className="price-lead">
							Used copies of {game} for {platform} start at{' '}
							<strong>{dollars(stats.low / 100)}</strong>. The average asking price is{' '}
							<strong>{dollars(stats.mean / 100)}</strong> across {stats.count} used{' '}
							{stats.count === 1 ? 'listing' : 'listings'} with known shipping.
						</p>
					) : (
						<p>
							{total
								? 'No used copies with a known shipping cost in this sample.'
								: 'No matching physical copies in this search.'}
						</p>
					)}
					<p className="price-note">
						Checked{' '}
						<time dateTime={new Date(results.checked).toISOString()}>
							{new Date(results.checked).toISOString().slice(0, 16).replace('T', ' ')} UTC
						</time>
						. Matched {total} of {results.sample} fixed-price results. Totals include known
						shipping before tax. Asking prices may change.
					</p>
					{cheapest && (
						<p>
							Lowest total across all conditions{' '}
							<a href={cheapest.url} target="_blank" rel="sponsored noopener noreferrer">
								{cheapest.price} · {cheapest.title}
							</a>
						</p>
					)}
					{total > 0 && (
						<>
							<div style={{ overflowX: 'auto' }}>
								<table className="summary" aria-label="Asking prices by condition">
									<thead>
										<tr>
											<th>Condition</th>
											<th>Low</th>
											<th>Average</th>
											<th>Known shipping / Total</th>
										</tr>
									</thead>
									<tbody>
										{conditions.map((c) => (
											<tr key={c.condition}>
												<th scope="row">{c.condition}</th>
												<td>{c.low ?? '—'}</td>
												<td>{c.average ?? '—'}</td>
												<td>
													{c.count} / {c.rows.length}
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
							<p className="price-note">
								Listings with unknown shipping appear below but do not affect the low or
								average. New and refurbished listings are separate from used totals.
							</p>
						</>
					)}
				</>
			)}
			{conditions.map((c) => (
				<EbayConditionTable key={c.condition} condition={c.condition} listings={c.rows} />
			))}
		</>
	);
}
