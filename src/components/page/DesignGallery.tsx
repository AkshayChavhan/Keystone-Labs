'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowsOut, CaretLeft, CaretRight, Check, DeviceMobile, Laptop, X } from '@phosphor-icons/react/ssr';
import { SafeImage } from '@/components/ui/SafeImage';

export interface SiteDesign {
  id: string;
  /** The kind of restaurant it suits, e.g. "Patisserie & bistro". */
  style: string;
  area: string;
  points: string[];
  /** Laptop screenshot, 1440 × 900. */
  desktop: string;
  /** Phone screenshot, 390 × 844. */
  phone: string;
}

type View = 'laptop' | 'phone';

// Restaurant website designs as cards: a laptop screenshot with the phone version overlapping it.
// A card opens a larger view, with a switch between laptop and phone. The screenshots come from sample
// sites with the restaurant's name and details removed, so there is nothing to link to.
export function DesignGallery({ designs, layout = 'grid' }: { designs: SiteDesign[]; layout?: 'grid' | 'strip' }) {
  const strip = layout === 'strip';
  const [open, setOpen] = useState<SiteDesign | null>(null);
  const [view, setView] = useState<View>('laptop');
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const show = (design: SiteDesign) => {
    setView('laptop');
    setOpen(design);
  };

  // Strip: the card nearest the middle is the "front" one, raised above the rest.
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  // The raised front card and arrows are for tablets and computers; phones keep the swipe row.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 640px)');
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const findActive = useCallback(() => {
    const el = list.current;
    if (!el) return;
    const middle = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const item = child as HTMLElement;
      const distance = Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = list.current;
    if (!strip || !el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(findActive);
    };
    findActive();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [strip, findActive]);

  const goTo = (index: number) => {
    const el = list.current;
    const item = el?.children[index] as HTMLElement | undefined;
    if (!el || !item) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* The strip is one sideways row: the middle card sits in front, raised, with arrows either side. */}
      <div className={strip ? 'relative -mx-4 sm:-mx-6' : undefined}>
        <ul
          ref={strip ? list : undefined}
          className={
            strip
              ? 'flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:px-[calc(50%-13rem)] sm:py-6 sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden'
              : 'grid gap-x-6 gap-y-10 sm:grid-cols-2'
          }
        >
          {designs.map((design, i) => (
            <li
              key={design.id}
              className={
                strip
                  ? `w-[78%] shrink-0 snap-start transition-[transform,opacity] duration-300 ease-out sm:w-[26rem] sm:snap-center ${
                      i === active
                        ? 'sm:relative sm:z-10 sm:motion-safe:-translate-y-2'
                        : 'sm:opacity-50 sm:motion-safe:scale-[0.88]'
                    }`
                  : undefined
              }
            >
              <button
                type="button"
                // On larger screens a side card first slides to the middle; the front card opens.
                // Phones keep the plain swipe row, where any card opens.
                onClick={() => (strip && wide && i !== active ? goTo(i) : show(design))}
                aria-label={strip && wide && i !== active ? `Show ${design.style}` : undefined}
                aria-haspopup="dialog"
                className="group block w-full text-left"
              >
                <span className="relative block pb-6 pr-6">
                  <span
                    className={`relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface transition-[transform,box-shadow] duration-300 ease-out motion-safe:group-hover:-translate-y-1 ${
                      strip && i === active ? 'shadow-lg shadow-black/10 sm:shadow-2xl sm:shadow-black/50' : 'shadow-lg shadow-black/10'
                    }`}
                  >
                    <SafeImage
                      src={design.desktop}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 90vw, 520px"
                      className="object-cover object-top"
                    />
                  </span>
                  {/* The phone body stays dark in both themes, like a real handset. */}
                  <span className="absolute bottom-0 right-0 block w-[24%] rounded-[1.1rem] bg-[#1c1917] p-1 shadow-xl shadow-black/30">
                    <span className="relative block aspect-[390/844] overflow-hidden rounded-[0.85rem] bg-surface">
                      <SafeImage src={design.phone} alt="" fill sizes="140px" className="object-cover object-top" />
                    </span>
                  </span>
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ArrowsOut className="h-3.5 w-3.5" aria-hidden="true" />
                    View larger
                  </span>
                </span>
                <span className="mt-4 block font-display text-xl font-semibold text-ink">{design.style}</span>
                <span className="mt-0.5 block text-sm text-muted">{design.area}</span>
              </button>
              {!strip && (
                <ul className="mt-3 space-y-1.5">
                  {design.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-body">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember-strong" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        {strip && designs.length > 1 && (
          <>
            {(
              [
                ['prev', -1, 'Previous design', CaretLeft, 'left-6'],
                ['next', 1, 'Next design', CaretRight, 'right-6'],
              ] as const
            ).map(([key, step, label, Icon, side]) => {
              const target = active + step;
              const disabled = target < 0 || target >= designs.length;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => goTo(target)}
                  disabled={disabled}
                  aria-label={label}
                  className={`absolute top-[38%] z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-card/90 text-ink shadow-lg backdrop-blur transition-[opacity,background-color] hover:bg-card active:scale-95 disabled:pointer-events-none disabled:opacity-0 sm:flex ${side}`}
                >
                  <Icon className="h-5 w-5" weight="bold" aria-hidden="true" />
                </button>
              );
            })}
            <p className="sr-only" aria-live="polite">
              {designs[active]?.style}, {active + 1} of {designs.length}
            </p>
          </>
        )}
      </div>

      {/* Native dialog: keeps focus inside, closes on Escape; a click on the backdrop closes it too. */}
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dialog.current) setOpen(null);
        }}
        aria-label={open ? `${open.style} design` : undefined}
        className="m-auto max-h-[92dvh] w-[min(94vw,1100px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="flex max-h-[92dvh] flex-col">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div
                className="flex gap-1 rounded-xl bg-white/15 p-1 backdrop-blur"
                role="group"
                aria-label="Screen size"
              >
                {(
                  [
                    ['laptop', 'Laptop', Laptop],
                    ['phone', 'Phone', DeviceMobile],
                  ] as const
                ).map(([value, label, Icon]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={view === value}
                    onClick={() => setView(value)}
                    className={`flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition-colors ${
                      view === value ? 'bg-white text-[#1c1917]' : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto rounded-2xl">
              {view === 'laptop' ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
                  <SafeImage
                    src={open.desktop}
                    alt={`${open.style} restaurant website design on a laptop`}
                    fill
                    sizes="1100px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="mx-auto w-[min(390px,80vw)] rounded-[2rem] bg-[#1c1917] p-2">
                  <div className="relative aspect-[390/844] overflow-hidden rounded-[1.6rem] bg-surface">
                    <SafeImage
                      src={open.phone}
                      alt={`${open.style} restaurant website design on a phone`}
                      fill
                      sizes="390px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
            <p className="mt-3 text-center text-sm text-white/80">
              {open.style} · {open.area}. A sample design: your website gets your own name, menu and photos.
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
