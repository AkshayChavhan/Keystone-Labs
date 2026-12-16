'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle, MapPin, Package } from '@phosphor-icons/react/ssr';
import { SITE, whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SafeImage } from '@/components/ui/SafeImage';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { PhoneFrame } from './PhoneFrame';

interface Product {
  name: string;
  price: string;
  image: string;
}

// Sample products. The photos are cropped from real screens of the Saakie store.
const PRODUCTS: Product[] = [
  { name: 'Red cotton saree', price: '₹2,450', image: '/images/try/saree-red.webp' },
  { name: 'Gold tissue saree', price: '₹4,200', image: '/images/try/saree-gold.webp' },
  { name: 'Yellow cotton saree', price: '₹2,450', image: '/images/try/saree-yellow.webp' },
  { name: 'Floral work saree', price: '₹3,600', image: '/images/try/saree-floral.webp' },
];

const COLOURS = [
  { name: 'Maroon', value: '#8b1a2f' },
  { name: 'Green', value: '#0f665f' },
  { name: 'Purple', value: '#6b2a80' },
  { name: 'Black', value: '#1c1917' },
];

const STEPS = ['Your customer picks a product', 'They pay online', 'You get the order and address'];
const CAPTIONS = ["Your customer's phone", "Your customer's phone", 'Your phone'];
const MAX_NAME = 30;

interface StoreDemoProps {
  /** WhatsApp message used while no shop name is typed. */
  defaultMessage: string;
  previewPrice: string;
}

