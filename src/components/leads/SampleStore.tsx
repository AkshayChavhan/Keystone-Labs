'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Cake,
  CheckCircle,
  Clock,
  Cookie,
  Diamond,
  Drop,
  Dress,
  Flame,
  Flower,
  FrameCorners,
  Gift,
  Handbag,
  Heart,
  InstagramLogo,
  Key,
  MagnifyingGlass,
  Minus,
  Nut,
  Plus,
  ShoppingBag,
  TShirt,
  X,
} from '@phosphor-icons/react/ssr';
import type { Icon } from '@phosphor-icons/react';
import { STORE_KINDS, type SellerStore, type StoreIcon, type StoreKind, type StoreProduct } from '@/lib/instaStores';
import { SITE, whatsappLink } from '@/lib/site';
import { SafeImage } from '@/components/ui/SafeImage';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

const ICONS: Record<StoreIcon, Icon> = {
  saree: Dress,
  gem: Diamond,
  flower: Flower,
  clock: Clock,
  frame: FrameCorners,
  key: Key,
  gift: Gift,
  cake: Cake,
  flame: Flame,
  drop: Drop,
  shirt: TShirt,
  bag: Handbag,
  cookie: Cookie,
  nut: Nut,
  heart: Heart,
};

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
/** A light wash of the shop's colour, for picture backgrounds. */
const tint = (colour: string, amount: number) => `color-mix(in srgb, ${colour} ${amount}%, white)`;

function Picture({ product, colour, sizes }: { product: StoreProduct; colour: string; sizes: string }) {
  const Glyph = ICONS[product.icon];
  return product.image ? (
    <SafeImage src={product.image} alt="" fill sizes={sizes} className="object-cover" />
  ) : (
    <span className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: tint(colour, 12), color: colour }}>
      <Glyph weight="duotone" className="h-2/5 w-2/5" />
    </span>
  );
}

type Step = 'bag' | 'pay' | 'done';

