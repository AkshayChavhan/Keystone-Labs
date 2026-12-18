import { fastMenuPage } from '@/lib/pages';
import { shareImage, shareImageSize } from '@/lib/shareImage';

const plan = fastMenuPage.plans.items[0];

export const alt = 'Fast Menu: a QR menu for your restaurant';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({
    eyebrow: 'QR menu for restaurants',
    title: 'Guests scan, see photos and order.',
    price: `Starts from ${plan.price} ${plan.period}`,
    photo: 'fast-menu.jpg',
  });
}
