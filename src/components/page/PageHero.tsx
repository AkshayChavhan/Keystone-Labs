import type { ReactNode } from 'react';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

interface PageHeroProps {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: string;
  /** Replaces the default "Start a project" + WhatsApp buttons. */
  actions?: ReactNode;
  whatsappMessage?: string;
  /** Shown full width under the buttons, e.g. a video. */
  media?: ReactNode;
}

export function PageHero({ crumbs, eyebrow, title, intro, actions, whatsappMessage, media }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Breadcrumbs crumbs={crumbs} />
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-ember-strong">
          <span className="h-px w-8 bg-ember" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {actions ?? (
            <>
              <ButtonLink href="/#contact">
                Get a free quote
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={whatsappLink(whatsappMessage)} external variant="secondary">
                <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
                Chat on WhatsApp
              </ButtonLink>
            </>
          )}
        </div>
        {media && <div className="mt-12 sm:mt-14">{media}</div>}
      </div>
    </section>
  );
}
