'use client';

import { usePathname } from 'next/navigation';
import { Phone } from '@phosphor-icons/react/ssr';
import { callLink, whatsappLink } from '@/lib/site';
import { WhatsAppIcon } from './WhatsAppIcon';

// Always-there ways to reach us: a bar with WhatsApp and Call along the bottom on phones, a round
// WhatsApp button in the corner on larger screens. `messages` gives a page its own opening message.
export function ContactBar({ messages = {} }: { messages?: Record<string, string> }) {
  const href = whatsappLink(messages[usePathname()]);
  const external = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <>
      {/* Room for the bar, so it never covers the end of the footer. */}
      <div className="h-[calc(4.75rem+env(safe-area-inset-bottom))] bg-surface md:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-line bg-canvas px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        <a
          href={href}
          {...external}
          className="flex h-[3.25rem] flex-[2] items-center justify-center gap-2 rounded-xl bg-ember-strong font-semibold text-on-ember transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp us
        </a>
        <a
          href={callLink}
          className="flex h-[3.25rem] flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-card font-semibold text-ink transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          <Phone weight="fill" className="h-5 w-5" />
          Call
        </a>
      </div>
      <a
        href={href}
        {...external}
        aria-label="WhatsApp us"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform duration-150 ease-out hover:scale-105 active:scale-95 md:flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
