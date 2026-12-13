import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { whatsappLink } from '@/lib/site';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export function CtaBand({
  title = "Tell us what you're building.",
  text = 'Every project is quoted after a short, free call. Share a few details and we will get back to you soon.',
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
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-ember-strong px-6 py-3.5 font-semibold text-on-ember transition-transform duration-150 ease-out motion-safe:hover:-translate-y-0.5 active:scale-[0.97]"
          >
            Start a project
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-6 py-3.5 font-semibold text-ink transition-transform duration-150 ease-out motion-safe:hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
