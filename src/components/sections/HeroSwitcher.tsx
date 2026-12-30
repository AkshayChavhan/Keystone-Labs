'use client';

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play, X } from '@phosphor-icons/react/ssr';
import { websiteSamples, type BusinessHero, type HeroAction, type HeroContent } from '@/lib/pages';
import { EASE_OUT } from '@/lib/motion';
import { ButtonLink, buttonClass } from '@/components/ui/ButtonLink';
import { GO_HOME_EVENT } from '@/components/layout/HomeLink';
import { SafeImage } from '@/components/ui/SafeImage';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { HeroMock } from './HeroMock';
import { BuilderArt, EventsArt, WebsiteArt } from './TileArt';
import { SOFTWARE_TAB, WebsiteTabs } from './WebsiteTabs';

// Drawn pictures for the businesses without a real photo.
const TILE_ART: Partial<Record<BusinessHero['id'], ComponentType>> = {
  builder: BuilderArt,
  events: EventsArt,
  website: WebsiteArt,
};

// On hover a card rises a little and casts a shadow; a press settles it back down.
const CARD_LIFT =
  'transition-[translate,border-color,box-shadow,scale] duration-300 ease-out motion-safe:hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20 motion-safe:focus-visible:-translate-y-2 motion-safe:has-[:focus-visible]:-translate-y-2 active:translate-y-0 active:scale-[0.98] dark:hover:shadow-black/70';

type Video = NonNullable<HeroAction['video']>;

interface HeroSwitcherProps {
  title: [string, string, string];
  line: string;
  general: HeroContent;
  businesses: BusinessHero[];
  /** Shown under the buttons whatever is picked: links to real projects. */
  proof: ReactNode;
  /** Shown on the right while no business is picked (the 3D laptop and phone). */
  art: ReactNode;
}

