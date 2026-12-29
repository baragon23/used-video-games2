import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	outputFileTracingIncludes: { '/*': ['./public/games/*.json'] },
};

export default nextConfig;
