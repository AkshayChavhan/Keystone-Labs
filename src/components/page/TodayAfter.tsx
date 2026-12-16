import type { ReactNode } from 'react';
import { CheckCircle, MapPin, Package, Truck } from '@phosphor-icons/react/ssr';
import { SafeImage } from '@/components/ui/SafeImage';

// "Today" beside "After": the owner's day now, and the same day with the product, drawn as the chats
// and menus they already know. Sample names and prices, matching the demos on the same pages.
function TodayAfter({ title, today, after }: { title: string; today: ReactNode; after: ReactNode }) {
  return (
    <section className="border-t border-line bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="flex flex-col">
            <h3 className="mb-3 text-lg font-semibold text-muted">Today</h3>
            <div className="flex-1 rounded-3xl border border-line bg-canvas p-5 sm:p-6">{today}</div>
          </div>
          <div className="flex flex-col">
            <h3 className="mb-3 text-lg font-semibold text-ember-strong">After</h3>
            <div className="flex-1 rounded-3xl border-2 border-ember-strong bg-card p-5 sm:p-6">{after}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CHAT: { from: 'customer' | 'you'; text: string }[] = [
  { from: 'customer', text: 'Price please?' },
  { from: 'customer', text: 'Is the red one available?' },
  { from: 'you', text: 'Yes, ₹2,450. Send your address and UPI screenshot' },
  { from: 'customer', text: 'Sent payment, please check' },
  { from: 'customer', text: 'Hello? Where is my order?' },
];

export function SellerTodayAfter() {
  return (
    <TodayAfter
      title="Your day, before and after"
      today={
        <ul className="space-y-2.5" aria-label="Messages in your DMs">
          {CHAT.map((message) => (
            <li
              key={message.text}
              className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 leading-snug text-ink ${
                message.from === 'you' ? 'ml-auto rounded-br-sm bg-teal-soft' : 'rounded-bl-sm bg-surface'
              }`}
            >
              {message.from === 'you' && <span className="sr-only">You: </span>}
              {message.text}
            </li>
          ))}
        </ul>
      }
      after={
        <>
          <p className="flex items-center gap-2 text-lg font-semibold text-teal">
            <CheckCircle weight="fill" className="h-6 w-6 shrink-0" aria-hidden="true" />
            New order, ₹2,450 paid
          </p>
          <div className="mt-5 flex gap-4">
            <span className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-surface">
              <SafeImage src="/images/try/saree-red.webp" alt="" fill sizes="96px" className="object-cover" />
            </span>
            <ul className="space-y-3 self-center text-body">
              <li className="flex gap-2.5">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-ember-strong" aria-hidden="true" />
                Red cotton saree
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember-strong" aria-hidden="true" />
                Baner, Pune
              </li>
              <li className="flex gap-2.5">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-ember-strong" aria-hidden="true" />
                Tracking sent to the buyer
              </li>
            </ul>
          </div>
          <p className="mt-6 leading-relaxed text-body">
            Price, stock and payment are handled in your store. You pack the order and send it.
          </p>
        </>
      }
    />
  );
}

export function RestaurantTodayAfter() {
  return (
    <TodayAfter
      title="Your menu, before and after"
      today={
        // Paper stays paper-coloured in both themes.
        <>
          <div className="rotate-[-1deg] rounded-sm bg-[#fbf3df] px-5 py-6 font-display text-[#3b2f22] shadow-md shadow-black/15">
            <p className="text-center text-xl font-semibold">Menu</p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-baseline justify-between gap-3">
                Tomato soup
                <span>
                  <s className="text-[#8a7a66]">₹200</s>{' '}
                  <span className="font-semibold text-[#b42318]">₹220</span>
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-3">
                Coconut soup
                <span>
                  <s className="text-[#8a7a66]">₹240</s>{' '}
                  <span className="font-semibold text-[#b42318]">₹260</span>
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-3">
                Veg thali <span>₹180</span>
              </li>
            </ul>
          </div>
          <p className="mt-5 w-fit rounded-2xl rounded-bl-sm bg-surface px-4 py-2.5 text-ink">
            “Sorry, coconut soup is finished.”
          </p>
          <p className="mt-4 leading-relaxed text-body">Prices crossed out by hand, or the whole menu printed again.</p>
        </>
      }
      after={
        <>
          <ul className="space-y-3">
            <li className="flex items-center gap-4">
              <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-surface">
                <SafeImage src="/images/try/dish-tomato-soup.webp" alt="" fill sizes="112px" className="object-cover" />
              </span>
              <span>
                <span className="block font-medium text-ink">Tomato soup</span>
                <span className="mt-1 block text-lg font-semibold text-ember-strong">₹220</span>
              </span>
            </li>
            <li className="flex items-center gap-4">
              <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-surface">
                <SafeImage
                  src="/images/try/dish-tom-kha.webp"
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover opacity-50 grayscale"
                />
              </span>
              <span>
                <span className="block font-medium text-ink">Coconut soup</span>
                <span className="mt-1 block text-lg font-semibold text-muted">Sold out</span>
              </span>
            </li>
          </ul>
          <p className="mt-6 leading-relaxed text-body">
            You change it once on your phone. Every table sees the new price, with photos, and nobody orders a dish
            that is finished.
          </p>
        </>
      }
    />
  );
}
