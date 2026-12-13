import { GithubLogo, LinkedinLogo } from '@phosphor-icons/react/ssr';
import { SITE } from '@/lib/site';
import { LogoMark } from '@/components/brand/Logo';
import { Reveal } from '@/components/ui/Reveal';
import { SafeImage } from '@/components/ui/SafeImage';
import { SectionHeading } from '@/components/ui/SectionHeading';

const PRINCIPLES = [
  {
    title: 'Built to last',
    description: 'Built properly from day one, so it keeps working and is easy to add to as your business grows.',
  },
  {
    title: 'Plain-language communication',
    description: 'Clear scope, honest timelines and regular updates. You always know where your project stands.',
  },
  {
    title: 'We build our own products too',
    description: 'Running Fast Menu teaches us what real users and real businesses need, and we bring that to client work.',
  },
];

type Founder = { name: string; role: string; linkedin: string; github: string; photo?: string };

export function About({ founder = SITE.founder }: { founder?: Founder } = {}) {
  const initials = founder.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <section id="about" className="scroll-mt-20 bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="About us"
            title="Why “Make Me Online”?"
            intro={
              <>
                It&apos;s what business owners ask us on the first call: &ldquo;make me online.&rdquo; So that&apos;s the
                job. We take a business that lives on Instagram, WhatsApp or word of mouth and give it a proper home on
                the internet, one that customers can find, trust and buy from.
              </>
            }
          />
          <Reveal>
            <p className="max-w-2xl leading-relaxed text-body">
              {SITE.name} is based in {SITE.location}. We build websites, online stores, business software and AI
              chatbots for businesses across India and abroad. We also build and run our own product, Fast Menu, a QR
              menu for restaurants, cafés and hotels.
            </p>
          </Reveal>
          <ul className="mt-10 space-y-6">
            {PRINCIPLES.map((principle, i) => (
              <Reveal as="li" key={principle.title} delay={i * 0.06} className="flex gap-4">
                <LogoMark className="mt-1 h-4 w-auto shrink-0 text-stone" />
                <div>
                  <h3 className="font-semibold text-ink">{principle.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{principle.description}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1} className="lg:pt-24">
          <div className="rounded-3xl border border-line bg-card p-8">
            <div className="flex items-center gap-4">
              {founder.photo ? (
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-surface">
                  <SafeImage src={founder.photo} alt={founder.name} fill sizes="64px" className="object-cover" />
                </span>
              ) : (
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ember-soft font-display text-xl font-semibold text-ember-strong">
                  {initials}
                </span>
              )}
              <div>
                <p className="font-display text-xl font-semibold text-ink">{founder.name}</p>
                <p className="text-sm text-muted">
                  {founder.role}, {SITE.name}
                </p>
              </div>
            </div>
            <p className="mt-6 leading-relaxed text-body">
              Akshay has spent 5+ years building websites, online stores and software for businesses. He handles
              every project personally, from the first call to launch day and after.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${founder.name} on LinkedIn`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-body transition-colors hover:border-ember hover:text-ember-strong"
              >
                <LinkedinLogo className="h-[18px] w-[18px]" />
              </a>
              <a
                href={founder.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${founder.name} on GitHub`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-body transition-colors hover:border-ember hover:text-ember-strong"
              >
                <GithubLogo className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
