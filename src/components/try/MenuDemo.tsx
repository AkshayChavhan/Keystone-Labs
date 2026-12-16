'use client';

import { useState } from 'react';
import { Minus, Plus } from '@phosphor-icons/react/ssr';
import { SafeImage } from '@/components/ui/SafeImage';
import { PhoneFrame } from './PhoneFrame';

interface Dish {
  id: string;
  name: string;
  image: string;
  price: number;
  soldOut: boolean;
}

// Sample menu. The photos are cropped from real Fast Menu screens.
const START: Dish[] = [
  { id: 'tomato', name: 'Tomato soup', image: '/images/try/dish-tomato-soup.webp', price: 220, soldOut: false },
  { id: 'coconut', name: 'Coconut soup', image: '/images/try/dish-tom-kha.webp', price: 260, soldOut: false },
];

const STEP = 10;
const MIN = 10;
const MAX = 990;
const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

// Two phones side by side: change a price or mark a dish sold out on the owner's, and the guest's
// menu follows. It shows what Fast Menu does without anyone having to read about it.
export function MenuDemo() {
  const [dishes, setDishes] = useState(START);
  // What just changed, read out to screen readers and shown under the phones.
  const [news, setNews] = useState('');

  const update = (id: string, change: Partial<Dish>, message: string) => {
    setDishes((all) => all.map((dish) => (dish.id === id ? { ...dish, ...change } : dish)));
    setNews(message);
  };

  const setPrice = (dish: Dish, price: number) => {
    const next = Math.min(MAX, Math.max(MIN, price));
    if (next !== dish.price) update(dish.id, { price: next }, `${dish.name} now shows ${rupees(next)} on every table.`);
  };

  return (
    <div>
      <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2 sm:gap-10">
        <PhoneFrame caption="Your phone">
          <p className="border-b border-[#eee7dd] px-4 py-3 text-sm font-semibold">Change your menu</p>
          <ul className="divide-y divide-[#eee7dd]">
            {dishes.map((dish) => (
              <li key={dish.id} className="px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="min-w-0 text-[0.95rem] font-medium leading-tight">{dish.name}</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setPrice(dish, dish.price - STEP)}
                      disabled={dish.price <= MIN}
                      aria-label={`Lower the price of ${dish.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6efe6] transition-[scale,background-color] duration-150 ease-out hover:bg-[#ecdfce] active:scale-95 disabled:opacity-40"
                    >
                      <Minus weight="bold" className="h-4 w-4" />
                    </button>
                    <span className="w-14 text-center font-semibold tabular-nums">{rupees(dish.price)}</span>
                    <button
                      type="button"
                      onClick={() => setPrice(dish, dish.price + STEP)}
                      disabled={dish.price >= MAX}
                      aria-label={`Raise the price of ${dish.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6efe6] transition-[scale,background-color] duration-150 ease-out hover:bg-[#ecdfce] active:scale-95 disabled:opacity-40"
                    >
                      <Plus weight="bold" className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={dish.soldOut}
                  aria-label={`${dish.name} sold out`}
                  onClick={() =>
                    update(
                      dish.id,
                      { soldOut: !dish.soldOut },
                      dish.soldOut ? `${dish.name} is back on the menu.` : `${dish.name} now shows as sold out on every table.`,
                    )
                  }
                  className="flex min-h-11 w-full items-center justify-between text-sm text-[#5c554e]"
                >
                  Sold out today
                  <span
                    className={`relative h-7 w-12 rounded-full transition-colors duration-200 ${dish.soldOut ? 'bg-brand' : 'bg-[#cfc5b8]'}`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform duration-200 ease-out ${dish.soldOut ? 'translate-x-5' : ''}`}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </PhoneFrame>

        <PhoneFrame caption="Your guest's phone">
          <p className="bg-brand px-4 py-3 text-sm font-semibold text-white">Today&apos;s menu · Table 4</p>
          <ul className="grid grid-cols-2 gap-3 p-3">
            {dishes.map((dish) => (
              <li key={dish.id} className="overflow-hidden rounded-xl border border-[#eee7dd]">
                <div className="relative aspect-[4/3] bg-[#f6efe6] sm:aspect-square">
                  <SafeImage
                    src={dish.image}
                    alt=""
                    fill
                    sizes="200px"
                    className={`object-cover transition-[filter,opacity] duration-200 ${dish.soldOut ? 'opacity-50 grayscale' : ''}`}
                  />
                </div>
                <div className="p-2.5">
                  <p className="text-sm font-medium leading-tight">{dish.name}</p>
                  {/* The key restarts the highlight each time this dish changes. */}
                  <p
                    key={`${dish.price}-${dish.soldOut}`}
                    className={`mt-1 inline-block rounded font-semibold tabular-nums ${news ? 'demo-flash' : ''} ${dish.soldOut ? 'text-[#b42318]' : 'text-brand'}`}
                  >
                    {dish.soldOut ? 'Sold out' : rupees(dish.price)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </PhoneFrame>
      </div>
      <p role="status" className="mt-5 min-h-6 text-center text-sm font-medium text-ink">
        {news || 'Tap + or − on your phone and watch the guest’s phone.'}
      </p>
      <p className="mt-1 text-center text-xs text-muted">A sample menu. Nothing here is saved.</p>
    </div>
  );
}
