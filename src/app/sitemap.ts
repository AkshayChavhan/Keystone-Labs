import type { MetadataRoute } from 'next';
import { publishedArticles } from '@/lib/articles';
import { searchableProjects } from '@/lib/content';
import { PUNE_PATH, RESTAURANT_SITES_PATH, SELLERS_PATH, servicePages } from '@/lib/pages';
import { absoluteUrl } from '@/lib/seo';
import { WORK_PATH } from '@/lib/site';

// Every public page. Draft articles stay out until they're published. Only articles carry a
// lastModified date: the build time would claim every page changed on each deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });

  return [
    page('/', 1, 'weekly'),
    page('/fast-menu', 0.9),
    page(SELLERS_PATH, 0.9),
    page(RESTAURANT_SITES_PATH, 0.8),
    ...servicePages.map((service) => page(`/services/${service.slug}`, 0.9)),
    page(PUNE_PATH, 0.8),
    page(WORK_PATH, 0.7),
    page('/insights', 0.7, 'weekly'),
    ...publishedArticles().map((article) => ({
      ...page(`/insights/${article.slug}`, 0.6),
      lastModified: new Date(`${article.date}T00:00:00Z`),
    })),
    ...searchableProjects.map((project) => page(`/work/${project.id}`, 0.6)),
  ];
}
