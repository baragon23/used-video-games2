const questions = [
	[
		'Where can I find cheap used video games?',
		'Choose your console and open a game to compare listings. If you only want to play, check loose copies first. A lower item price can disappear once you add shipping.',
	],
	[
		'How much is my used game worth?',
		'Use the asking prices for copies in similar condition as a starting point. For evidence of what buyers actually paid, check recently sold listings for the same edition, region and packaging.',
	],
	[
		'How can I buy used games safely on eBay?',
		'Review recent seller feedback, read the return policy and look for photos of the actual copy. Keep messages and payment on eBay so you have a record of the transaction.',
	],
	[
		'What does CIB mean?',
		'CIB stands for “complete in box.” Sellers may disagree about whether inserts, maps or extras count, so check the list of included items.',
	],
	[
		'What is the difference between loose and complete games?',
		'A loose game usually comes as just the disc or cartridge. A complete copy includes the original packaging and the materials that came with that edition.',
	],
	[
		'Why do some retro games cost so much?',
		'A small print run, strong collector demand or scarce original packaging can push up prices. Check the region and edition before comparing two similar-looking copies.',
	],
	[
		'Do the prices include shipping?',
		'We add shipping when eBay provides a cost. Listings with unknown shipping still appear, but we leave them out of the low and average prices. Tax is separate.',
	],
	[
		'How often do prices update?',
		'We check eBay when someone opens a game page and can reuse the results for up to 15 minutes. Look for the UTC timestamp on the page and confirm the final total at checkout.',
	],
];
export default function BuyerGuide() {
	return (
		<div className="buyer-guide">
			<section>
				<h2>How to buy used video games</h2>
				<h3>Match the game to your console</h3>
				<p>
					Start with the system you own. A game can have the same title on several consoles,
					and a seller may show a case from a different release. Look for the platform name on
					the disc or cartridge. For imports, check the region, language options and
					compatibility with your system.
				</p>
				<h3>Compare the amount you’ll pay</h3>
				<p>
					A $12 game with $6 shipping costs more than a $16 copy with free shipping. Compare
					totals within the same condition, then check what comes in the box. If you want the
					original manual, it may cost less to buy a complete copy than to track down the
					manual separately.
				</p>
				<h3>Look closely at the photos</h3>
				<p>
					For discs, look for cracks near the center and deep scratches on the playing surface.
					For cartridges, check the contacts for corrosion. If a game saves progress on the
					cartridge, ask whether it still holds a save after the console powers off. For
					collectible releases, ask for clear photos of the label and packaging.
				</p>
				<h3>Check the seller’s recent feedback</h3>
				<p>
					Read comments about how accurately the seller describes games and how they pack them
					for shipping. If a listing says “untested,” ask what happens if the game won’t load.
					Check who pays for return shipping before you decide.
				</p>
			</section>
			<section className="home-faq">
				<h2>Frequently asked questions</h2>
				{questions.map(([q, a]) => (
					<details key={q}>
						<summary>
							<h3>{q}</h3>
						</summary>
						<p>{a}</p>
					</details>
				))}
			</section>
		</div>
	);
}
