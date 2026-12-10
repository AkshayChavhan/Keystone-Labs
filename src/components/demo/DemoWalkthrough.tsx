'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, Check, Maximize2, Minimize2, X, ZoomIn } from 'lucide-react';
import type { DemoChapter, DemoScreen } from '@/lib/demos/types';
import { SafeImage } from '@/components/ui/SafeImage';
import { PresenterNote, PresenterNotesToggle } from './PresenterNotes';

// The guided walkthrough at the centre of every demo page: one screenshot at a time, with the
// customer's problem, the benefit and two or three supporting points beside it. Built to be driven
// by a person in front of a customer: big Next / Back buttons, arrow keys, swipe, chapters to jump
// to the part this customer cares about, tap-to-zoom, and a full-screen "Present" mode.
// "Quick tour" keeps only the screens marked `quick`, for a two-minute version of the same story.

interface Step extends DemoScreen {
  chapter: DemoChapter;
  chapterIndex: number;
  /** The last screen of its chapter, where the presenter stops to ask a question. */
  endsChapter: boolean;
}

// A link such as /demo/fastmenu#screen-7 opens the walkthrough on that screen.
const HASH = /^#screen-(\d+)$/;
const readHashStep = () => {
  const match = HASH.exec(window.location.hash);
  return match ? Number(match[1]) - 1 : null;
};
const subscribeHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const PHONE_ASPECT = '750 / 1624';
const LAPTOP_ASPECT = '800 / 500';

function Frame({ step, presenting, onZoom, priority }: { step: Step; presenting: boolean; onZoom: () => void; priority: boolean }) {
  const phone = step.chapter.frame === 'phone';
  const image = (
    <SafeImage
      key={step.image}
      src={step.image}
      alt={step.alt}
      fill
      priority={priority}
      sizes={phone ? '(max-width: 1024px) 300px, 380px' : '(max-width: 1024px) 100vw, 900px'}
      className="object-cover object-top"
    />
  );

  return (
    <button
      type="button"
      onClick={onZoom}
      aria-label={`Zoom in on this screen: ${step.alt}`}
      className="group relative block w-full cursor-zoom-in text-left"
    >
      {phone ? (
        // The phone body stays dark in both themes, like a real handset.
        <span
          className="mx-auto block rounded-[2.2rem] bg-[#1c1917] p-2 shadow-xl shadow-black/15 ring-1 ring-line"
          style={{
            // Sized by the screen's height as well as its width, so the whole phone stays in view
            // with the Next button. Present mode allows a larger phone.
            width: presenting
              ? 'max(190px, min(78vw, 400px, calc((100dvh - 15rem) * 0.46)))'
              : 'max(190px, min(72vw, 300px, calc((100dvh - 17rem) * 0.46)))',
          }}
        >
          <span className="relative block overflow-hidden rounded-[1.7rem] bg-surface" style={{ aspectRatio: step.aspect ?? PHONE_ASPECT }}>
            {image}
          </span>
        </span>
      ) : (
        <span className="block overflow-hidden rounded-2xl border border-line bg-card shadow-xl shadow-black/10">
          <span className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-2.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-stone" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone" />
          </span>
          <span className="relative block bg-surface" style={{ aspectRatio: step.aspect ?? LAPTOP_ASPECT }}>
            {image}
          </span>
        </span>
      )}
      <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}

// The screenshot on its own, as large as the device allows. Laptop screens are shown wider than a
// phone's viewport on purpose, so small dashboard text is readable by scrolling sideways.
function Zoom({ step, onClose }: { step: Step; onClose: () => void }) {
  const phone = step.chapter.frame === 'phone';
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={step.title}
      className="fixed inset-0 z-[90] overflow-auto bg-black/90 p-3 sm:p-6"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close zoomed screen"
        className="fixed right-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-[background-color,scale] duration-150 ease-out hover:bg-white/25 active:scale-[0.97]"
      >
        <X className="h-5 w-5" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element -- zoom shows the original file at full size */}
      <img
        src={step.image}
        alt={step.alt}
        className={`mx-auto block cursor-zoom-out rounded-xl ${phone ? 'h-auto max-h-none w-full max-w-md' : 'h-auto w-[max(100%,56rem)] max-w-none lg:w-full lg:max-w-6xl'}`}
      />
    </div>
  );
}

interface DemoWalkthroughProps {
  chapters: DemoChapter[];
  /** Where "Next" goes after the last screen, e.g. "#results". Keeps the demo from dead-ending. */
  afterHref: string;
  afterLabel: string;
}

