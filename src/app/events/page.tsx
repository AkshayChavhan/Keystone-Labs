import type { Metadata } from 'next';
import Link from 'next/link';
import { INVITATIONS_URL } from '@/lib/pages';
import { SITE, whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export const metadata: Metadata = {
  title: 'Event invitations: coming soon',
  // Nothing to find here until invitations open.
  robots: { index: false },
};

// The invitations website (a separate project) shown on our own address, blurred until it opens.
// It covers the whole screen, navbar and contact bar included. To launch, remove the cover and `inert`.
export default function EventsPage() {
  return (
    <div className="fixed inset-0 z-[90] bg-canvas">
      <iframe src={INVITATIONS_URL} title="Digital invitations preview" inert className="h-full w-full border-0" />
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 px-6 text-center backdrop-blur-[6px]">
        <h1 className="font-display text-5xl font-semibold text-white sm:text-7xl">Coming soon</h1>
        <p className="mt-3 max-w-md text-lg text-white/90">Digital invitations for weddings and events.</p>
        <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <ButtonLink href={whatsappLink(`Hi ${SITE.name}, I'd like an invitation for my event.`)} external>
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp us
          </ButtonLink>
          <Link href="/" className="flex min-h-11 items-center justify-center rounded-xl bg-white px-5 font-semibold text-black">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
