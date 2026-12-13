import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from '@phosphor-icons/react/ssr';
import { visibleArticles } from '@/lib/articles';
import { insights } from '@/lib/content';
import { SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';

export const metadata: Metadata = pageMetadata({
  title: 'Insights: websites, SaaS, AI and restaurant tech',
  description: `Practical articles from ${SITE.name} on building websites, SaaS products, AI features and QR menus, written for business owners and teams.`,
  path: '/insights',
});

const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const formatDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00Z`));

export default function InsightsPage() {
  const articles = visibleArticles();
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ]}
        eyebrow="Insights"
        title="Notes from the studio"
        intro="Practical guides on websites, SaaS, AI and restaurant tech, written for business owners as much as for engineers."
      />
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ul className="grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-card p-8 transition-colors hover:border-ember/40"
                >
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
                    <span className="rounded-full bg-ember-soft px-3 py-1 text-ember-strong">{article.category}</span>
                    {article.status === 'draft' && <span className="rounded-full bg-ink px-3 py-1 text-canvas">Draft</span>}
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-ink">{article.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{article.description}</p>
                  <p className="mt-auto pt-6 text-xs text-muted">
                    <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readTime}
                  </p>
                </Link>
              </li>
            ))}
            {insights.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-3xl border border-line bg-card p-8 transition-colors hover:border-ember/40"
                >
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
                    <span className="rounded-full bg-ember-soft px-3 py-1 text-ember-strong">{post.category}</span>
                    <span className="text-muted">{post.source}</span>
                  </div>
                  <h2 className="mt-5 flex items-start justify-between gap-3 font-display text-2xl font-semibold leading-snug tracking-tight text-ink">
                    {post.title}
                    <ArrowUpRight className="mt-1.5 h-5 w-5 shrink-0 text-muted" />
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
                  <p className="mt-auto pt-6 text-xs text-muted">
                    <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime} · {SITE.founder.name}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
