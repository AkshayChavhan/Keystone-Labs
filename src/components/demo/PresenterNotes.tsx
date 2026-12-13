'use client';

import type { ReactNode } from 'react';
import { MessageSquareText } from 'lucide-react';
import { usePresenterNotes } from './presenter';

/** The switch that shows or hides every presenter note on the page. */
export function PresenterNotesToggle({ className = '' }: { className?: string }) {
  const [on, setOn] = usePresenterNotes();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setOn(!on)}
      title="Shows what to say on each screen. Turn off before handing the device to the customer."
      className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition-[background-color,border-color,color,scale] duration-150 ease-out active:scale-[0.97] ${
        on ? 'border-teal bg-teal-soft text-teal' : 'border-line bg-card text-body hover:border-ink/40'
      } ${className}`}
    >
      <MessageSquareText className="h-4 w-4" aria-hidden="true" />
      <span>
        Notes<span className="sr-only"> for the presenter</span> {on ? 'on' : 'off'}
      </span>
    </button>
  );
}

/** A "what to say" block. Rendered only while presenter notes are switched on. */
export function PresenterNote({
  label = 'Say',
  children,
  className = '',
}: {
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  const [on] = usePresenterNotes();
  if (!on) return null;
  return (
    <aside className={`rounded-2xl border border-dashed border-teal/60 bg-teal-soft px-4 py-3 text-[0.95rem] leading-relaxed text-body ${className}`}>
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal">{label}</p>
      {children}
    </aside>
  );
}
