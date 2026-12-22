import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { LEADS_PATH, categoryBySlug } from '@/lib/leads';
import { STORE_CITIES, STORE_KINDS, sellersIn, storeCity } from '@/lib/instaStores';
import { pageMetadata } from '@/lib/seo';
import { LeadsShell } from '@/components/leads/LeadsParts';

const category = categoryBySlug('insta-business')!;
const categoryPath = `${LEADS_PATH}/${category.slug}`;

export function generateStaticParams() {
  return STORE_CITIES.map((city) => ({ city: city.slug }));
}

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = storeCity((await params).city);
  if (!city) return {};
  return pageMetadata({
    title: `Instagram business sample websites in ${city.label}`,
    description: `Sample online stores for Instagram sellers in ${city.label}.`,
    path: `${categoryPath}/${city.slug}`,
    hideFromSearch: true,
  });
}

export default async function InstaCityPage({ params }: Props) {
  const city = storeCity((await params).city);
  if (!city) notFound();
  const path = `${categoryPath}/${city.slug}`;
  const sellers = sellersIn(city.slug);
  return (
    <LeadsShell
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Sample websites', path: LEADS_PATH },
        { name: category.title, path: categoryPath },
        { name: city.label, path },
      ]}
      title={`Online store samples in ${city.label}`}
      intro={`${sellers.length} Instagram sellers. Open one to see the store the way a customer would.`}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sellers.map((seller) => (
          <li key={seller.slug} className="min-w-0">
            <Link
              href={`${path}/${seller.slug}`}
              className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-card p-5 transition-[border-color,translate] duration-200 ease-out hover:border-ember/60 motion-safe:hover:-translate-y-0.5"
            >
              <span aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full" style={{ backgroundColor: seller.colour }} />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{seller.name}</span>
                <span className="mt-0.5 block truncate text-sm text-muted">
                  @{seller.handle} · {STORE_KINDS[seller.kind].noun}
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-muted group-hover:text-ink" />
            </Link>
          </li>
        ))}
      </ul>
    </LeadsShell>
  );
}
