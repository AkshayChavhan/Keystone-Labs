import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { LEADS_PATH, categoryBySlug } from '@/lib/leads';
import { STORE_CITIES, sellersIn } from '@/lib/instaStores';
import { pageMetadata } from '@/lib/seo';
import { LeadsShell } from '@/components/leads/LeadsParts';

const category = categoryBySlug('insta-business')!;
const path = `${LEADS_PATH}/${category.slug}`;

export const metadata: Metadata = pageMetadata({
  title: 'Instagram business sample websites',
  description: category.blurb,
  path,
  hideFromSearch: true,
});

export default function Page() {
  return (
    <LeadsShell
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Sample websites', path: LEADS_PATH },
        { name: category.title, path },
      ]}
      title="Instagram business sample websites"
      intro={category.blurb}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STORE_CITIES.map((city) => (
          <li key={city.slug}>
            <Link
              href={`${path}/${city.slug}`}
              className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-line bg-card p-6 transition-[border-color,translate] duration-200 ease-out hover:border-ember/60 motion-safe:hover:-translate-y-0.5"
            >
              <span>
                <span className="block font-display text-3xl font-semibold text-ink">{city.label}</span>
                <span className="mt-1 block text-muted">{sellersIn(city.slug).length} sellers</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-muted transition-[color,translate] duration-200 ease-out group-hover:text-ink motion-safe:group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </LeadsShell>
  );
}
