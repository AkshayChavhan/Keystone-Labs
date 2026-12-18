import { sellersPage } from '@/lib/pages';
import { shareImage, shareImageSize } from '@/lib/shareImage';

export const alt = 'Your own online store for Instagram sellers';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({
    eyebrow: 'For Instagram sellers',
    title: 'Your own online store, with UPI and delivery.',
    price: `Starts from ${sellersPage.packages[0].price}`,
    photo: 'instagram-sellers.jpg',
  });
}
