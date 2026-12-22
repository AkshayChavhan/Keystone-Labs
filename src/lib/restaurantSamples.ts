// Sample restaurant websites for places with no website of their own, shown at
// /leads/restaurants/<city>/<slug>. The menu, prices and timings come from the kind of food and are
// examples only; we use no photos, ratings or phone numbers of the restaurant.
import { SAMPLE_LIST } from './restaurantSampleList';

export interface Dish {
  name: string;
  price: number;
  veg: boolean;
}

export interface MenuStyle {
  label: string;
  heroTitle: string;
  colour: string;
  sections: { name: string; dishes: Dish[] }[];
}

const v = (name: string, price: number): Dish => ({ name, price, veg: true });
const n = (name: string, price: number): Dish => ({ name, price, veg: false });

export const MENUS = {
  family: {
    label: 'Family restaurant',
    heroTitle: 'A table for the whole family',
    colour: '#7c2d12',
    sections: [
      { name: 'Starters', dishes: [v('Paneer tikka', 260), v('Veg crispy', 210), n('Chicken 65', 280)] },
      { name: 'Main course', dishes: [v('Paneer butter masala', 290), v('Dal tadka', 190), n('Chicken handi', 420), n('Mutton rassa', 480)] },
      { name: 'Rice and breads', dishes: [v('Veg biryani', 240), n('Chicken biryani', 300), v('Butter naan', 60)] },
    ],
  },
  veg: {
    label: 'Pure veg and thali',
    heroTitle: 'Home taste, every day',
    colour: '#166534',
    sections: [
      { name: 'Thali', dishes: [v('Regular thali', 180), v('Special thali', 260), v('Puran poli thali', 290)] },
      { name: 'Favourites', dishes: [v('Misal pav', 110), v('Paneer lababdar', 280), v('Masale bhat', 160)] },
      { name: 'Sweets and drinks', dishes: [v('Shrikhand', 90), v('Modak, 2 pieces', 80), v('Solkadhi', 50)] },
    ],
  },
  dhaba: {
    label: 'Dhaba',
    heroTitle: 'Hot food off the highway',
    colour: '#991b1b',
    sections: [
      { name: 'From the tandoor', dishes: [n('Tandoori chicken, half', 320), v('Paneer tikka', 260), v('Tandoori roti', 30)] },
      { name: 'Handi', dishes: [n('Chicken handi', 420), n('Mutton handi', 560), v('Veg handi', 260)] },
      { name: 'Thali', dishes: [v('Veg thali', 200), n('Chicken thali', 280), v('Jeera rice', 160)] },
    ],
  },
  punjabi: {
    label: 'North Indian',
    heroTitle: 'Rich gravies, fresh from the tandoor',
    colour: '#9a3412',
    sections: [
      { name: 'Starters', dishes: [v('Hara bhara kebab', 230), v('Paneer malai tikka', 290), n('Chicken tikka', 320)] },
      { name: 'Main course', dishes: [v('Dal makhani', 250), v('Paneer makhani', 300), n('Butter chicken', 420)] },
      { name: 'Breads and lassi', dishes: [v('Amritsari kulcha', 120), v('Garlic naan', 80), v('Sweet lassi', 90)] },
    ],
  },
  cafe: {
    label: 'Cafe',
    heroTitle: 'Coffee, bites and good company',
    colour: '#5b3a1a',
    sections: [
      { name: 'Coffee and drinks', dishes: [v('Cappuccino', 160), v('Cold coffee', 180), v('Masala chai', 60)] },
      { name: 'Bites', dishes: [v('Veg club sandwich', 220), v('Peri peri fries', 160), n('Chicken burger', 250)] },
      { name: 'Desserts', dishes: [v('Brownie with ice cream', 210), v('Cheesecake slice', 240), v('Waffle', 190)] },
    ],
  },
  southindian: {
    label: 'South Indian',
    heroTitle: 'Crisp dosas, soft idlis',
    colour: '#14532d',
    sections: [
      { name: 'Tiffin', dishes: [v('Idli, 2 pieces', 70), v('Medu vada', 80), v('Upma', 70)] },
      { name: 'Dosa', dishes: [v('Masala dosa', 130), v('Mysore dosa', 160), v('Cheese dosa', 180)] },
      { name: 'Meals and drinks', dishes: [v('South Indian meals', 220), v('Curd rice', 120), v('Filter coffee', 60)] },
    ],
  },
  seafood: {
    label: 'Seafood',
    heroTitle: 'The coast on your plate',
    colour: '#0c4a6e',
    sections: [
      { name: 'Fry', dishes: [n('Surmai fry', 520), n('Bombil fry', 320), n('Prawns koliwada', 420)] },
      { name: 'Thali', dishes: [n('Surmai thali', 560), n('Pomfret thali', 640), v('Veg Malvani thali', 260)] },
      { name: 'Sides', dishes: [v('Solkadhi', 60), v('Neer dosa', 90), v('Ghavne', 80)] },
    ],
  },
  bar: {
    label: 'Restaurant and bar',
    heroTitle: 'Good food, long evenings',
    colour: '#312e81',
    sections: [
      { name: 'Small plates', dishes: [v('Loaded nachos', 320), v('Cheese chilli toast', 260), n('Chicken wings', 390)] },
      { name: 'Mains', dishes: [v('Penne arrabbiata', 360), v('Paneer steak', 390), n('Grilled chicken', 460)] },
      { name: 'Mocktails', dishes: [v('Virgin mojito', 220), v('Blue lagoon', 230), v('Fresh lime soda', 120)] },
    ],
  },
} satisfies Record<string, MenuStyle>;

export type MenuKind = keyof typeof MENUS;

export interface RestaurantSample {
  slug: string;
  city: string;
  name: string;
  area: string;
  kind: MenuKind;
}

export const RESTAURANT_SAMPLES: RestaurantSample[] = SAMPLE_LIST.map(([slug, city, name, area, kind]) => ({ slug, city, name, area, kind }));

export const samplesIn = (city: string) => RESTAURANT_SAMPLES.filter((sample) => sample.city === city);

export const sampleIn = (city: string, slug: string) => samplesIn(city).find((sample) => sample.slug === slug);