// "Choose your business": a fixed heading, two photo tiles for the main customers and smaller
// picture tiles for the rest. Picking one swaps the panel below for that kind of business; picking it again, or
// "Show all", goes back to the general pitch. The page is server-rendered with the
// general pitch, so the first paint and search engines see that.
export function HeroSwitcher({ title, line, general, businesses, proof, art }: HeroSwitcherProps) {
  const [activeId, setActiveId] = useState<BusinessHero['id'] | null>(null);
  const [video, setVideo] = useState<Video | null>(null);
  const picker = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const active = businesses.find((b) => b.id === activeId) ?? null;
  const content = active ?? general;
  const key = activeId ?? 'general';
  const photoTiles = businesses.filter((b) => b.tile.photos);
  // "Get Website for Business" always comes last.
  const smallTiles = businesses
    .filter((b) => !b.tile.photos)
    .sort((a, b) => Number(a.id === 'website') - Number(b.id === 'website'));
  const [websiteTab, setWebsiteTab] = useState(websiteSamples[0].id);
  const showTabs = activeId === 'website';

  const pick = (id: BusinessHero['id']) => {
    if (id === activeId) {
      setActiveId(null);
      return;
    }
    setActiveId(id);
    // The panel usually starts below the screen, so a click would look like it did nothing.
    const el = panel.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight * 0.55) el.scrollIntoView({ block: 'start' });
  };

  // Clicking the logo on this page goes back to the start.
  useEffect(() => {
    const reset = () => setActiveId(null);
    window.addEventListener(GO_HOME_EVENT, reset);
    return () => window.removeEventListener(GO_HOME_EVENT, reset);
  }, []);

  // From the restaurant panel's banner: straight to the restaurant designs, on this page.
  const openWebsites = (tab: string) => {
    setWebsiteTab(tab);
    setActiveId('website');
    panel.current?.scrollIntoView({ block: 'start' });
  };

  const showAll = () => {
    setActiveId(null);
    picker.current?.scrollIntoView({ block: 'center' });
  };

  const swap = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.22, ease: EASE_OUT } },
    exit: reduce ? { opacity: 0 } : { opacity: 0, y: -6, transition: { duration: 0.14, ease: EASE_OUT } },
  };

  return (
    <>
      <h1 className="max-w-4xl font-display text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[3.4rem] lg:text-[4rem]">
        {title[0]}
        <span className="text-ember">{title[1]}</span>
        {title[2]}
      </h1>
      <p className="mt-3 text-lg text-body sm:mt-5 sm:text-xl">{line}</p>

      <div
        ref={picker}
        className="mt-6 sm:mt-9"
      >
        <p className="mb-3 text-sm font-semibold text-ember-strong">Choose your business</p>
        <div className="grid gap-3 lg:grid-cols-[2.6fr_1fr] lg:gap-4">
          <ul className="grid grid-cols-2 gap-3 lg:gap-4">
            {photoTiles.map((business) => {
              const on = business.id === activeId;
              return (
                // The card opens its section below; the button at the bottom goes to the full page.
                <li
                  key={business.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border-2 bg-card ${CARD_LIFT} ${
                    on ? 'border-ember-strong shadow-lg shadow-ember/10' : 'border-line hover:border-ember/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="hero-panel"
                    onClick={() => pick(business.id)}
                    className="flex w-full flex-1 flex-col text-left"
                    style={{ outlineOffset: -4 }}
                  >
                    <span className="flex aspect-[5/4] w-full gap-0.5 overflow-hidden bg-surface sm:aspect-[2/1] lg:aspect-auto lg:min-h-52 lg:flex-1">
                      {business.tile.photos?.map((photo) => (
                        <span key={photo} className="relative h-full flex-1">
                          <SafeImage
                            src={photo}
                            alt=""
                            fill
                            loading="eager"
                            sizes={`(max-width: 1024px) ${50 / business.tile.photos!.length}vw, ${420 / business.tile.photos!.length}px`}
                            className="object-cover"
                            style={{ objectPosition: business.tile.photoPosition }}
                          />
                        </span>
                      ))}
                    </span>
                    <span className="flex flex-1 flex-col p-3 sm:p-5 lg:flex-none">
                      <span className="font-display text-[1.05rem] font-semibold leading-tight text-ink sm:text-2xl">
                        {business.tile.title}
                      </span>
                      <span className="mt-1.5 text-sm leading-snug text-body sm:text-base">{business.tile.sub}</span>
                    </span>
                  </button>
                  {business.more && (
                    <Link
                      href={business.more.href}
                      className="mx-3 mb-3 flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-ember-strong px-2 text-sm font-semibold text-on-ember transition-colors hover:bg-ember sm:mx-5 sm:mb-5 sm:text-base"
                    >
                      {business.more.label}
                      <span className="sr-only">: {business.tile.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-1 lg:gap-4">
            {smallTiles.map((business) => {
              const Art = TILE_ART[business.id];
              const on = business.id === activeId;
              const className = `flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-card text-center ${CARD_LIFT} lg:flex-row lg:items-stretch lg:rounded-2xl lg:text-left ${
                on ? 'border-ember-strong shadow-lg shadow-ember/10' : 'border-line hover:border-ember/50'
              }`;
              const body = (
                <>
                  {Art && (
                    <span className="block aspect-[4/3] w-full shrink-0 overflow-hidden lg:aspect-auto lg:w-[45%]">
                      <Art />
                    </span>
                  )}
                  <span className="flex flex-1 flex-col justify-center px-2 py-2.5 sm:p-4">
                    <span className="block text-sm font-semibold leading-tight text-ink sm:text-base">
                      {business.tile.title}
                    </span>
                    <span className="mt-0.5 hidden text-sm leading-snug text-muted sm:block">{business.tile.sub}</span>
                  </span>
                </>
              );
              return (
                <li key={business.id}>
                  {business.opens ? (
                    <Link href={business.opens} className={className}>
                      {body}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="hero-panel"
                      onClick={() => pick(business.id)}
                      className={className}
                    >
                      {body}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div
        id="hero-panel"
        ref={panel}
        className="mt-12 scroll-mt-20 sm:mt-16 lg:min-h-[30rem]">
        {active && (
          <button
            type="button"
            onClick={showAll}
            className="mb-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            Show all businesses
          </button>
        )}
        {/* On phones the order is heading, picture, words; on wide screens the picture sits on the right. */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={key} {...swap}>
            {showTabs && <WebsiteTabs kinds={websiteSamples} tab={websiteTab} onTab={setWebsiteTab} />}
            {/* The website card's own content is its "Software & AI" tab. */}
            {(!showTabs || websiteTab === SOFTWARE_TAB) && (
            <div
              className={`grid gap-x-10 gap-y-7 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] ${showTabs ? 'mt-10' : ''}`}
            >
            <div>
              <p className="mb-3 text-sm font-semibold text-ember-strong">{content.eyebrow}</p>
              <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.75rem]">
                {content.heading[0]}
                <span className="text-ember">{content.heading[1]}</span>
                {content.heading[2]}
              </h2>
              {/* Phones get it here, before the picture; wide screens have it beside the other buttons. */}
              {active?.more && (
                <Link href={active.more.href} className={buttonClass('primary', 'mt-5 w-full lg:hidden')}>
                  {active.more.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {/* Phones: straight under the main button, before the picture, so it isn't missed. */}
              {active?.also && (
                <WebsitesBanner label={active.also.label} onOpen={() => openWebsites('restaurant')} className="mt-3 lg:hidden" />
              )}
            </div>

            <div
              className="mx-auto flex w-full max-w-[560px] items-center lg:col-start-2 lg:row-span-2 lg:row-start-1"
            >
              {active ? <HeroMock mock={active.mock} /> : art}
            </div>

            <div>
              <p className="max-w-xl text-lg leading-relaxed text-body">{content.intro}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {active?.more && (
                  <Link href={active.more.href} className={buttonClass('primary', 'max-lg:hidden')}>
                    {active.more.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                <Action action={content.primary} variant={active?.more ? 'secondary' : 'primary'} onVideo={setVideo} />
                <Action action={content.secondary} variant="secondary" onVideo={setVideo} />
              </div>
              <p className="mt-4 text-sm text-muted">{content.notes.join(' · ')}</p>
              {active?.also && (
                <WebsitesBanner label={active.also.label} onOpen={() => openWebsites('restaurant')} className="mt-5 max-lg:hidden" />
              )}
              {proof}
            </div>
            </div>
            )}
          </motion.div>
        </AnimatePresence>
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

// A bright banner with three restaurant designs, so owners looking at Fast Menu see websites too.
function WebsitesBanner({ label, onOpen, className = '' }: { label: string; onOpen: () => void; className?: string }) {
  const restaurant = websiteSamples[0];
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group flex w-full max-w-xl items-center gap-4 rounded-2xl border-2 border-ember bg-ember/10 p-3 text-left transition-colors hover:bg-ember/15 sm:p-4 ${className}`}
    >
      <span className="flex shrink-0 -space-x-5" aria-hidden="true">
        {restaurant.designs.slice(0, 3).map((design, i) => (
          <span
            key={design.id}
            className="relative block aspect-[16/10] w-16 overflow-hidden rounded-md border border-line bg-surface shadow-md shadow-black/20 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5 sm:w-20"
            style={{ zIndex: 3 - i }}
          >
            <SafeImage src={design.desktop} alt="" fill sizes="80px" className="object-cover object-top" />
          </span>
        ))}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-ink">{label}</span>
        <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-ember-strong">
          See {restaurant.designs.length} restaurant designs
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </span>
      </span>
    </button>
  );
}
