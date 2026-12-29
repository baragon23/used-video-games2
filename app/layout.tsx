import Providers from '@/components/Providers';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import './globals.css';
import './directory.css';
import Script from 'next/script';
import { origin } from '@/lib/catalog';
export const metadata = { metadataBase: new URL(origin) };
const GoogleTagId = 'G-TGVRVK2LSH';

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>
				<Script
					src={`https://www.googletagmanager.com/gtag/js?id=${GoogleTagId}`}
					strategy="afterInteractive"
				/>
				<Script id="ga4-init" strategy="afterInteractive">
					{`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        window.gtag = window.gtag || gtag;
                        gtag('js', new Date());
                        gtag('config', '${GoogleTagId}', { send_page_view: false });
                    `}
				</Script>
				<AppRouterCacheProvider>
					<Providers>{children}</Providers>
				</AppRouterCacheProvider>
			</body>
		</html>
	);
}
