import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle, visibleArticles } from '@/lib/articles';
import { SITE } from '@/lib/site';
import { ORG_ID, absoluteUrl, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/page/Breadcrumbs';
import { CtaBand } from '@/components/page/CtaBand';
import { Markdown } from '@/components/article/Markdown';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Drafts are only generated in local development; production builds only know published articles.
export function generateStaticParams() {
  return visibleArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const meta = pageMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${article.slug}`,
    type: 'article',
  });
  return article.status === 'draft' ? { ...meta, robots: { index: false, follow: false } } : meta;
}

const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const path = `/insights/${article.slug}`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          image: absoluteUrl('/opengraph-image'),
          author: { '@type': 'Person', name: SITE.founder.name, url: SITE.founder.linkedin },
          publisher: { '@id': ORG_ID },
          inLanguage: 'en-IN',
        }}
      />
      <article className="pt-28 pb-16 sm:pt-36">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {article.status === 'draft' && (
            <p role="note" className="mb-8 rounded-xl border border-dashed border-ember px-4 py-3 text-sm text-ember-strong">
              Draft: only visible in local development. Review it, then set its status to &apos;published&apos; in
              src/lib/articles.ts.
            </p>
          )}
          <Breadcrumbs
            crumbs={[
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
              { name: article.title, path },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-strong">{article.category}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-sm text-muted">
            By {SITE.founder.name}, {SITE.founder.role} · <time dateTime={article.date}>{dateFormat.format(new Date(`${article.date}T00:00:00Z`))}</time> · {article.readTime}
          </p>
          <div className="mt-10">
            <Markdown source={article.body} />
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
