import type { NextConfig } from 'next';

export const API_URL = process.env.API_URL ?? 'http://localhost:3001';

const config: NextConfig = {
  transpilePackages: ['@repo/contracts'],
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${API_URL}/api/:path*` }];
  },
};
export default config;