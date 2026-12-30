import type { Metadata } from 'next';
import { INVITATIONS_URL } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'Event invitations',
  // The words are on the invitations website itself, so there is nothing here to index.
  robots: { index: false },
};

// The invitations website (a separate project) shown on our own address.
// It covers the whole screen, navbar and contact bar included.
export default function EventsPage() {
  return (
    <div className="fixed inset-0 z-[90] bg-canvas">
      {/* clipboard-write lets its "Copy link" button work from inside the frame. */}
      <iframe src={INVITATIONS_URL} title="Digital invitations" allow="clipboard-write" className="h-full w-full border-0" />
    </div>
  );
}
