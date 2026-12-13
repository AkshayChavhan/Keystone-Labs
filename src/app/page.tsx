import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BusinessPicker } from '@/components/sections/BusinessPicker';
import { Services } from '@/components/sections/Services';
import { FastMenu } from '@/components/sections/FastMenu';
import { Work } from '@/components/sections/Work';
import { Solutions } from '@/components/sections/Solutions';
import { Process } from '@/components/sections/Process';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { FaqList } from '@/components/page/FaqList';
import { homePage } from '@/lib/pages';

// Only the home page claims '/' as its canonical address; every other page sets its own.
export const metadata: Metadata = { alternates: { canonical: '/' } };

// Written for business owners first: the picker sends each one to their own page, and the FAQ
// answers what owners ask on the first call. The engineering articles live on /insights.
export default function Home() {
  return (
    <>
      <Hero />
      <BusinessPicker />
      <Services />
      <FastMenu />
      <Work />
      <Solutions />
      <Process />
      <About />
      <FaqList faqs={homePage.faqs} title="Questions business owners ask" />
      <Contact />
    </>
  );
}
