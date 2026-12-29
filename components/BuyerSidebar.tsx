import type { pricesFor } from '@/lib/ebay';
import { dollars } from '@/lib/prices';
import type { ReactNode } from 'react';

type Props = {
	results: Awaited<ReturnType<typeof pricesFor>>;
	game: string;
	gameId: number;
	platform: string;
	slug: string;
	children: ReactNode;
};
const cartridges = new Set([
	'atari-jaguar',
	'neo-geo',
	'nes',
	'nintendo-3ds',
	'nintendo-64',
	'nintendo-ds',
	'nintendo-game-boy',
	'nintendo-game-boy-advance',
	'nintendo-game-boy-color',
	'nintendo-switch',
	'nintendo-switch-2',
	'sega-32x',
	'sega-genesis',
	'sega-master-system',
	'super-nintendo-entertainment-system-snes',
]);

export default function BuyerSidebar({ results, game, gameId, platform, slug, children }: Props) {
	const { stats, conditions = [] } = results ?? {};
	const cartridge = cartridges.has(slug);
	const media = cartridge ? 'cartridge' : 'disc';
	const newCopy = conditions.find((c) => /^(brand new|new)$/i.test(c.condition) && c.low);
	return (
		<aside aria-label="Buyer guide">
			{results && conditions.length > 0 && (
				<section className="buyer-prices">
					<h2>eBay price summary</h2>
					<dl>
						{stats && (
							<>
								<div>
									<dt>Lowest used</dt>
									<dd>{dollars(stats.low / 100)}</dd>
								</div>
								<div>
									<dt>Average used</dt>
									<dd>{dollars(stats.mean / 100)}</dd>
								</div>
							</>
						)}
						{newCopy && (
							<div>
								<dt>Lowest new</dt>
								<dd>{newCopy.low}</dd>
							</div>
						)}
						{results.packages.map((pkg) => (
							<div key={pkg.label}>
								<dt>
									{pkg.label === 'Complete in box'
										? pkg.label
										: cartridge
											? 'Cartridge only'
											: 'Disc only'}{' '}
									from
								</dt>
								<dd>{pkg.low}</dd>
							</div>
						))}
						<div>
							<dt>Matching listings</dt>
							<dd>{conditions.reduce((sum, c) => sum + c.rows.length, 0)}</dd>
						</div>
					</dl>
					<small>
						Prices include known shipping before tax. Check the seller’s photos to confirm
						what’s included.
					</small>
				</section>
			)}
			<section className="buying">
				<h2>Before you buy</h2>
				<h3>Check the {media}</h3>
				<p>
					Look for {game} and the {platform} label on the {media} itself.{' '}
					{cartridge
						? 'Check the contacts for dirt or corrosion.'
						: 'Check the underside for deep scratches and the center for cracks.'}{' '}
					Ask if the seller tested it.
				</p>
				<h3>What comes with it?</h3>
				<p>
					“{cartridge ? 'Cartridge' : 'Disc'} only” usually means no case or inserts. For a
					complete copy, ask to see the original packaging and any manuals.
				</p>
				{slug === 'nintendo-switch-2' && (
					<p>
						Check whether the package says{' '}
						<a href="https://www.nintendo.com/us/gaming-systems/switch-2/faq/">
							“Game-Key Card”
						</a>{' '}
						if you want to avoid a separate game download.
					</p>
				)}
				{gameId === 3498 && ['sony-playstation-4', 'microsoft-xbox-one'].includes(slug) && (
					<>
						<h3>Which edition of {game} am I buying?</h3>
						<p>
							Check the edition printed on the case. If a seller lists a Premium Edition,
							ask whether the{' '}
							<a href="https://support.rockstargames.com/articles/325ICSkKANrvoXMLoTGpIE/contents-of-the-criminal-enterprise-starter-pack-for-grand-theft-auto-v-and-how-to-claim-them">
								Criminal Enterprise Starter Pack
							</a>{' '}
							code has been redeemed before paying extra.
						</p>
					</>
				)}

				<h3>How much should I pay?</h3>
				<p>
					Compare copies in similar condition with the same extras. These are asking prices.
					Confirm shipping to your address and check the return policy before checkout.
				</p>
			</section>
			{children}
		</aside>
	);
}
