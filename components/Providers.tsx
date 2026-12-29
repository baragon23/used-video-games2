'use client';

import { ReactNode, useMemo, useState, useEffect } from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { getTheme } from '../styles/theme';

import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';
import BackToTop from '@/components/BackToTop';

export default function Providers({ children }: { children: ReactNode }) {
	const [mode, setMode] = useState<'light' | 'dark'>('dark');

	useEffect(() => {
		const savedMode = localStorage.getItem('theme');
		if (savedMode === 'light' || savedMode === 'dark') {
			setMode(savedMode);
		}
	}, []);

	const theme = useMemo(() => getTheme(mode), [mode]);

	return (
		<ThemeProvider theme={theme}>
			<Box display="flex" flexDirection="column" minHeight="100vh">
				<CssBaseline />

				<SiteHeader />
				<main>{children}</main>
				<Footer />
				<BackToTop />
			</Box>
		</ThemeProvider>
	);
}
