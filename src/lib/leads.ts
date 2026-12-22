// Sample websites made for leads, grouped by kind of business and city. Each sample lives on the
// samples site and opens on our domain at /leads/<slug>/ (see src/proxy.ts). Adding a city or a kind
// of business is one entry below; a kind with no cities shows "coming soon".

import { STORE_CITIES } from './instaStores';
import { samplesIn } from './restaurantSamples';

export const LEADS_PATH = '/leads';
/** The lead tracker: plain HTML pages from public/lead-tracker, shown at these addresses. */
export const TRACKER_PATH = `${LEADS_PATH}/lead-tracker`;
export const TRACKER_PAGES: Record<string, string> = {
  [TRACKER_PATH]: '/lead-tracker/restaurants.html',
  [`${TRACKER_PATH}/insta`]: '/lead-tracker/insta.html',
};

export const SAMPLES_ORIGIN = 'https://pune-restaurant-samples.netlify.app';

export interface LeadCity {
  slug: string;
  label: string;
  /** Path of the city's list page on the samples site. Without one, the samples are our own pages. */
  source?: string;
}

export interface LeadCategory {
  slug: string;
  title: string;
  blurb: string;
  cities: LeadCity[];
  /** Set when the samples are our own pages and not grouped by city. */
  badge?: string;
}

export const leadCategories: LeadCategory[] = [
  {
    slug: 'restaurants',
    title: 'Restaurants',
    blurb: 'Websites for restaurants, cafés, dhabas and thali places, with the menu, photos and a Call button.',
    cities: [
      { slug: 'pune', label: 'Pune', source: '/' },
      { slug: 'nagpur', label: 'Nagpur', source: '/nagpur/' },
      { slug: 'amravati', label: 'Amravati' },
      { slug: 'mumbai', label: 'Mumbai' },
      { slug: 'lonavala', label: 'Lonavala' },
      { slug: 'yavatmal', label: 'Yavatmal' },
    ],
  },
  {
    slug: 'insta-business',
    title: 'Instagram businesses',
    blurb: 'Online stores for sellers who take orders on Instagram, with UPI and delivery.',
    cities: [],
    badge: STORE_CITIES.map((city) => city.label).join(' · '),
  },
  {
    slug: 'lawyers',
    title: 'Lawyers',
    blurb: 'Websites for lawyers and law firms, with practice areas and a way to book a call.',
    cities: [],
  },
];

/** Top-level paths under /leads that are our own pages, not samples. */
export const LEAD_CATEGORY_SLUGS = leadCategories.map((c) => c.slug);

export function categoryBySlug(slug: string) {
  return leadCategories.find((c) => c.slug === slug);
}

export interface LeadSite {
  name: string;
  detail: string;
  image: string;
  /** Our-domain links, one per design. */
  designs: string[];
}

const decode = (s: string) =>
  s
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

/** Reads a city's list from the samples site; new samples appear within the hour. */
export async function getLeadSites(city: LeadCity): Promise<LeadSite[]> {
  // Our own samples have no screenshot, so the image is empty.
  if (!city.source) {
    return samplesIn(city.slug).map((sample) => ({
      name: sample.name,
      detail: sample.area,
      image: '',
      designs: [`${LEADS_PATH}/restaurants/${city.slug}/${sample.slug}`],
    }));
  }
  try {
    const res = await fetch(`${SAMPLES_ORIGIN}${city.source}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const html = await res.text();
    const base = `${LEADS_PATH}${city.source}`;
    const toOurs = (href: string) => (/^https?:/.test(href) ? href : `${base}${href}`);
    const cards = html.split('<div class="rc">').slice(1);
    return cards.flatMap((card) => {
      const image = card.match(/<img src="([^"]+)"/)?.[1];
      const name = card.match(/<b>([^<]+)<\/b>/)?.[1];
      const detail = card.match(/<span>([^<]+)<\/span>/)?.[1] ?? '';
      const nav = card.match(/<nav[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
      const designs = [...nav.matchAll(/href="([^"]+)"/g)].map((m) => toOurs(m[1]));
      if (!name || !image || designs.length === 0) return [];
      return [{ name: decode(name), detail: decode(detail).replace(/\s*·\s*\d+ designs?$/, ''), image: toOurs(image), designs }];
    });
  } catch {
    return [];
  }
}
