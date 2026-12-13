import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/content';
import { SITE, whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { HeroArch } from './HeroArch';

// Real projects stand in for a stats row: the first few by name, the rest as a count.
const NAMED_PROJECTS = 3;
const proofLinkClass = 'font-medium text-ink underline-offset-4 hover:underline';

export function Hero() {
  const named = projects.slice(0, NAMED_PROJECTS);
  const remaining = projects.length - named.length;

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        {/* No entrance animation here: the copy is visible on first paint and the arch carries the motion. */}
        <div>
          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.025em] text-ink sm:text-6xl lg:text-[4.1rem]">
            We build the piece that <span className="text-ember">holds</span> your business together.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{SITE.tagline}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/#contact">
              Start a project
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={whatsappLink()} external variant="secondary">
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              Chat on WhatsApp
            </ButtonLink>
            <a
              href="/fast-menu"
              className="inline-flex items-center justify-center gap-1 px-2 py-2 text-sm font-medium text-body underline-offset-4 hover:text-ink hover:underline"
            >
              or see Fast Menu
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {named.length > 0 && (
            <p className="mt-12 max-w-lg border-t border-line pt-6 leading-relaxed text-muted">
              Recent work:{' '}
              {named.map((project, i) => (
                <span key={project.id}>
                  {i > 0 && (i === named.length - 1 && remaining <= 0 ? ' and ' : ', ')}
                  <Link href={`/work/${project.id}`} className={proofLinkClass}>
                    {project.name}
                  </Link>
                </span>
              ))}
              {remaining > 0 && (
                <>
                  {' and '}
                  <Link href="/#work" className={proofLinkClass}>
                    {remaining} more
                  </Link>
                </>
              )}
              .
            </p>
          )}
        </div>

        <div className="mx-auto w-full max-w-[560px]">
          <HeroArch />
        </div>
      </div>
    </section>
  );
}
