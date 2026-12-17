'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarDots, CallBell, Code, Cpu, Globe, InstagramLogo, ShoppingCart } from '@phosphor-icons/react/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';
import { SafeImage } from '@/components/ui/SafeImage';

// The home page picture: a laptop and a phone in 3D, under an arch of what we build. Every few
// seconds the centre stone flips to the next kind of business, the phone spins round and both
// screens change. It is plain CSS 3D (no 3D library): rounded, solid-looking edges come from
// stacking thin copies of the same shape.
//
// Everything is measured on a 600-unit-wide stage. --u is one unit, so it scales with its column.
const u = (n: number) => `calc(${n} * var(--u))`;
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  position: 'absolute',
  left: u(x),
  top: u(y),
  width: u(w),
  height: u(h),
});
const solid: CSSProperties = { transformStyle: 'preserve-3d' };
const layers = (n: number) => Array.from({ length: n }, (_, i) => i);

type SceneId = 'restaurant' | 'instagram' | 'events';

interface Scene {
  id: SceneId;
  label: string[];
  icon: PhosphorIcon;
  laptop: string;
  phone: string;
}

const SCENES: Scene[] = [
  {
    id: 'restaurant',
    label: ['Restaurant'],
    icon: CallBell,
    laptop: '/images/scene/mayavi-laptop.webp',
    phone: '/images/scene/mayavi-phone.webp',
  },
  {
    id: 'instagram',
    label: ['Instagram', 'Business'],
    icon: InstagramLogo,
    laptop: '/images/scene/saakie-laptop.webp',
    phone: '/images/scene/saakie-phone.webp',
  },
  {
    id: 'events',
    label: ['Events'],
    icon: CalendarDots,
    laptop: '/images/scene/invitation-laptop.webp',
    phone: '/images/scene/invitation-phone.webp',
  },
];

const SHOW_MS = 4000;

interface HeroSceneProps {
  /** Where the orange stone goes, by scene id. */
  links: Record<SceneId, string>;
}

