import type { Metadata } from 'next';
import { LEADS_PATH, categoryBySlug } from '@/lib/leads';
import { pageMetadata } from '@/lib/seo';
import { LeadsComingSoon, LeadsShell } from '@/components/leads/LeadsParts';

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
      <LeadsComingSoon title={category.title} />
    </LeadsShell>
  );
}
