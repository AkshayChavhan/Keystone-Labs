import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { WORK_PATH } from '@/lib/site';
import { CtaBand } from '@/components/page/CtaBand';
import { PageHero } from '@/components/page/PageHero';
import { Work } from '@/components/sections/Work';

export const metadata: Metadata = pageMetadata({
  title: 'Our work: websites, online stores and apps',
  description:
    'Websites, online stores, QR menus, WhatsApp tools and apps we have designed and built. Open any project to see its screens and what it does.',
  path: WORK_PATH,
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our work', path: WORK_PATH },
        ]}
        eyebrow="Our work"
        title="Things we have built"
        intro="Websites, online stores, apps and AI tools. Open any project to see its screens and what it does."
      />
      <Work heading={false} />
      <CtaBand />
    </>
  );
}
