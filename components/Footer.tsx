import Link from 'next/link';

export default function Footer() {
	return (
		<footer className="site-footer">
			<p id="affiliate-disclosure">
				UsedVideo.Games may earn a commission when you buy through our eBay links.
			</p>
			<nav aria-label="Footer">
				<Link href="/">© {new Date().getFullYear()} UsedVideo.Games</Link>
				<Link href="/privacy#affiliate-links">Affiliate disclosure</Link>
				<Link href="/privacy">Privacy policy</Link>
			</nav>
		</footer>
	);
}
