import { projects } from '@/lib/content';
import { homeHero } from '@/lib/pages';
import { HeroArch } from './HeroArch';
import { HeroSwitcher } from './HeroSwitcher';

const STATS = [
  { value: String(projects.length), label: projects.length === 1 ? 'Project built' : 'Projects built' },
  { value: '5+ yrs', label: 'Building websites and apps' },
  { value: 'Pune', label: 'Clients across India and abroad' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-ember/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* No entrance animation on first paint: the copy is visible straight away and the arch carries the motion. */}
        <HeroSwitcher general={homeHero.general} businesses={homeHero.businesses} stats={STATS} art={<HeroArch />} />
      </div>
    </section>
  );
}