export function HeroScene({ links }: HeroSceneProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  // Counts every change, so the phone always spins the same way round.
  const [turns, setTurns] = useState(0);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // Loops for as long as it is on screen. It holds still for visitors who ask their device for less motion.
  const playing = inView && !reduce;
  // Waits while the stone is pointed at or focused, so it can't change just as it is clicked.
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SCENES.length);
      setTurns((t) => t + 1);
    }, SHOW_MS);
    return () => clearInterval(timer);
  }, [playing, held]);

  // With a mouse, the devices lean a little towards the pointer.
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--lean-y', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
    e.currentTarget.style.setProperty('--lean-x', `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
  };
  const unlean = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--lean-y', '0deg');
    e.currentTarget.style.setProperty('--lean-x', '0deg');
  };

  return (
    <div ref={root} className="w-full" style={{ containerType: 'inline-size' }}>
      <div
        onPointerMove={lean}
        onPointerLeave={unlean}
        className={playing ? '' : 'scene-still'}
        style={{ '--u': 'calc(100cqw / 600)', position: 'relative', height: u(592) } as CSSProperties}
      >
        <p className="sr-only">
          A laptop and a phone showing websites we make for a restaurant, an Instagram shop and a wedding.
        </p>
        <div className="absolute inset-x-0" style={{ top: u(-20), height: u(612) }}>
          {/* Warm glow behind everything */}
          <div
            aria-hidden="true"
            className="rounded-full"
            style={{ ...box(50, 90, 500, 500), background: 'radial-gradient(closest-side, var(--ember-soft) 55%, transparent)' }}
          />
          <Arch scene={SCENES[index]} href={links[SCENES[index].id]} onHold={setHeld} />

          <p
            className="pointer-events-none text-center font-semibold text-ink"
            style={{ ...box(150, 176, 300, 56), fontSize: u(21), lineHeight: u(27) }}
          >
            Complete digital solutions for your business
          </p>

          {/* Covers the arch, so it lets clicks through to the stone. */}
          <div aria-hidden="true" className="scene-lean pointer-events-none absolute inset-0" style={{ perspective: u(1500), perspectiveOrigin: '50% 55%' }}>
            <div className="scene-lean-inner absolute inset-0" style={{ ...solid, transformOrigin: `50% ${u(470)}` }}>
              <div className="scene-sway absolute inset-0" style={{ ...solid, transformOrigin: `50% ${u(470)}` }}>
                {/* Shadow on the table */}
                <div
                  style={{
                    ...box(-10, 528, 620, 360),
                    transformOrigin: '50% 0',
                    transform: `translateZ(${u(-140)}) rotateX(90deg)`,
                    background: 'radial-gradient(closest-side, rgb(60 25 5 / 0.34), rgb(60 25 5 / 0.12) 60%, transparent)',
                  }}
                />
                <Laptop index={index} />
                <Phone index={index} turns={reduce ? 0 : turns} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- The arch -------------------------------------------------------------------------------------

const KEY_PATH = 'M14 22 Q134 -10 254 22 Q266 25 262 37 L229 116 Q225 126 214 123 Q134 106 54 123 Q43 126 39 116 L6 37 Q2 25 14 22Z';

const SIDES: { label: string[]; icon: PhosphorIcon; x: number; y: number; tilt: number; turn: number; tint: string; ink: string }[] = [
  { label: ['Websites'], icon: Globe, x: 10, y: 146, tilt: -62, turn: 24, tint: '#d5daf3', ink: '#27336e' },
  { label: ['Software'], icon: Code, x: 68, y: 50, tilt: -34, turn: 16, tint: '#fbd9c3', ink: '#8f2f0a' },
  { label: ['AI'], icon: Cpu, x: 422, y: 50, tilt: 34, turn: -16, tint: '#a5e3d6', ink: '#0b4d45' },
  { label: ['Online', 'stores'], icon: ShoppingCart, x: 480, y: 146, tilt: 62, turn: -24, tint: '#ecd7f2', ink: '#57246b' },
];

function Arch({ scene, href, onHold }: { scene: Scene; href: string; onHold: (held: boolean) => void }) {
  const Icon = scene.icon;
  return (
    <div className="absolute inset-0" style={{ perspective: u(900), perspectiveOrigin: '50% 20%' }}>
      {SIDES.map((side, i) => (
        <div
          key={side.label[0]}
          aria-hidden="true"
          className="scene-float"
          style={{ ...box(side.x, side.y, 110, 110), ...solid, animationDelay: `${i * -1.3}s` }}
        >
          <div className="absolute inset-0" style={{ ...solid, transform: `rotateX(14deg) rotateY(${side.turn}deg)` }}>
            {layers(7).map((n) => (
              <div
                key={n}
                className="absolute inset-0"
                style={{
                  borderRadius: u(20),
                  transform: `translateZ(${u(-n * 1.6)}) rotate(${side.tilt}deg)`,
                  background: n === 0 ? 'var(--card)' : 'var(--stone)',
                  boxShadow: n === 6 ? `0 ${u(10)} ${u(24)} rgb(80 40 10 / 0.16)` : undefined,
                }}
              />
            ))}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center text-center font-semibold text-ink"
              style={{ transform: `translateZ(${u(10)})`, fontSize: u(15), lineHeight: u(18), gap: u(5) }}
            >
              <span
                className="flex items-center justify-center rounded-full"
                style={{ width: u(40), height: u(40), background: side.tint, color: side.ink }}
              >
                <side.icon style={{ width: u(24), height: u(24) }} />
              </span>
              <span>
                {side.label.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </div>
          </div>
        </div>
      ))}

      {/* The centre stone, a link to the business it shows. The key on the inside restarts the flip each
          time the business changes; the link itself stays, so it keeps keyboard focus. */}
      <Link
        href={href}
        aria-label={`${scene.label.join(' ')}: find out more`}
        onPointerEnter={(e) => e.pointerType === 'mouse' && onHold(true)}
        onPointerLeave={() => onHold(false)}
        onFocus={(e) => onHold(e.currentTarget.matches(':focus-visible'))}
        onBlur={() => onHold(false)}
        className="scene-stone block"
        style={{ ...box(166, 28, 268, 130), ...solid }}
      >
        <div key={scene.id} className="scene-flip absolute inset-0" style={solid}>
        {layers(11).map((n) => (
          <svg
            key={n}
            viewBox="0 0 268 130"
            className="absolute inset-0 h-full w-full"
            style={{ transform: `translateZ(${u(-n * 1.7)})` }}
          >
            <path d={KEY_PATH} fill={n === 0 ? 'var(--brand-vivid)' : 'var(--brand-deep)'} />
          </svg>
        ))}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center font-display font-semibold text-white"
          style={{
            transform: `translateZ(${u(12)})`,
            fontSize: u(scene.label.length > 1 ? 24 : 32),
            lineHeight: u(scene.label.length > 1 ? 26 : 36),
            gap: u(2),
          }}
        >
          <Icon style={{ width: u(scene.label.length > 1 ? 34 : 42), height: u(scene.label.length > 1 ? 34 : 42) }} />
          <span>
            {scene.label.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </div>
        {/* A small arrow, so it looks like something to press */}
        <span
          className="absolute flex items-center justify-center rounded-full bg-white text-brand"
          style={{ right: u(27), top: u(24), width: u(30), height: u(30), transform: `translateZ(${u(12)})` }}
        >
          <ArrowRight weight="bold" style={{ width: u(17), height: u(17) }} />
        </span>
        </div>
      </Link>
    </div>
  );
}

// --- The devices ----------------------------------------------------------------------------------

const LID = { x: 20, w: 400, h: 240 };
const HINGE_Y = 512;
const BACK_Z = -110;
const DECK_D = 250;

function Screens({ index, kind, sizes, swap }: { index: number; kind: 'laptop' | 'phone'; sizes: string; swap: CSSProperties }) {
  return SCENES.map((scene, i) => (
    <SafeImage
      key={scene.id}
      src={scene[kind]}
      alt=""
      fill
      sizes={sizes}
      className="object-cover object-top"
      style={{ opacity: i === index ? 1 : 0, ...swap }}
    />
  ));
}

function Laptop({ index }: { index: number }) {
  return (
    <div style={{ ...box(LID.x, HINGE_Y - LID.h, LID.w, LID.h), ...solid, transform: `translateZ(${u(BACK_Z)})` }}>
      {/* Lid, leaning back on its hinge */}
      <div className="absolute inset-0" style={{ ...solid, transformOrigin: '50% 100%', transform: 'rotateX(13deg)' }}>
        {layers(5).map((n) => (
          <div
            key={n}
            className="absolute inset-0"
            style={{
              borderRadius: `${u(13)} ${u(13)} ${u(3)} ${u(3)}`,
              transform: `translateZ(${u(-n * 1.4)})`,
              background: n === 0 ? '#0d0c0b' : n === 4 ? '#b4aea7' : '#8e8983',
              boxShadow: n === 0 ? `inset 0 0 0 ${u(1)} #57524c` : undefined,
            }}
          />
        ))}
        <div
          className="absolute overflow-hidden bg-black"
          style={{ left: u(9), right: u(9), top: u(11), height: u(212), borderRadius: u(4), transform: `translateZ(${u(0.8)})` }}
        >
          <Screens
            index={index}
            kind="laptop"
            sizes="(max-width: 1024px) 70vw, 400px"
            swap={{ transition: 'opacity 600ms ease-out 150ms' }}
          />
          <Glare />
        </div>
      </div>

      {/* Base: thin copies of the deck, one under the other */}
      {layers(7).map((n) => (
        <div
          key={n}
          className="absolute left-0 w-full"
          style={{
            top: '100%',
            height: u(DECK_D),
            borderRadius: `${u(4)} ${u(4)} ${u(18)} ${u(18)}`,
            transformOrigin: '50% 0',
            transform: `translateY(${u(n * 1.9)}) rotateX(90deg)`,
            background: n === 0 ? 'linear-gradient(#b9b3ab, #e4dfd8)' : n < 3 ? '#cfc9c1' : '#98928a',
          }}
        >
          {n === 0 && (
            <>
              <div
                className="absolute"
                style={{
                  left: '8%',
                  right: '8%',
                  top: '9%',
                  height: '46%',
                  borderRadius: u(5),
                  backgroundColor: '#2a2725',
                  backgroundImage:
                    'linear-gradient(90deg, #8d877f 0 8%, transparent 8%), linear-gradient(#8d877f 0 10%, transparent 10%)',
                  backgroundSize: '7.14% 100%, 100% 20%',
                }}
              />
              <div
                className="absolute"
                style={{ left: '33%', right: '33%', top: '61%', height: '31%', borderRadius: u(6), background: '#d3cdc5', boxShadow: `inset 0 0 0 ${u(0.8)} #aaa39a` }}
              />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

const PHONE = { x: 440, w: 126, h: 260 };

function Phone({ index, turns }: { index: number; turns: number }) {
  return (
    <div style={{ ...box(PHONE.x, 524 - PHONE.h, PHONE.w, PHONE.h), ...solid, transform: `translateZ(${u(96)}) rotateY(-14deg)` }}>
      <div
        className="absolute inset-0"
        style={{ ...solid, transform: `rotateY(${turns * 360}deg)`, transition: 'transform 1000ms cubic-bezier(0.65, 0, 0.35, 1)' }}
      >
        {layers(9).map((n) => (
          <div
            key={n}
            className="absolute inset-0"
            style={{
              borderRadius: u(21),
              transform: `translateZ(${u(6 - n * 1.5)})`,
              background: n === 0 ? '#0d0c0b' : n === 8 ? '#3b3632' : n === 1 || n === 7 ? '#8a847c' : '#c3bdb5',
              boxShadow: n === 0 ? `inset 0 0 0 ${u(1)} #6a645d` : undefined,
            }}
          />
        ))}
        <div
          className="absolute overflow-hidden bg-black"
          style={{ inset: u(5), borderRadius: u(16), transform: `translateZ(${u(6.8)})`, backfaceVisibility: 'hidden' }}
        >
          {/* The picture changes while the phone shows its back, half way round. */}
          <Screens index={index} kind="phone" sizes="(max-width: 1024px) 25vw, 130px" swap={{ transition: 'opacity 1ms linear 500ms' }} />
          <Glare />
        </div>
        {/* Camera on the back, seen as it spins */}
        <div
          className="absolute"
          style={{
            right: u(12),
            top: u(12),
            width: u(38),
            height: u(38),
            borderRadius: u(11),
            background: 'radial-gradient(circle at 32% 32%, #0d0c0b 22%, transparent 23%), radial-gradient(circle at 68% 68%, #0d0c0b 22%, transparent 23%), #57514b',
            transform: `translateZ(${u(-7)}) rotateY(180deg)`,
            backfaceVisibility: 'hidden',
          }}
        />
      </div>
    </div>
  );
}

// A faint reflection that slides across the glass as the devices turn.
function Glare(): ReactNode {
  return <span className="scene-glare pointer-events-none absolute inset-y-0 left-0 w-full" />;
}