// Type a shop name and see it on a sample store, then buy something from it and watch the order
// arrive. The name stays in this component; it only leaves the page if the visitor sends the
// WhatsApp message themselves.
export function StoreDemo({ defaultMessage, previewPrice }: StoreDemoProps) {
  const [typed, setTyped] = useState('');
  const [colour, setColour] = useState(COLOURS[0].value);
  const [step, setStep] = useState(0);
  const [product, setProduct] = useState(PRODUCTS[0]);
  const screen = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // The button that was tapped disappears with its screen, so keyboard focus moves to the new one.
  // The screens differ in height, so the page also scrolls just enough to keep the phone in view.
  useEffect(() => {
    if (!moved.current) return;
    screen.current?.focus({ preventScroll: true });
    screen.current?.scrollIntoView({ block: 'nearest' });
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const name = typed.trim().replace(/\s+/g, ' ');
  const shop = name || 'Your Shop Name';
  const message = name
    ? `Hi ${SITE.name}, I sell on Instagram and would like a preview of my store, "${name}". My Instagram page is: `
    : defaultMessage;

  return (
    <div className="grid items-center gap-10 rounded-3xl border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:p-12">
      <div>
        <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          See your shop online now.
        </h2>
        <label htmlFor="shop-name" className="mt-6 block text-base font-semibold text-ink">
          Type your shop name
        </label>
        <input
          id="shop-name"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          maxLength={MAX_NAME}
          autoComplete="off"
          placeholder="Priya Sarees"
          className="mt-2 w-full max-w-md rounded-xl border-2 border-ember-strong bg-card px-4 py-3.5 text-lg text-ink placeholder:text-muted/60 focus:outline-none focus:ring-4 focus:ring-ember/20"
        />
        <fieldset className="mt-5">
          <legend className="text-sm font-medium text-ink">Pick your colour</legend>
          <div className="mt-1 flex gap-1">
            {COLOURS.map((c) => (
              <label key={c.name} className="flex h-11 w-11 cursor-pointer items-center justify-center">
                <input
                  type="radio"
                  name="shop-colour"
                  aria-label={c.name}
                  checked={colour === c.value}
                  onChange={() => setColour(c.value)}
                  className="peer sr-only"
                />
                <span
                  className="h-8 w-8 rounded-full border border-transparent ring-offset-2 dark:border-white/40 ring-offset-surface peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:ring-4 peer-focus-visible:ring-ember"
                  style={{ backgroundColor: c.value }}
                />
              </label>
            ))}
          </div>
        </fieldset>

        {/* Wide screens only. On phones the button comes after the demo phone instead (below). */}
        <ol className="mt-7 hidden space-y-3 lg:block">
          {STEPS.map((label, i) => (
            <li
              key={label}
              aria-current={i === step ? 'step' : undefined}
              className={`flex items-center gap-3 transition-colors duration-200 ${i === step ? 'font-semibold text-ink' : 'text-muted'}`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${i === step ? 'bg-ember-strong text-on-ember' : 'bg-card text-muted'}`}
              >
                {i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>
        <div className="mt-8 hidden lg:block">
          <PreviewButton name={name} message={message} price={previewPrice} />
        </div>
      </div>

      <div>
        <PhoneFrame caption={CAPTIONS[step]} className="mx-auto max-w-[310px]">
          <div ref={screen} tabIndex={-1} className="flex min-h-[430px] scroll-mb-8 scroll-mt-32 flex-col outline-none">
            {step < 2 && (
              <p
                dir="auto"
                className="line-clamp-2 px-4 py-4 text-center font-display text-xl font-semibold leading-tight text-white transition-colors duration-200 wrap-anywhere"
                style={{ backgroundColor: colour }}
              >
                {shop}
              </p>
            )}

            {step === 0 && (
              <ul className="grid grid-cols-2 gap-3 p-3">
                {PRODUCTS.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => {
                        setProduct(item);
                        go(1);
                      }}
                      className="block w-full rounded-xl text-left transition-[scale] duration-150 ease-out active:scale-[0.97]"
                    >
                      <span className="relative block aspect-[5/4] overflow-hidden rounded-xl bg-[#f6efe6]">
                        <SafeImage src={item.image} alt="" fill sizes="160px" className="object-cover" />
                      </span>
                      <span className="mt-1.5 block text-xs leading-tight">{item.name}</span>
                      <span className="mt-0.5 block text-sm font-semibold">{item.price}</span>
                      <span className="mt-1.5 block rounded-lg bg-[#1c1917] py-2 text-center text-xs font-semibold text-white">
                        Buy now
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {step === 1 && (
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-3">
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f6efe6]">
                    <SafeImage src={product.image} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-sm leading-tight">{product.name}</span>
                    <span className="mt-1 block text-lg font-semibold">{product.price}</span>
                  </span>
                </div>
                <p className="mt-5 text-xs text-[#5c554e]">Deliver to</p>
                <p className="mt-0.5 text-sm">Sample customer, Baner, Pune</p>
                <p className="mt-4 text-xs text-[#5c554e]">Pay with</p>
                <p className="mt-0.5 text-sm">UPI</p>
                <div className="mt-auto space-y-1 pt-6">
                  <button
                    type="button"
                    onClick={() => go(2)}
                    className="w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-[scale] duration-150 ease-out active:scale-[0.97]"
                    style={{ backgroundColor: colour }}
                  >
                    Pay {product.price}
                  </button>
                  <button
                    type="button"
                    onClick={() => go(0)}
                    className="flex min-h-11 w-full items-center justify-center gap-1.5 text-sm text-[#5c554e]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to the shop
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-1 flex-col p-4">
                <div className="demo-arrive rounded-2xl bg-[#e3f4ec] p-4">
                  <p className="flex items-center gap-2 text-lg font-semibold text-[#0b5c45]">
                    <CheckCircle weight="fill" className="h-6 w-6 shrink-0" />
                    New order
                  </p>
                  <p className="mt-1 text-sm text-[#0b5c45]">{product.price} paid by UPI</p>
                </div>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <Package className="h-5 w-5 shrink-0 text-brand" />
                    <span>{product.name}</span>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-brand" />
                    <span>Sample customer, Baner, Pune</span>
                  </li>
                </ul>
                <p className="mt-5 rounded-xl bg-[#f6efe6] p-3 text-sm leading-relaxed">
                  The payment is already checked for you. Just pack it and send it.
                </p>
                <button
                  type="button"
                  onClick={() => go(0)}
                  className="mt-auto min-h-11 w-full text-sm font-semibold text-brand"
                >
                  Try it again
                </button>
              </div>
            )}
          </div>
        </PhoneFrame>
        <p className="mt-3 text-center text-xs text-muted">A sample shop. No real payment is made and nothing is saved.</p>
        <div className="mt-6 lg:hidden">
          <PreviewButton name={name} message={message} price={previewPrice} />
        </div>
        <p role="status" className="sr-only">
          {step > 0 ? STEPS[step] : ''}
        </p>
      </div>
    </div>
  );
}

function PreviewButton({ name, message, price }: { name: string; message: string; price: string }) {
  return (
    <>
      <ButtonLink href={whatsappLink(message)} external className="w-full sm:w-auto">
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="min-w-0 wrap-anywhere">{name ? `Get this for ${name}` : 'Get this for my shop'}</span>
      </ButtonLink>
      <p className="mt-3 text-sm text-muted">A preview with your own products is {price}. Opens WhatsApp.</p>
    </>
  );
}
