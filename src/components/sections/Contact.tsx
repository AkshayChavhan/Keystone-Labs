'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle, CircleNotch, Envelope, Phone } from '@phosphor-icons/react/ssr';
import { businessTypes } from '@/lib/content';
import { SITE, callLink, whatsappLink } from '@/lib/site';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const fieldClass =
  'w-full rounded-xl border border-line bg-canvas px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/20';

function ContactOption({
  href,
  icon,
  title,
  detail,
  external,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  detail: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-4 transition-[translate,border-color] motion-safe:hover:-translate-y-0.5 hover:border-ember/50"
    >
      <span className="flex w-8 shrink-0 justify-center text-ink">{icon}</span>
      <span className="min-w-0">
        <span className="block font-semibold text-ink">{title}</span>
        <span className="block text-sm text-muted wrap-anywhere">{detail}</span>
      </span>
    </a>
  );
}

export function Contact({ email = SITE.email, phoneDisplay = SITE.phoneDisplay }: { email?: string; phoneDisplay?: string } = {}) {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch(SITE.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          _subject: `New ${SITE.name} enquiry: ${data.business || 'General'}`,
          source: SITE.name,
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-12 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Tell us about your business"
            intro="Message us, call us, or leave your number and we will call you. The first call is free."
          />
          <Reveal className="space-y-3">
            <p className="pb-2 leading-relaxed text-body">
              Not sure what to write? Send us a voice note on WhatsApp.
            </p>
            <ContactOption
              href={whatsappLink()}
              external
              icon={<WhatsAppIcon className="h-6 w-6 text-[#25D366]" />}
              title="WhatsApp us"
              detail={phoneDisplay}
            />
            {/* Phones already have Call in the bar at the bottom. */}
            <div className="max-md:hidden">
              <ContactOption
                href={callLink}
                icon={<Phone className="h-6 w-6 text-ember-strong" />}
                title="Call us"
                detail={phoneDisplay}
              />
            </div>
            <ContactOption
              href={`mailto:${email}`}
              icon={<Envelope className="h-6 w-6 text-teal" />}
              title="Email us"
              detail={email}
            />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-line bg-card p-6 sm:p-9"
            aria-describedby="form-status"
          >
            <h3 className="font-display text-2xl font-semibold text-ink">Ask for a free call</h3>
            <div className="mt-6 space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block font-medium text-ink">
                  Your name
                </label>
                <input id="name" name="name" required autoComplete="name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block font-medium text-ink">
                  Your phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  pattern="[0-9+\-\s\(\)]{8,20}"
                  title="Your phone number, with at least 8 digits"
                  className={fieldClass}
                  placeholder="98765 43210"
                />
              </div>
              <fieldset>
                <legend className="mb-3 font-medium text-ink">What do you run?</legend>
                <div className="flex flex-wrap gap-2.5">
                  {businessTypes.map((type) => (
                    <label key={type} className="cursor-pointer">
                      <input type="radio" name="business" value={type} required className="peer sr-only" />
                      <span className="flex min-h-11 items-center rounded-full border border-line bg-canvas px-4 text-body transition-colors hover:border-ink/40 peer-checked:border-ember-strong peer-checked:bg-ember-soft peer-checked:font-semibold peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ember">
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ember-strong px-6 py-3.5 font-semibold text-on-ember transition-[translate,scale,box-shadow,opacity] duration-150 ease-out motion-safe:enabled:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ember/25 active:scale-[0.97] disabled:opacity-70"
              >
                {status === 'sending' && <CircleNotch className="h-4 w-4 animate-spin" />}
                {status === 'sending' ? 'Sending…' : 'Call me back'}
              </button>
              <p id="form-status" role="status" aria-live="polite" className="text-sm">
                {status === 'sent' && (
                  <span className="inline-flex items-center gap-2 text-teal">
                    <CheckCircle className="h-4 w-4" />
                    Thank you. We will call you soon.
                  </span>
                )}
                {status === 'error' && (
                  <span className="text-ember-strong">
                    Something went wrong. Please try again, or message us on WhatsApp.
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
