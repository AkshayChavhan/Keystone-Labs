'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { websiteTabsIntro, type WebsiteSampleKind } from '@/lib/pages';
import { whatsappLink, SITE } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { DesignGallery } from '@/components/page/DesignGallery';

export const SOFTWARE_TAB = 'software';

interface WebsiteTabsProps {
  kinds: WebsiteSampleKind[];
  tab: string;
  onTab: (id: string) => void;
  /** Adds the last "Software & AI" tab, whose content the home hero panel draws. */
  withSoftware?: boolean;
}

// "Get Website for Business": one tab per kind of business, plus "Software & AI" last. A kind with
// samples shows them in a sideways strip; one without says they are on the way. The Software & AI tab's
// content is drawn by the hero panel itself, under these tabs.
export function WebsiteTabs({ kinds, tab, onTab, withSoftware = true }: WebsiteTabsProps) {
  const list = useRef<HTMLDivElement>(null);
  const ids = [...kinds.map((k) => k.id), ...(withSoftware ? [SOFTWARE_TAB] : [])];
  const kind = kinds.find((k) => k.id === tab);

  // Arrow keys move between tabs, as screen-reader users expect.
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = ids[(ids.indexOf(tab) + step + ids.length) % ids.length];
    onTab(next);
    list.current?.querySelector<HTMLButtonElement>(`[data-tab="${next}"]`)?.focus();
  };

  const tabClass = (on: boolean) =>
    `flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors ${
      on
        ? 'border-ember-strong bg-ember-strong text-on-ember'
        : 'border-line bg-card text-body hover:border-ember/50 hover:text-ink'
    }`;

  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-ember-strong">{websiteTabsIntro.eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.75rem]">
        {websiteTabsIntro.heading[0]}
        <span className="text-ember">{websiteTabsIntro.heading[1]}</span>
        {websiteTabsIntro.heading[2]}
      </h2>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-body">{websiteTabsIntro.intro}</p>

      {/* One row of tabs; on phones it scrolls sideways. */}
      <div
        ref={list}
        role="tablist"
        aria-label="Kind of business"
        onKeyDown={onKeyDown}
        className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6"
      >
        {kinds.map((k) => (
          <button
            key={k.id}
            type="button"
            role="tab"
            data-tab={k.id}
            aria-selected={tab === k.id}
            aria-controls="website-tab-panel"
            tabIndex={tab === k.id ? 0 : -1}
            onClick={() => onTab(k.id)}
            className={tabClass(tab === k.id)}
          >
            {k.label}
            {k.designs.length > 0 && (
              <span className={`text-xs ${tab === k.id ? 'opacity-80' : 'text-muted'}`}>{k.designs.length}</span>
            )}
          </button>
        ))}
        {withSoftware && (
          <button
            type="button"
            role="tab"
            data-tab={SOFTWARE_TAB}
            aria-selected={tab === SOFTWARE_TAB}
            aria-controls="website-tab-panel"
            tabIndex={tab === SOFTWARE_TAB ? 0 : -1}
            onClick={() => onTab(SOFTWARE_TAB)}
            className={tabClass(tab === SOFTWARE_TAB)}
          >
            Software &amp; AI
          </button>
        )}
      </div>

      {kind && (
        <div id="website-tab-panel" role="tabpanel" aria-label={kind.label} className="mt-6">
          {kind.designs.length > 0 ? (
            <>
              <DesignGallery designs={kind.designs} layout="strip" />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={whatsappLink(`Hi ${SITE.name}, I'd like a website for ${kind.noun}.`)} external>
                  <WhatsAppIcon className="h-5 w-5" />
                  Get a website like this
                </ButtonLink>
                {kind.href && (
                  <Link
                    href={kind.href}
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-ember-strong underline-offset-4 hover:underline"
                  >
                    See all {kind.label.toLowerCase()} designs
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-stone bg-surface p-6 sm:p-8">
              <p className="font-display text-xl font-semibold text-ink">Samples for {kind.noun} are on the way.</p>
              <p className="mt-2 max-w-xl leading-relaxed text-body">
                We are making them now. Tell us about your business and we will show you a design made for you.
              </p>
              <div className="mt-5">
                <ButtonLink href={whatsappLink(`Hi ${SITE.name}, I'd like a website for ${kind.noun}.`)} external>
                  <WhatsAppIcon className="h-5 w-5" />
                  Ask for a design
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
