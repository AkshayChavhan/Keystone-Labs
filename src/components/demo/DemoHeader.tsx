import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { whatsappLink } from '@/lib/site';
import { LogoMark } from '@/components/brand/Logo';
import { HomeLink } from '@/components/layout/HomeLink';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { PresenterNotesToggle } from './PresenterNotes';

interface DemoHeaderProps {
  /** Name of the demo being shown. Left out on the hub. */
  title?: string;
  /** In-page links for jumping around the demo, e.g. { label: 'Walkthrough', href: '#walkthrough' }. */
  sections?: { label: string; href: string }[];
  whatsappMessage?: string;
}

// The slim bar at the top of every demo page. It replaces the site's navbar there: the logo opens
// the site's home page, "Demos" goes back to the list of demos, and there are shortcuts to the parts
// of the page and a WhatsApp button that is always in reach, so the next step never depends on
// scrolling to the end.
export function DemoHeader({ title, sections, whatsappMessage }: DemoHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:h-16 sm:gap-3 sm:px-6">
        <HomeLink className="shrink-0 rounded-lg py-2">
          <LogoMark className="h-7 w-auto" />
        </HomeLink>
        <Link href="/demo" aria-label="All demos" className="flex shrink-0 items-center rounded-lg py-2 text-ink">
          <span className="font-display text-base font-semibold tracking-tight">Demos</span>
        </Link>
        {title && (
          <p className="flex min-w-0 shrink items-center gap-1.5 text-sm font-medium text-body xl:shrink-0">
            <ChevronRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <span className="truncate">{title}</span>
          </p>
        )}

        {sections && (
          <nav aria-label="Parts of this demo" className="ml-2 hidden min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] xl:block">
            <ul className="flex items-center gap-0.5">
              {sections.map((section) => (
                <li key={section.href}>
                  <a href={section.href} className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium text-muted transition-colors hover:text-ink">
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {/* On a phone the same switch sits in the walkthrough's own toolbar. */}
          <div className="hidden sm:block">
            <PresenterNotesToggle />
          </div>
          <ThemeToggle />
          <a
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#25D366] px-3.5 text-sm font-semibold text-[#06281a] transition-[scale] duration-150 ease-out active:scale-[0.97]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">WhatsApp us</span>
            <span className="sm:hidden">Chat</span>
          </a>
        </div>
      </div>
    </header>
  );
}
