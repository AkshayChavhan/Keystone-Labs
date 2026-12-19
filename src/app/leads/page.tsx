import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { LEADS_PATH, leadCategories } from '@/lib/leads';
import { pageMetadata } from '@/lib/seo';
import { LeadsShell } from '@/components/leads/LeadsParts';

export const metadata: Metadata = pageMetadata({
  title: 'Sample websites',
  description: 'Sample websites we have made for businesses, by kind of business and city.',
  path: LEADS_PATH,
  hideFromSearch: true,
});

export default function LeadsPage() {
  return (
    <LeadsShell
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Sample websites', path: LEADS_PATH },
      ]}
      title="Sample websites"
      intro="Websites we have already made for businesses like yours. Pick your kind of business."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {leadCategories.map((category) => {
          const ready = category.cities.length > 0;
          return (
            <li key={category.slug}>
              <Link
                href={`${LEADS_PATH}/${category.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-[border-color,translate] duration-200 ease-out hover:border-ember/60 motion-safe:hover:-translate-y-0.5"
              >
                <span
                  className={`self-start rounded-full px-2.5 py-1 text-xs font-semibold ${ready ? 'bg-ember/15 text-ember-strong' : 'bg-surface text-muted'}`}
                >
                  {ready ? category.cities.map((c) => c.label).join(' · ') : 'Coming soon'}
                </span>
                <span className="mt-5 font-display text-2xl font-semibold text-ink">{category.title}</span>
                <span className="mt-2 flex-1 leading-relaxed text-muted">{category.blurb}</span>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-ink">
                  {ready ? 'See samples' : 'Ask for a sample'}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </LeadsShell>
  );
}
