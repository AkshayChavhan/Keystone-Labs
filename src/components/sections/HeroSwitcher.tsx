'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Buildings, Confetti, ForkKnife, Play, ShoppingBag, Wrench, X } from '@phosphor-icons/react/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';
import type { BusinessHero, HeroAction, HeroContent } from '@/lib/pages';
import { EASE_OUT } from '@/lib/motion';
import { ButtonLink, buttonClass } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { HeroMock } from './HeroMock';

const TILE_ICONS: Record<BusinessHero['id'], PhosphorIcon> = {
  restaurant: ForkKnife,
  instagram: ShoppingBag,
  events: Confetti,
  builder: Buildings,
  other: Wrench,
};

type Video = NonNullable<HeroAction['video']>;

interface HeroSwitcherProps {
  general: HeroContent;
  businesses: BusinessHero[];
  stats: { value: string; label: string }[];
  /** Shown on the right while no business is picked (the arch). */
  art: ReactNode;
}

// "Choose your business": each tile swaps the hero's words, buttons and sample screens for that kind
// of business. Picking the same tile again, or "Show all", goes back to the general pitch. The page
// is server-rendered with the general pitch, so the first paint and search engines see that.
export function HeroSwitcher({ general, businesses, stats, art }: HeroSwitcherProps) {
  const [activeId, setActiveId] = useState<BusinessHero['id'] | null>(null);
  const [video, setVideo] = useState<Video | null>(null);
  const reduce = useReducedMotion();
  const active = businesses.find((b) => b.id === activeId) ?? null;
  const content = active ?? general;
  const key = activeId ?? 'general';

  const swap = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.22, ease: EASE_OUT } },
    exit: reduce ? { opacity: 0 } : { opacity: 0, y: -6, transition: { duration: 0.14, ease: EASE_OUT } },
  };

  return (
    <>
      <div className="mb-10 sm:mb-14">
        <div className="mb-4 flex items-center justify-center gap-3">
          <p className="text-sm font-semibold text-ember-strong">Choose your business</p>
          {active && (
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              <X className="h-3 w-3" />
              Show all
            </button>
          )}
        </div>
        {/* A sideways-scrolling row on phones, all in one row on wide screens. */}
        <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {businesses.map((business) => {
            const Icon = TILE_ICONS[business.id];
            const on = business.id === activeId;
            return (
              <li key={business.id} className="shrink-0 snap-start lg:shrink">
                <button
                  type="button"
                  aria-pressed={on}
                  aria-controls="hero-copy"
                  onClick={() => setActiveId(on ? null : business.id)}
                  className={`flex h-full w-[220px] items-center gap-3 rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow,translate] duration-200 ease-out active:scale-[0.98] lg:w-full ${
                    on
                      ? 'border-ember bg-ember-soft shadow-sm shadow-ember/10'
                      : 'border-line bg-card hover:border-ember/40 motion-safe:hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                      on ? 'bg-ember-strong text-on-ember' : 'bg-ember-soft text-ember-strong'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base font-semibold leading-tight text-ink">
                      {business.tile.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{business.tile.sub}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div>
          {/* Fixed minimum height, so switching businesses doesn't make the page below jump. */}
          <div id="hero-copy" className="lg:min-h-[27rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={key} {...swap}>
                <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-xs font-medium text-body backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                  {content.eyebrow}
                </p>

                <h1 className="font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[3.4rem] lg:text-[3.5rem]">
                  {content.h1[0]}
                  <span className="text-ember">{content.h1[1]}</span>
                  {content.h1[2]}
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{content.intro}</p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Action action={content.primary} variant="primary" onVideo={setVideo} />
                  <Action action={content.secondary} variant="secondary" onVideo={setVideo} />
                </div>
                <p className="mt-4 text-sm text-muted">{content.notes.join(' · ')}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-xl font-semibold text-ink sm:text-2xl">{stat.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto flex w-full max-w-[560px] items-center lg:min-h-[460px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={key}
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.12, ease: EASE_OUT } }}
            >
              {active ? <HeroMock mock={active.mock} /> : art}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <VideoDialog video={video} onClose={() => setVideo(null)} />
    </>
  );
}

function Action({
  action,
  variant,
  onVideo,
}: {
  action: HeroAction;
  variant: 'primary' | 'secondary';
  onVideo: (video: Video) => void;
}) {
  const lead =
    action.icon === 'whatsapp' ? (
      <WhatsAppIcon className={`h-[18px] w-[18px] ${variant === 'secondary' ? 'text-[#25D366]' : ''}`} />
    ) : action.icon === 'play' ? (
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ember-strong text-on-ember">
        <Play weight="fill" className="h-3 w-3" />
      </span>
    ) : null;
  const trail = action.icon === 'arrow' ? <ArrowRight className="h-4 w-4" /> : null;

  if (action.video) {
    const video = action.video;
    return (
      <button type="button" onClick={() => onVideo(video)} className={buttonClass(variant)}>
        {lead}
        {action.label}
        {trail}
      </button>
    );
  }
  return (
    <ButtonLink href={action.href} external={action.external} variant={variant}>
      {lead}
      {action.label}
      {trail}
    </ButtonLink>
  );
}

// The tour videos play in a native <dialog>: it keeps focus inside, closes on Escape, and a click on
// the dimmed backdrop closes it too.
function VideoDialog({ video, onClose }: { video: Video | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (video && !dialog.open) dialog.showModal();
    if (!video && dialog.open) dialog.close();
  }, [video]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={video?.label}
      className="m-auto w-[min(92vw,960px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      {video && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-[background-color,scale] duration-150 ease-out hover:bg-white/25 active:scale-[0.97]"
          >
            <X className="h-5 w-5" />
          </button>
          <video
            src={video.src}
            poster={video.poster}
            aria-label={video.label}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="aspect-video w-full rounded-2xl bg-black shadow-2xl"
          />
        </div>
      )}
    </dialog>
  );
}
