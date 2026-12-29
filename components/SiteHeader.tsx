import Link from 'next/link';
import '@fontsource/jersey-10/latin-400.css';

export default function SiteHeader() {
	return (
		<header className="site-header">
			<Link className="wordmark" href="/" aria-label="UsedVideo.Games home">
				<svg viewBox="0 0 36 24" aria-hidden="true" shapeRendering="crispEdges">
					<path
						fill="#00838f"
						d="M5 4h26v2h2v5h2v6h1v5h-2v2h-6v-2h-2v-2h-2v-2H12v2h-2v2H8v2H2v-2H0v-5h1v-6h2V6h2z"
					/>
					<path
						fill="#80deea"
						d="M5 2h26v2h2v5h2v6h1v5h-2v2h-6v-2h-2v-2h-2v-2H12v2h-2v2H8v2H2v-2H0v-5h1V9h2V4h2z"
					/>
					<path fill="#fff" d="M6 0h7v2H6zm17 0h7v2h-7zM5 3h9v1H5z" />
					<path fill="#303030" d="M8 5h3v3h3v3h-3v3H8v-3H5V8h3zm14 5h4v4h-4zm5-5h4v4h-4z" />
					<path fill="#00838f" d="M15 12h2v2h-2zm4 0h2v2h-2z" />
				</svg>
				<span>UsedVideo<span className="wordmark-ending">.Games</span></span>
			</Link>
		</header>
	);
}
