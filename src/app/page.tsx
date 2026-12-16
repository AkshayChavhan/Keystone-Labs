import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { FastMenu } from '@/components/sections/FastMenu';
import { Work } from '@/components/sections/Work';
import { HomePrices } from '@/components/sections/HomePrices';
import { Process } from '@/components/sections/Process';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { FaqList } from '@/components/page/FaqList';
import { projects } from '@/lib/content';
import { homePage } from '@/lib/pages';

// Only the home page claims '/' as its canonical address; every other page sets its own.
export const metadata: Metadata = { alternates: { canonical: '/' } };

const HOME_PROJECTS = projects.slice(0, 3);

// Written for a restaurant owner or Instagram seller first: pick your business, see the price, try
// it, see real work, then ask. The other services, all projects and the articles have their own pages.
export default function Home() {
  return (
    <>
      <Hero />
      <HomePrices />
      <FastMenu />
      <Work items={HOME_PROJECTS} />
      <Process />
      <Services />
      <About />
      <FaqList faqs={homePage.faqs} title="Questions business owners ask" />
      <Contact />
    </>
  );
}
