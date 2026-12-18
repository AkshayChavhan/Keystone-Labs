import { WEBSITE_PRICE } from '@/lib/pages';
import { shareImage, shareImageSize } from '@/lib/shareImage';

export const alt = 'A website for your restaurant';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({
    eyebrow: 'Restaurant websites',
    title: 'Your menu, photos and a Call button, on every phone.',
    price: `Starts from ${WEBSITE_PRICE}`,
    photo: 'restaurant-websites.jpg',
  });
}