export function DemoWalkthrough({ chapters: allChapters, afterHref, afterLabel }: DemoWalkthroughProps) {
  const fullCount = allChapters.reduce((sum, chapter) => sum + chapter.screens.length, 0);
  const quickCount = allChapters.reduce((sum, chapter) => sum + chapter.screens.filter((screen) => screen.quick).length, 0);
  // The Quick tour switch appears only when it would actually shorten the demo.
  const hasQuick = quickCount >= 2 && fullCount - quickCount >= 3;
  const [quick, setQuick] = useState(false);

  const chapters = useMemo(
    () =>
      quick && hasQuick
        ? allChapters
            .map((chapter) => ({ ...chapter, screens: chapter.screens.filter((screen) => screen.quick) }))
            .filter((chapter) => chapter.screens.length > 0)
        : allChapters,
    [allChapters, quick, hasQuick],
  );
  const steps = useMemo<Step[]>(
    () =>
      chapters.flatMap((chapter, chapterIndex) =>
        chapter.screens.map((screen, i) => ({ ...screen, chapter, chapterIndex, endsChapter: i === chapter.screens.length - 1 })),
      ),
    [chapters],
  );
  const total = steps.length;

  // The screen picked with the buttons wins; before any pick, a #screen-N link decides.
  const [picked, setPicked] = useState<number | null>(null);
  const hashStep = useSyncExternalStore(subscribeHash, readHashStep, () => null);
  const index = Math.min(Math.max(picked ?? hashStep ?? 0, 0), total - 1);
  const step = steps[index];
  const next = steps[index + 1];

  const [presenting, setPresenting] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (to: number) => {
      const clamped = Math.min(Math.max(to, 0), total - 1);
      setPicked(clamped);
      setZoomed(false);
      // Keeps the address shareable ("open on screen 7") without adding history entries. Screen
      // numbers in links always mean the full tour.
      if (!quick) window.history.replaceState(null, '', `#screen-${clamped + 1}`);
    },
    [total, quick],
  );

  const switchTour = (toQuick: boolean) => {
    setQuick(toQuick);
    setPicked(0);
    setZoomed(false);
  };

  const stopPresenting = useCallback(() => {
    setPresenting(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }, []);

  const startPresenting = () => {
    setPresenting(true);
    // Real full screen where the browser has it (not iPhone Safari); the overlay works everywhere.
    rootRef.current?.requestFullscreen?.().catch(() => {});
  };

  // Arrow keys step through the demo. Space and Page keys join in only while presenting, because
  // on the normal page they scroll.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false);
        else if (presenting) stopPresenting();
        return;
      }
      const forward = e.key === 'ArrowRight' || (presenting && (e.key === ' ' || e.key === 'PageDown'));
      const back = e.key === 'ArrowLeft' || (presenting && e.key === 'PageUp');
      if (forward || back) {
        e.preventDefault();
        go(index + (forward ? 1 : -1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index, presenting, zoomed, stopPresenting]);

  // Leaving browser full screen (Esc, or the system gesture) also leaves Present mode.
  useEffect(() => {
    if (!presenting) return;
    const onChange = () => {
      if (!document.fullscreenElement) setPresenting(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.body.style.overflow = '';
    };
  }, [presenting]);

  // Swipe left / right on the stage. Mostly-vertical drags are left alone so the page still scrolls.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) go(index + (dx < 0 ? 1 : -1));
  };

  const phone = step.chapter.frame === 'phone';
  const last = index === total - 1;

  return (
    <div
      ref={rootRef}
      className={presenting ? 'fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-canvas' : 'rounded-3xl border border-line bg-card'}
    >
      {/* Chapters and tools */}
      <div className={`flex flex-wrap items-center gap-2 border-b border-line px-4 py-3 sm:px-6 ${presenting ? 'bg-canvas' : ''}`}>
        <div role="tablist" aria-label="Parts of this demo" className="-mx-1 flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-1 py-1">
          {chapters.map((chapter, i) => {
            const first = steps.findIndex((s) => s.chapterIndex === i);
            const active = step.chapterIndex === i;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => go(first)}
                className={`min-h-11 shrink-0 whitespace-nowrap rounded-xl px-4 text-sm font-semibold transition-[background-color,color,scale] duration-150 ease-out active:scale-[0.97] ${
                  active ? 'bg-ink text-canvas' : 'bg-surface text-body hover:text-ink'
                }`}
              >
                {chapter.label}
                <span className={`ml-2 text-xs font-medium ${active ? 'text-canvas/70' : 'text-muted'}`}>{chapter.screens.length}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          {hasQuick && (
            <div role="group" aria-label="Length of the demo" className="flex rounded-xl border border-line bg-surface p-0.5 text-sm font-semibold">
              {[
                { label: 'Quick', count: quickCount, value: true },
                { label: 'Full', count: fullCount, value: false },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={quick === option.value}
                  onClick={() => switchTour(option.value)}
                  title={`${option.label} tour: ${option.count} screens`}
                  className={`min-h-10 rounded-[0.65rem] px-3 transition-[background-color,color] duration-150 ${
                    quick === option.value ? 'bg-card text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                  <span className="ml-1.5 hidden text-xs font-medium text-muted sm:inline">{option.count}</span>
                </button>
              ))}
            </div>
          )}
          <PresenterNotesToggle />
          <button
            type="button"
            onClick={presenting ? stopPresenting : startPresenting}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-card px-3.5 text-sm font-semibold text-ink transition-[border-color,scale] duration-150 ease-out hover:border-ink/40 active:scale-[0.97]"
          >
            {presenting ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
            <span className={presenting ? '' : 'max-sm:sr-only'}>{presenting ? 'Exit' : 'Present'}</span>
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`grid items-center gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:gap-10 ${
          phone ? 'lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]'
        } ${presenting ? 'mx-auto w-full max-w-7xl flex-1 lg:px-10' : ''}`}
      >
        <div>
          <Frame step={step} presenting={presenting} onZoom={() => setZoomed(true)} priority={index === 0} />
          {/* The next screenshot loads quietly in the background, so "Next" never shows a blank frame. */}
          {next && (
            <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
              <SafeImage
                src={next.image}
                alt=""
                width={16}
                height={16}
                loading="eager"
                sizes={next.chapter.frame === 'phone' ? '(max-width: 1024px) 300px, 380px' : '(max-width: 1024px) 100vw, 900px'}
              />
            </div>
          )}
        </div>

        <div ref={textRef} aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {step.chapter.who} · Screen {index + 1} of {total}
          </p>
          <p className="mt-4 rounded-2xl bg-surface px-4 py-3 text-[0.95rem] leading-relaxed text-body sm:text-base">
            <span className="font-semibold text-ember-strong">Today: </span>
            {step.today}
          </p>
          <h3 className={`mt-5 font-display font-semibold leading-[1.1] tracking-tight text-ink ${presenting ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-2xl sm:text-3xl lg:text-4xl'}`}>
            {step.title}
            {step.tag && (
              <span className="ml-3 inline-block translate-y-[-0.2em] rounded-full bg-ember-soft px-2.5 py-0.5 align-middle font-sans text-xs font-semibold text-ember-strong">
                {step.tag}
              </span>
            )}
          </h3>
          <ul className="mt-5 space-y-2.5">
            {step.points.map((point) => (
              <li key={point} className={`flex gap-3 leading-relaxed text-body ${presenting ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
                <Check className="mt-1 h-5 w-5 shrink-0 text-ember-strong" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          {step.say && (
            <PresenterNote className="mt-6">
              <p>{step.say}</p>
            </PresenterNote>
          )}
          {step.endsChapter && step.chapter.ask && (
            <PresenterNote label="Stop and ask" className="mt-3">
              <p>{step.chapter.ask}</p>
            </PresenterNote>
          )}
        </div>
      </div>

      {/* Back / Next. Sticks to the bottom of the screen while the walkthrough is in view. */}
      <div className="sticky bottom-0 z-10 border-t border-line bg-card/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className={`flex items-center gap-3 ${presenting ? 'mx-auto w-full max-w-7xl lg:px-4' : ''}`}>
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label="Previous screen"
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-card text-ink transition-[border-color,scale,opacity] duration-150 ease-out hover:border-ink/40 active:scale-[0.97] disabled:opacity-35 sm:w-auto sm:gap-2 sm:px-5 sm:font-semibold"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </button>

          {/* One segment per screen, grouped by chapter. Any segment is a shortcut to its screen. */}
          <div className="flex min-w-0 flex-1 items-center gap-2" aria-label={`Screen ${index + 1} of ${total}`}>
            {chapters.map((chapter, c) => (
              <div key={chapter.id} className="flex min-w-0 flex-1 gap-1" style={{ flexGrow: chapter.screens.length }}>
                {steps.map((s, i) =>
                  s.chapterIndex === c ? (
                    <button
                      key={s.image}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Go to screen ${i + 1}: ${s.title}`}
                      aria-current={i === index ? 'step' : undefined}
                      className="group/dot flex h-11 min-w-0 flex-1 items-center"
                    >
                      <span
                        className={`block h-1.5 w-full rounded-full transition-colors duration-150 ${
                          i === index ? 'bg-ember-strong' : i < index ? 'bg-ember/45' : 'bg-stone group-hover/dot:bg-muted'
                        }`}
                      />
                    </button>
                  ) : null,
                )}
              </div>
            ))}
          </div>

          {last ? (
            <a
              href={afterHref}
              onClick={presenting ? stopPresenting : undefined}
              className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-2xl bg-ember-strong px-5 font-semibold text-on-ember shadow-sm shadow-ember/20 transition-[scale] duration-150 ease-out active:scale-[0.97] sm:px-7"
            >
              {afterLabel}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-2xl bg-ember-strong px-6 font-semibold text-on-ember shadow-sm shadow-ember/20 transition-[scale] duration-150 ease-out active:scale-[0.97] sm:px-8"
            >
              Next
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {zoomed && <Zoom step={step} onClose={() => setZoomed(false)} />}
    </div>
  );
}