// A working sample shop: browse, search, save, add to the bag and go through a pretend UPI checkout.
// Nothing is sent or saved anywhere.
export function SampleStore({ seller }: { seller: SellerStore }) {
  const kind: StoreKind = STORE_KINDS[seller.kind];
  const { colour, name, handle } = seller;
  const products = kind.categories.flatMap((c) => c.products);
  const deal = products.find((item) => item.was) ?? products[0];

  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [bag, setBag] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<string[]>([]);
  const [step, setStep] = useState<Step>('bag');
  const dialog = useRef<HTMLDialogElement>(null);
  const shop = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Each checkout step replaces the last, so focus moves to the new heading.
  useEffect(() => {
    heading.current?.focus();
  }, [step]);

  const lines = products.filter((item) => bag[item.name]);
  const count = lines.reduce((n, item) => n + bag[item.name], 0);
  const total = lines.reduce((n, item) => n + item.price * bag[item.name], 0);

  const change = (item: StoreProduct, by: number) =>
    setBag((current) => ({ ...current, [item.name]: Math.max(0, (current[item.name] ?? 0) + by) }));

  const open = () => {
    setStep('bag');
    dialog.current?.showModal();
  };

  const buy = (item: StoreProduct) => {
    if (!bag[item.name]) change(item, 1);
    open();
  };

  const show = (next: string) => {
    setCategory(next);
    setQuery('');
    shop.current?.scrollIntoView({ block: 'start' });
  };

  const needle = query.trim().toLowerCase();
  const sections = kind.categories
    .filter((c) => category === 'All' || c.name === category)
    .map((c) => ({ ...c, products: c.products.filter((item) => item.name.toLowerCase().includes(needle)) }))
    .filter((c) => c.products.length > 0);

  const message = `Hi ${SITE.name}, I saw the sample store for @${handle}. I'd like a store like this.`;

  return (
    <div className="min-h-screen bg-white text-[#1c1917] [color-scheme:light]">
      <p className="bg-[#fff4d6] px-4 py-2 text-center text-sm leading-snug">
        A sample store made by <Link href="/" className="font-semibold underline">
          {SITE.name}
        </Link> for @{handle}. Products,
        photos and prices are examples.
      </p>

      <header className="sticky top-0 z-30 text-white" style={{ backgroundColor: colour }}>
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <span className="min-w-0 flex-1 truncate font-display text-xl font-semibold sm:text-2xl">{name}</span>
          <nav aria-label="Shop" className="hidden gap-6 text-sm font-medium uppercase tracking-wider md:flex">
            {['All', ...kind.categories.map((c) => c.name)].map((c) => (
              <button key={c} type="button" onClick={() => show(c)} className="min-h-11 uppercase opacity-90 hover:opacity-100 hover:underline">
                {c}
              </button>
            ))}
          </nav>
          <button type="button" onClick={open} aria-label={`Open bag, ${count} items`} className="relative flex h-11 w-11 shrink-0 items-center justify-center">
            <ShoppingBag className="h-6 w-6" />
            {count > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold" style={{ color: colour }}>
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      <section
        className="px-4 py-16 text-center text-white sm:py-24"
        style={{ background: `radial-gradient(120% 100% at 80% 0%, ${tint(colour, 62)}, ${colour} 55%, color-mix(in srgb, ${colour} 55%, black))` }}
      >
        <h1 className="mx-auto max-w-2xl text-balance font-display text-4xl font-semibold italic leading-tight sm:text-6xl">{kind.heroTitle}</h1>
        <p className="mx-auto mt-4 max-w-md text-base opacity-90 sm:text-lg">{kind.heroText}</p>
        <button type="button" onClick={() => show('All')} className="mt-8 rounded-full bg-white px-7 py-3.5 font-semibold active:scale-[0.97]" style={{ color: colour }}>
          Shop {kind.noun}
        </button>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section aria-label="Biggest deal" className="mt-8 grid overflow-hidden rounded-2xl sm:grid-cols-2" style={{ backgroundColor: tint(colour, 8) }}>
          <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-72">
            <Picture product={deal} colour={colour} sizes="(min-width: 640px) 560px, 100vw" />
          </div>
          <div className="flex flex-col items-start justify-center gap-3 p-6 sm:p-10">
            <p className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white" style={{ backgroundColor: colour }}>
              Biggest deal
            </p>
            <h2 className="font-display text-3xl font-semibold">{deal.name}</h2>
            <p className="text-2xl font-semibold">
              {rupees(deal.price)} {deal.was && <s className="ml-2 text-lg font-normal text-[#78716c]">{rupees(deal.was)}</s>}
            </p>
            <button type="button" onClick={() => buy(deal)} className="mt-2 rounded-full px-6 py-3 font-semibold text-white active:scale-[0.97]" style={{ backgroundColor: colour }}>
              Shop this deal
            </button>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold">Shop by category</h2>
          <ul className="mt-6 flex gap-5 overflow-x-auto pb-2 sm:gap-10">
            {kind.categories.map((c) => (
              <li key={c.name} className="shrink-0">
                <button type="button" onClick={() => show(c.name)} className="flex w-28 flex-col items-center gap-3 sm:w-36">
                  <span className="relative block aspect-square w-full overflow-hidden rounded-full border-2" style={{ borderColor: colour }}>
                    <Picture product={c.products[0]} colour={colour} sizes="144px" />
                  </span>
                  <span className="text-sm font-medium">{c.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div ref={shop} className="scroll-mt-20 pt-12">
          <label className="mx-auto flex max-w-xl items-center gap-3 rounded-full bg-[#f5f5f4] px-5">
            <MagnifyingGlass className="h-5 w-5 shrink-0 text-[#78716c]" />
            <span className="sr-only">Search the shop</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${kind.noun}`} className="w-full bg-transparent py-3 text-base outline-none" />
          </label>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 sm:justify-center">
            {['All', ...kind.categories.map((c) => c.name)].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold ${category === c ? 'text-white' : 'bg-[#f5f5f4]'}`}
                style={category === c ? { backgroundColor: colour } : undefined}
              >
                {c}
              </button>
            ))}
          </div>

          {sections.length === 0 && <p className="py-16 text-center text-[#57534e]">Nothing matches that search.</p>}
          {sections.map((c) => (
            <section key={c.name} className="mt-12">
              <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">{c.name}</h2>
              <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
                {c.products.map((item) => {
                  const liked = saved.includes(item.name);
                  return (
                    <li key={item.name} className="flex flex-col">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                        <Picture product={item} colour={colour} sizes="(min-width: 1024px) 270px, 50vw" />
                        {item.was && (
                          <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-1 text-xs font-bold" style={{ color: colour }}>
                            {Math.round((1 - item.price / item.was) * 100)}% OFF
                          </span>
                        )}
                        <button
                          type="button"
                          aria-pressed={liked}
                          aria-label={`Save ${item.name}`}
                          onClick={() => setSaved((list) => (liked ? list.filter((n) => n !== item.name) : [...list, item.name]))}
                          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90"
                        >
                          <Heart weight={liked ? 'fill' : 'regular'} className="h-5 w-5" style={{ color: liked ? colour : undefined }} />
                        </button>
                      </div>
                      <h3 className="mt-3 text-sm leading-snug sm:text-base">{item.name}</h3>
                      <p className="mt-1 font-semibold">
                        {rupees(item.price)} {item.was && <s className="ml-1 text-sm font-normal text-[#78716c]">{rupees(item.was)}</s>}
                      </p>
                      <button type="button" onClick={() => change(item, 1)} className="mt-auto min-h-11 rounded-lg border-2 text-sm font-semibold active:scale-[0.97]" style={{ borderColor: colour, color: colour }}>
                        {bag[item.name] ? `In bag (${bag[item.name]}) · add one` : 'Add to bag'}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <section className="my-16 rounded-2xl border-2 border-dashed p-6 text-center sm:p-10" style={{ borderColor: tint(colour, 45) }}>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Want this store for {name}?</h2>
          <p className="mx-auto mt-3 max-w-md text-[#57534e]">Your own photos, prices and name, with UPI payment and delivery details on every order.</p>
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#146c43] px-7 py-3.5 font-semibold text-white">
            <WhatsAppIcon className="h-5 w-5" />
            Message {SITE.name}
          </a>
        </section>
      </div>

      <footer className="px-4 py-8 text-center text-sm text-white" style={{ backgroundColor: colour }}>
        <p className="font-display text-lg font-semibold">{name}</p>
        <a href={`https://www.instagram.com/${handle}/`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 underline">
          <InstagramLogo className="h-5 w-5" />@{handle}
        </a>
        <p className="opacity-80">Sample store by {SITE.name}</p>
      </footer>

      {count > 0 && (
        <button type="button" onClick={open} className="fixed inset-x-4 bottom-4 z-20 mx-auto max-w-sm rounded-full py-3.5 font-semibold text-white shadow-lg" style={{ backgroundColor: colour }}>
          View bag · {count} · {rupees(total)}
        </button>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="bag-title"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-5 text-[#1c1917] backdrop:bg-black/50"
      >
        <div className="flex items-center justify-between">
          <h2 id="bag-title" ref={heading} tabIndex={-1} className="font-display text-2xl font-semibold outline-none">
            {step === 'bag' ? 'Your bag' : step === 'pay' ? 'Checkout' : 'Order placed'}
          </h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="flex h-11 w-11 items-center justify-center">
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === 'bag' && lines.length === 0 && <p className="mt-10 text-center text-[#57534e]">Your bag is empty.</p>}
        {step === 'bag' && lines.length > 0 && (
          <>
            <ul className="mt-4 divide-y divide-[#e7e5e4]">
              {lines.map((item) => (
                <li key={item.name} className="flex items-center gap-3 py-3">
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Picture product={item} colour={colour} sizes="64px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm">{item.name}</span>
                    <span className="block font-semibold">{rupees(item.price * bag[item.name])}</span>
                  </span>
                  <button type="button" onClick={() => change(item, -1)} aria-label={`One less ${item.name}`} className="flex h-11 w-9 items-center justify-center">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{bag[item.name]}</span>
                  <button type="button" onClick={() => change(item, 1)} aria-label={`One more ${item.name}`} className="flex h-11 w-9 items-center justify-center">
                    <Plus className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>{rupees(total)}</span>
            </p>
            <button type="button" onClick={() => setStep('pay')} className="mt-5 w-full rounded-full py-3.5 font-semibold text-white" style={{ backgroundColor: colour }}>
              Checkout
            </button>
          </>
        )}

        {step === 'pay' && (
          <>
            <p className="mt-6 text-xs text-[#78716c]">Deliver to</p>
            <p>Sample customer, Baner, Pune 411045</p>
            <p className="mt-4 text-xs text-[#78716c]">Pay with</p>
            <p>UPI</p>
            <button type="button" onClick={() => setStep('done')} className="mt-8 w-full rounded-full py-3.5 font-semibold text-white" style={{ backgroundColor: colour }}>
              Pay {rupees(total)}
            </button>
            <button type="button" onClick={() => setStep('bag')} className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 text-sm text-[#57534e]">
              <ArrowLeft className="h-4 w-4" />
              Back to the bag
            </button>
          </>
        )}

        {step === 'done' && (
          <div className="mt-8 text-center">
            <CheckCircle weight="fill" className="mx-auto h-14 w-14 text-[#146c43]" />
            <p className="mt-4 text-lg font-semibold">{rupees(total)} paid</p>
            <p className="mt-2 text-[#57534e]">The order and address now reach the seller&apos;s phone. This is a sample: no money moved.</p>
            <button
              type="button"
              onClick={() => {
                setBag({});
                dialog.current?.close();
              }}
              className="mt-8 w-full rounded-full py-3.5 font-semibold text-white"
              style={{ backgroundColor: colour }}
            >
              Back to the shop
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
