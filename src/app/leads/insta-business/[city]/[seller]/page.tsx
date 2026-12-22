import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LEADS_PATH } from '@/lib/leads';
import { SELLERS, sellerIn } from '@/lib/instaStores';
import { pageMetadata } from '@/lib/seo';
import { SampleStore } from '@/components/leads/SampleStore';

export function generateStaticParams() {
  return SELLERS.map((seller) => ({ city: seller.city, seller: seller.slug }));
}

type Props = { params: Promise<{ city: string; seller: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, seller: slug } = await params;
  const seller = sellerIn(city, slug);
  if (!seller) return {};
  return pageMetadata({
    title: `${seller.name}: sample online store`,
    description: `A sample online store made for @${seller.handle}.`,
    path: `${LEADS_PATH}/insta-business/${seller.city}/${seller.slug}`,
    hideFromSearch: true,
  });
}

export default async function SellerStorePage({ params }: Props) {
  const { city, seller: slug } = await params;
  const seller = sellerIn(city, slug);
  if (!seller) notFound();
  return <SampleStore seller={seller} />;
}
