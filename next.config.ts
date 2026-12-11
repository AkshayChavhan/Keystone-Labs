import type { NextConfig } from 'next';
import { SITE } from './src/lib/site';

// Netlify always serves the site at <site-name>.netlify.app as well as the real domain, which gives
// search engines two copies. This sends the netlify.app address to the real one. Deploy previews and
// branch deploys have "--" in their host (deploy-preview-12--name.netlify.app) and are left alone.
const NETLIFY_PRODUCTION_HOST = '(?!.*--)[a-z0-9-]+\\.netlify\\.app';

const nextConfig: NextConfig = {
  async redirects() {
    // Nothing to redirect to while the site address is itself a netlify.app one (it would loop).
    if (new URL(SITE.url).hostname.endsWith('.netlify.app')) return [];
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: NETLIFY_PRODUCTION_HOST }],
        destination: `${SITE.url}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
