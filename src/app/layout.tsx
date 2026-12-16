import type { Metadata, Viewport } from 'next';
import { Fraunces } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { SITE } from '@/lib/site';
import { THEME_COLOR } from '@/lib/theme';
import { FAST_MENU_PATH, SELLERS_PATH, fastMenuPage, sellersPage } from '@/lib/pages';
import { organizationJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { ContactBar } from '@/components/ui/ContactBar';

// Switzer (body) is self-hosted from Fontshare under the ITF Free Font License; see fonts/Switzer-LICENSE.txt.
const switzer = localFont({
  src: [
    { path: './fonts/Switzer-Variable.woff2', weight: '100 900', style: 'normal' },
    { path: './fonts/Switzer-VariableItalic.woff2', weight: '100 900', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-switzer',
});
// Fraunces (headings): a warm serif with real weights, so font-semibold headings aren't faux-bolded.
const fraunces = Fraunces({ subsets: ['latin'], display: 'swap', variable: '--font-fraunces', axes: ['opsz'] });

const title = `${SITE.name}: Online stores and QR menus for small businesses`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s | ${SITE.name}` },
  description: SITE.metaDescription,
  keywords: [
    'web development studio',
    'website design India',
    'SaaS development',
    'custom web app development',
    'AI integration services',
    'e-commerce website development',
    'QR digital menu',
    'restaurant digital menu',
    'Next.js agency',
    'web development Pune',
  ],
  applicationName: SITE.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE.url,
    siteName: SITE.name,
    title,
    description: SITE.tagline,
  },
  twitter: { card: 'summary_large_image', title, description: SITE.tagline },
  robots: { index: true, follow: true },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into Netlify env vars.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  // The browser's own bar on phones. THEME_COLOR.light takes over when a visitor picks light.
  themeColor: THEME_COLOR.dark,
  width: 'device-width',
  initialScale: 1,
};



// Netlify's CDN adds an HTML comment (and a line break) to <head> on the live site. React 19 treats
// the extra nodes as a mismatch, gives up hydrating and re-renders the whole page on the client
// (console error #418). This removes them before React starts. It only touches comments that mention
// Netlify and empty text nodes, which this layout never renders in <head>.
const headCleanupScript = `(function(){try{var h=document.head,n=h.firstChild,x;while(n){x=n.nextSibling;if((n.nodeType===8&&/netlify/i.test(n.nodeValue))||(n.nodeType===3&&!/\\S/.test(n.nodeValue))){h.removeChild(n)}n=x}}catch(e){}})();`;

// The site is dark for everyone until they pick light with the button in the navbar. This runs before
// the first paint, so a visitor who picked light earlier never sees a flash of dark.
const themeScript = `(function(){try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark');addEventListener('DOMContentLoaded',function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.content='${THEME_COLOR.light}'})}}catch(e){}})();`;

// What the WhatsApp button says first on the two product pages.
const WHATSAPP_MESSAGES = {
  [FAST_MENU_PATH]: fastMenuPage.whatsappMessage,
  [SELLERS_PATH]: sellersPage.whatsappMessage,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${switzer.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headCleanupScript + themeScript }} />
        <JsonLd data={organizationJsonLd()} />
      </head>
      <body className="bg-canvas font-sans text-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Skip to content
        </a>
        {/* SiteChrome hides the navbar, footer and contact bar on the /demo pages. */}
        <SiteChrome>
          <Navbar />
        </SiteChrome>
        <main id="main">{children}</main>
        <SiteChrome>
          <Footer />
          <ContactBar messages={WHATSAPP_MESSAGES} />
        </SiteChrome>
      </body>
    </html>
  );
}
