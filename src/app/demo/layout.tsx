import type { Metadata } from 'next';

// The demo pages are a sales tool: opened by our team in a meeting, or sent to a customer as a
// link afterwards. They repeat what the public product pages say, so they are kept out of search
// results (and out of sitemap.ts). Remove `robots` here to let search engines list them.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
