import type { NextConfig } from 'next';
import { DEMO_ALIASES } from './src/lib/demos/aliases';
import { SITE } from './src/lib/site';

// Netlify always serves the site at <site-name>.netlify.app as well as the real domain, which gives
// search engines two copies. This sends the netlify.app address to the real one. Deploy previews and
// branch deploys have "--" in their host (deploy-preview-12--name.netlify.app) and are left alone.
const NETLIFY_PRODUCTION_HOST = '(?!.*--)[a-z0-9-]+\\.netlify\\.app';

const nextConfig: NextConfig = {
  // Trailing slashes are handled in src/proxy.ts: /leads samples keep theirs, every other address drops it.
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Nothing to redirect to while the site address is itself a netlify.app one (it would loop).
    const toRealDomain = new URL(SITE.url).hostname.endsWith('.netlify.app')
      ? []
      : [
          {
            source: '/:path*',
            has: [{ type: 'host' as const, value: NETLIFY_PRODUCTION_HOST }],
            destination: `${SITE.url}/:path*`,
            permanent: true,
          },
        ];

    // Short or mistyped demo addresses (e.g. /demo/fast-menu, /demo/saakie) open the right demo.
    const demoAliases = Object.entries(DEMO_ALIASES).map(([from, to]) => ({
      source: `/demo/${from}`,
      destination: `/demo/${to}`,
      permanent: false,
    }));

    return [...toRealDomain, ...demoAliases];
  },
};

export default nextConfig;
