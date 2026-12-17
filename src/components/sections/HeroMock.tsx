'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck,
  CheckCircle,
  Cube,
  CurrencyInr,
  InstagramLogo,
  MapPin,
  Package,
  Panorama,
  PencilSimple,
  Phone,
  Prohibit,
  QrCode,
  VideoCamera,
  Receipt,
  Robot,
  Warning,
} from '@phosphor-icons/react/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';
import type { HeroIconId, HeroMock as HeroMockData } from '@/lib/pages';
import { EASE_OUT } from '@/lib/motion';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

const CHIP_ICONS: Record<HeroIconId, PhosphorIcon | typeof WhatsAppIcon> = {
  qr: QrCode,
  edit: PencilSimple,
  soldout: Prohibit,
  rupee: CurrencyInr,
  package: Package,
  instagram: InstagramLogo,
  whatsapp: WhatsAppIcon,
  map: MapPin,
  phone: Phone,
  cube: Cube,
  calendar: CalendarCheck,
  panorama: Panorama,
  receipt: Receipt,
  robot: Robot,
  warning: Warning,
  rsvp: CheckCircle,
  video: VideoCamera,
};

// Where the three notification cards float. The third one is left out on small screens, where it
// would cover the screens behind it.
const CHIP_PLACES = [
  'left-0 top-0 -rotate-2',
  'left-[12%] bottom-0 rotate-1',
  'hidden sm:flex -right-3 bottom-[1%] rotate-2',
];

// A tablet-style panel, a phone and three floating notification cards: sample screens of what the
// owner gets. It is an illustration, so screen readers get a one-line description instead.
export function HeroMock({ mock }: { mock: HeroMockData }) {
  const reduce = useReducedMotion();
  const { panel, phone, chips } = mock;
  const from = (x: number, y: number) => (reduce ? { opacity: 0 } : { opacity: 0, x, y });

  return (
    <div
      role="img"
      aria-label={`Sample screens: ${panel.title}, and ${phone.title} on a phone`}
      className="relative mx-auto h-[400px] w-full max-w-[560px] sm:h-[460px]"
    >
      <motion.div
        aria-hidden="true"
        className="absolute left-0 top-14 w-[62%] rounded-2xl border border-line bg-card p-4 shadow-xl shadow-black/5 sm:top-16 sm:p-5"
        initial={from(-16, 0)}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="truncate font-display text-sm font-semibold text-ink sm:text-base">{panel.title}</p>
          <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Live
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1 sm:gap-2">
          {panel.stats.map((stat) => (
            <div key={stat.label} className="min-w-0 rounded-xl bg-surface px-1.5 py-2 sm:px-2.5">
              <p className="text-[10px] leading-tight text-muted sm:text-[11px]">{stat.label}</p>
              <p className="mt-1 whitespace-nowrap font-display text-xs font-semibold tracking-tight text-ink sm:text-lg">{stat.value}</p>
            </div>
          ))}
        </div>
        <ul className="mt-2 divide-y divide-line">
          {panel.rows.map((row) => (
            <li key={row.left} className="flex items-center justify-between gap-3 py-2 text-[11px] sm:text-xs">
              <span className="truncate text-body">{row.left}</span>
              <span className="shrink-0 rounded-full bg-ember-soft px-2 py-0.5 font-medium text-ember-strong">
                {row.right}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute right-0 top-0 flex min-h-[340px] w-[37%] min-w-[128px] flex-col overflow-hidden rounded-[1.75rem] border-[5px] border-[#26211d] bg-card shadow-2xl shadow-black/20 sm:min-h-[400px]"
        initial={from(0, 16)}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05, ease: EASE_OUT }}
      >
        <div className="bg-ember-strong px-3 pb-4 pt-5 text-on-ember">
          <p className="text-[10px] opacity-85">{phone.header}</p>
          <p className="mt-1 font-display text-base font-semibold leading-tight">{phone.title}</p>
        </div>
        {phone.kind === 'list' ? (
          <ul className="space-y-2 p-3">
            {phone.items.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-1.5 rounded-lg border border-line px-2 py-2 text-[10px] sm:gap-2 sm:px-2.5 sm:text-[11px]"
              >
                <span className="min-w-0 font-medium leading-tight text-ink">{item.name}</span>
                <span
                  className={`shrink-0 text-right leading-tight ${item.price.startsWith('₹') ? 'text-muted' : 'font-semibold text-ember-strong'}`}
                >
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="space-y-2 p-3">
            {phone.messages.map((message) => (
              <li
                key={message.text}
                className={`max-w-[88%] rounded-2xl px-2.5 py-1.5 text-[11px] leading-snug ${
                  message.from === 'customer'
                    ? 'rounded-bl-sm bg-surface text-ink'
                    : 'ml-auto rounded-br-sm bg-teal-soft text-ink'
                }`}
              >
                {message.text}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto px-3 pb-4">
          <div className="rounded-lg bg-ink px-3 py-2.5 text-center text-[11px] font-semibold text-canvas">{phone.button}</div>
        </div>
      </motion.div>

      {chips.map((chip, i) => {
        const Icon = CHIP_ICONS[chip.icon];
        return (
          <motion.div
            key={chip.title}
            aria-hidden="true"
            className={`absolute z-10 flex ${CHIP_PLACES[i] ?? 'hidden'}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.15 + i * 0.1, ease: EASE_OUT }}
          >
            {/* The gentle bob runs on its own layer, so it never fights the entrance above. */}
            <motion.div
              className="flex items-center gap-2.5 rounded-2xl border border-line bg-card/95 px-3 py-2.5 shadow-lg shadow-black/10 backdrop-blur"
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: 0.6 + i * 0.5 }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ember-soft text-ember-strong">
                <Icon className="h-4 w-4" />
              </span>
              <span>
                <span className="block whitespace-nowrap text-xs font-semibold text-ink">{chip.title}</span>
                <span className="block whitespace-nowrap text-[11px] text-muted">{chip.sub}</span>
              </span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
