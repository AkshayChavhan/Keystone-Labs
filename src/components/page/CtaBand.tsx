import { whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export function CtaBand({
  title = 'Want something like this?',
  text = 'Tell us about your business. The first call is free, and you get a price before any work starts.',
  whatsappMessage,
}: {
  title?: string;
  text?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-28">
      <div className="dark mx-auto max-w-6xl rounded-3xl bg-surface px-7 py-12 text-center sm:px-12 sm:py-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={whatsappLink(whatsappMessage)} external>
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp us
          </ButtonLink>
          <ButtonLink href="/#contact" variant="secondary">
            Ask for a free call
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
