import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LEADS_PATH } from '@/lib/leads';
import { RESTAURANT_SAMPLES, sampleIn } from '@/lib/restaurantSamples';
import { pageMetadata } from '@/lib/seo';
import { SampleRestaurant } from '@/components/leads/SampleRestaurant';

export const dynamicParams = false;

export function generateStaticParams() {
  return RESTAURANT_SAMPLES.map((sample) => ({ city: sample.city, restaurant: sample.slug }));
}

type Props = { params: Promise<{ city: string; restaurant: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, restaurant } = await params;
  const sample = sampleIn(city, restaurant);
  if (!sample) return {};
  return pageMetadata({
    title: `${sample.name}: sample website`,
    description: `A sample website made for ${sample.name}, ${sample.area}.`,
    path: `${LEADS_PATH}/restaurants/${sample.city}/${sample.slug}`,
    hideFromSearch: true,
  });
}

export default async function SampleRestaurantPage({ params }: Props) {
  const { city, restaurant } = await params;
  const sample = sampleIn(city, restaurant);
  if (!sample) notFound();
  return <SampleRestaurant sample={sample} />;
}
