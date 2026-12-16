import { GithubLogo, LinkedinLogo } from '@phosphor-icons/react/ssr';
import { SITE } from '@/lib/site';
import { Reveal } from '@/components/ui/Reveal';
import { SafeImage } from '@/components/ui/SafeImage';
import { SectionHeading } from '@/components/ui/SectionHeading';

type Founder = { name: string; role: string; linkedin: string; github: string; photo?: string };

export function About({ founder = SITE.founder }: { founder?: Founder } = {}) {
  const initials = founder.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <section id="about" className="scroll-mt-20 bg-surface py-12 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-9 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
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
