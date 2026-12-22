'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Clock, MapPin, Phone } from '@phosphor-icons/react/ssr';
import { MENUS, type MenuStyle, type RestaurantSample } from '@/lib/restaurantSamples';
import { SITE, whatsappLink } from '@/lib/site';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

// A sample restaurant website: menu, veg filter, table booking, directions and the Call and WhatsApp
// buttons. The buttons only explain what they would do, so nobody contacts the restaurant from here.
export function SampleRestaurant({ sample }: { sample: RestaurantSample }) {
  const menu: MenuStyle = MENUS[sample.kind];
  const { colour } = menu;
  const [vegOnly, setVegOnly] = useState(false);
  const [note, setNote] = useState('');
  const [booked, setBooked] = useState('');

  const sections = menu.sections
    .map((s) => ({ ...s, dishes: s.dishes.filter((d) => !vegOnly || d.veg) }))
    .filter((s) => s.dishes.length > 0);
  const hasMeat = menu.sections.some((s) => s.dishes.some((d) => !d.veg));
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sample.name}, ${sample.area}`)}`;

  const book = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBooked(`Table for ${data.get('people')} at ${data.get('time')}. On your website this request reaches your phone.`);
  };

  const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold active:scale-[0.97]';

  return (
    <div className="min-h-screen bg-[#fffaf3] text-[#1c1917] [color-scheme:light]">
      <p className="bg-[#fff4d6] px-4 py-2 text-center text-sm leading-snug">
        A sample website made by <Link href="/" className="font-semibold underline">{SITE.name}</Link> for {sample.name}. Menu,
        prices and timings are examples.
      </p>

      <header className="sticky top-0 z-30 text-white" style={{ backgroundColor: colour }}>
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-2">
          <span className="min-w-0 flex-1 truncate font-display text-lg font-semibold">{sample.name}</span>
          <a href="#menu" className="flex min-h-11 items-center text-sm font-semibold uppercase tracking-wide">Menu</a>
          <a href="#book" className="flex min-h-11 items-center text-sm font-semibold uppercase tracking-wide">Book</a>
        </div>
      </header>

      <section className="px-4 py-16 text-center text-white sm:py-24" style={{ background: `linear-gradient(160deg, ${colour}, color-mix(in srgb, ${colour} 50%, black))` }}>
        <p className="text-sm font-semibold uppercase tracking-widest opacity-80">{menu.label} · {sample.area}</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-balance font-display text-4xl font-semibold sm:text-6xl">{sample.name}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg opacity-90">{menu.heroTitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setNote('On your website this button calls your phone.')} className={`${button} bg-white`} style={{ color: colour }}>
            <Phone className="h-5 w-5" />
            Call
          </button>
          <button type="button" onClick={() => setNote('On your website this button opens a WhatsApp chat with you.')} className={`${button} border-2 border-white`}>
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </button>
        </div>
        <p aria-live="polite" className="mt-4 min-h-6 text-sm">{note}</p>
      </section>

      <div className="mx-auto max-w-4xl px-4">
        <section id="menu" className="scroll-mt-20 pt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-3xl font-semibold">Menu</h2>
            {hasMeat && (
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold">
                <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="h-5 w-5 accent-[#166534]" />
                Veg only
              </label>
            )}
          </div>
          <div className="mt-4 grid gap-8 sm:grid-cols-2">
            {sections.map((section) => (
              <div key={section.name}>
                <h3 className="border-b-2 pb-2 font-display text-xl font-semibold" style={{ borderColor: colour }}>{section.name}</h3>
                <ul>
                  {section.dishes.map((dish) => (
                    <li key={dish.name} className="flex items-center gap-3 border-b border-[#e7e5e4] py-3">
                      <span aria-label={dish.veg ? 'Veg' : 'Non-veg'} role="img" className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: dish.veg ? '#15803d' : '#b91c1c' }} />
                      <span className="min-w-0 flex-1">{dish.name}</span>
                      <span className="font-semibold">₹{dish.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="book" className="scroll-mt-20 pt-14">
          <h2 className="font-display text-3xl font-semibold">Book a table</h2>
          <form onSubmit={book} className="mt-4 flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1 text-sm font-semibold">
              People
              <input name="people" type="number" min={1} max={40} defaultValue={4} required className="h-12 w-24 rounded-lg border border-[#d6d3d1] bg-white px-3 text-base" />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Time
              <input name="time" type="time" defaultValue="20:00" required className="h-12 rounded-lg border border-[#d6d3d1] bg-white px-3 text-base" />
            </label>
            <button type="submit" className={`${button} text-white`} style={{ backgroundColor: colour }}>Request table</button>
          </form>
          <p aria-live="polite" className="mt-3 min-h-6 text-sm font-semibold">{booked}</p>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6">
            <Clock className="h-6 w-6" style={{ color: colour }} />
            <h2 className="mt-2 font-display text-xl font-semibold">Timings</h2>
            <p className="mt-1">Every day, 11 am to 11 pm</p>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <MapPin className="h-6 w-6" style={{ color: colour }} />
            <h2 className="mt-2 font-display text-xl font-semibold">Find us</h2>
            <p className="mt-1">{sample.area}</p>
            <a href={map} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline" style={{ color: colour }}>Get directions</a>
          </div>
        </section>

        <section className="my-16 rounded-2xl border-2 border-dashed p-6 text-center sm:p-10" style={{ borderColor: colour }}>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Want this website for {sample.name}?</h2>
          <p className="mx-auto mt-3 max-w-md text-[#57534e]">With your own menu, photos, timings and number.</p>
          <a href={whatsappLink(`Hi ${SITE.name}, I saw the sample website for ${sample.name}. I'd like one like this.`)} target="_blank" rel="noopener noreferrer" className={`${button} mt-6 bg-[#146c43] text-white`}>
            <WhatsAppIcon className="h-5 w-5" />
            Message {SITE.name}
          </a>
        </section>
      </div>

      <footer className="px-4 py-8 text-center text-sm text-white" style={{ backgroundColor: colour }}>
        <p className="font-display text-lg font-semibold">{sample.name}</p>
        <p className="opacity-80">Sample website by {SITE.name}</p>
      </footer>
    </div>
  );
}
