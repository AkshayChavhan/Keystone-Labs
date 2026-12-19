import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { LEADS_PATH, categoryBySlug, getLeadSites } from '@/lib/leads';
import { pageMetadata } from '@/lib/seo';
import { LeadsShell } from '@/components/leads/LeadsParts';

const category = categoryBySlug('restaurants')!;
const path = `${LEADS_PATH}/${category.slug}`;

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: 'Restaurant sample websites',
  description: category.blurb,
  path,
  hideFromSearch: true,
});

export default async function RestaurantLeadsPage() {
  const counts = await Promise.all(category.cities.map(async (city) => (await getLeadSites(city)).length));
  return (
    <LeadsShell
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Sample websites', path: LEADS_PATH },
        { name: category.title, path },
      ]}
      title="Restaurant sample websites"
      intro="Pick a city to see the restaurant websites we have made there."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.cities.map((city, i) => (
          <li key={city.slug}>
            <Link
              href={`${path}/${city.slug}`}
              className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-line bg-card p-6 transition-[border-color,translate] duration-200 ease-out hover:border-ember/60 motion-safe:hover:-translate-y-0.5"
            >
              <span>
                <span className="block font-display text-3xl font-semibold text-ink">{city.label}</span>
                <span className="mt-1 block text-muted">
                  {counts[i] > 0 ? `${counts[i]} restaurants` : 'Restaurant samples'}
                </span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-muted transition-[color,translate] duration-200 ease-out group-hover:text-ink motion-safe:group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </LeadsShell>
  );
}
