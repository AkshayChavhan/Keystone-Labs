import type { ReactNode } from 'react';
import { whatsappLink } from '@/lib/site';
import { Breadcrumbs, type Crumb } from '@/components/page/Breadcrumbs';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

// Shared top of every /leads page: trail, heading and a short line.
export function LeadsShell({
  crumbs,
  title,
  intro,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">{intro}</p>
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}

// For a kind of business with no samples yet.
export function LeadsComingSoon({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-card px-6 py-12 text-center sm:py-16">
      <p className="font-display text-2xl font-semibold text-ink">Samples are on the way</p>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
        We haven&apos;t published samples for {title.toLowerCase()} yet. Message us and we&apos;ll make one for
        your business.
      </p>
      <ButtonLink
        href={whatsappLink(`Hi, I'd like a sample website for my business (${title.toLowerCase()}).`)}
        external
        className="mt-6"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Ask for a sample
      </ButtonLink>
    </div>
  );
}
