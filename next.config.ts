import type { NextConfig } from 'next';
import { DEMO_ALIASES } from './src/lib/demos/aliases';

const nextConfig: NextConfig = {
  // Short or mistyped demo addresses (e.g. /demo/fast-menu, /demo/saakie) open the right demo.
  redirects() {
    return Object.entries(DEMO_ALIASES).map(([from, to]) => ({
      source: `/demo/${from}`,
      destination: `/demo/${to}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
