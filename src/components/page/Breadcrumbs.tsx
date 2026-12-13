import Link from 'next/link';
import { CaretRight } from '@phosphor-icons/react/ssr';
import { breadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export type Crumb = { name: string; path: string };

// Visible trail plus matching BreadcrumbList data, so Google can show the path in results.
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {crumbs.map((crumb, i) => {
            const last = i === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-body">{crumb.name}</span>
                ) : (
                  <>
                    <Link href={crumb.path} className="transition-colors hover:text-ink">{crumb.name}</Link>
                    <CaretRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
