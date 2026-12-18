import { publishedArticles } from '@/lib/articles';
import { insights, searchableProjects, services } from '@/lib/content';
import { PUNE_PATH, RESTAURANT_SITES_PATH, SELLERS_PATH, fastMenuPage, restaurantSitesPage, sellersPage, servicePages } from '@/lib/pages';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/seo';

// /llms.txt: a plain-language summary of the studio for AI assistants (see llmstxt.org).
// Built from the same data as the pages, so it never drifts out of date.
export const dynamic = 'force-static';

export function GET() {
  const servicesList = servicePages
    .map((page) => {
      const service = services.find((s) => s.slug === page.slug);
      return `- [${service?.title ?? page.eyebrow}](${absoluteUrl(`/services/${page.slug}`)}): ${page.metaDescription}`;
    })
    .join('\n');
  const work = searchableProjects
    .map((p) => `- [${p.name}](${absoluteUrl(`/work/${p.id}`)}): ${p.subtitle}. ${p.summary}`)
    .join('\n');
  const writing = [
    ...publishedArticles().map((a) => `- [${a.title}](${absoluteUrl(`/insights/${a.slug}`)}): ${a.description}`),
    ...insights.map((post) => `- [${post.title}](${post.url}): ${post.excerpt}`),
  ].join('\n');

  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is based in ${SITE.location} and works with businesses in India and worldwide. Founder: ${SITE.founder.name}. Projects are quoted individually after a short call, except the fixed-price stores for Instagram sellers.

## Services

${servicesList}

## Product

- [${SITE.fastMenu.name}](${absoluteUrl('/fast-menu')}): ${fastMenuPage.metaDescription} App and live demo: ${SITE.fastMenu.appUrl}

## For Instagram sellers

- [Online stores for Instagram sellers](${absoluteUrl(SELLERS_PATH)}): ${sellersPage.metaDescription}
- [Restaurant websites](${absoluteUrl(RESTAURANT_SITES_PATH)}): ${restaurantSitesPage.metaDescription}

## Local

- [Website & app development in Pune](${absoluteUrl(PUNE_PATH)}): websites, web apps, SaaS, AI chatbots and online stores for Pune businesses.

## Work

${work}

## Writing

${writing}

## Contact

- Email: ${SITE.email}
- WhatsApp / phone: ${SITE.phoneDisplay}
- Enquiry form: ${absoluteUrl('/#contact')}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
