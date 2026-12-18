import type { Metadata } from 'next';
import { services } from './content';
import { SITE } from './site';

// Shared search-engine helpers: page metadata and schema.org structured data (JSON-LD).
// Everything reads the brand from SITE, so a rename is still a one-file change.

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const absoluteUrl = (path: string) => `${SITE.url}${path === '/' ? '' : path}`;

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Used as the page's <title> as-is, without the " | Brand" suffix. */
  absoluteTitle?: boolean;
  type?: 'website' | 'article';
  /** The page's own share picture (e.g. '/fast-menu/opengraph-image'); the site-wide one otherwise. */
  image?: string;
  /** Ask search engines not to list the page (it stays open to visitors). */
  hideFromSearch?: boolean;
}

// Every page gets a canonical URL and share-card tags, so Google and link previews agree on the
// page's address and title. The default share image is app/opengraph-image.tsx.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = 'website',
  hideFromSearch,
  image: imageUrl = '/opengraph-image',
}: PageMetaInput): Metadata {
  const image = { url: imageUrl, width: 1200, height: 630, alt: title };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName: SITE.name, title, description, locale: 'en_IN', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    // Visitors can still open the page; Google and other search engines are asked not to list it.
    ...(hideFromSearch && { robots: { index: false, follow: true } }),
  };
}

type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

const AREA_SERVED = [
  { '@type': 'City', name: 'Pune' },
  { '@type': 'Country', name: 'India' },
  { '@type': 'Place', name: 'Worldwide' },
];

// The studio itself. Rendered once in the root layout; other schemas point at it by @id.
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ORG_ID,
        name: SITE.name,
        url: SITE.url,
        logo: absoluteUrl('/icon.png'),
        image: absoluteUrl('/opengraph-image'),
        description: SITE.description,
        slogan: SITE.headline,
        email: SITE.email,
        telephone: SITE.phoneDisplay,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Pune',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        areaServed: AREA_SERVED,
        founder: { '@type': 'Person', name: SITE.founder.name },
        knowsAbout: [
          'Website development',
          'SaaS development',
          'Web application development',
          'AI chatbots',
          'AI integration',
          'E-commerce development',
          'QR digital menus',
          'Next.js',
          'React',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: services.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              url: absoluteUrl(`/services/${service.slug}`),
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
    ],
  };
}

export function serviceJsonLd({ name, description, path, areaServed = AREA_SERVED }: {
  name: string;
  description: string;
  path: string;
  areaServed?: object[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    provider: { '@id': ORG_ID },
    areaServed,
  };
}
