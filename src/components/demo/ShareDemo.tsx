'use client';

import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

// The leave-behind: after the meeting the customer keeps the demo, to look at again or to show a
// partner or family member who was not in the room. WhatsApp opens with the link ready to send to
// the customer's own number; "Copy link" is for anything else.
export function ShareDemo({ url, name }: { url: string; name: string }) {
  const [copied, setCopied] = useState(false);
  const text = `Here is the ${name} demo we looked at together: ${url}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be refused; the WhatsApp button still works.
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-card px-5 font-semibold text-ink transition-[border-color,scale] duration-150 ease-out hover:border-ink/40 active:scale-[0.97]"
      >
        <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
        Send this demo on WhatsApp
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-card px-5 font-semibold text-ink transition-[border-color,scale] duration-150 ease-out hover:border-ink/40 active:scale-[0.97]"
      >
        {copied ? <Check className="h-[18px] w-[18px] text-teal" aria-hidden="true" /> : <Link2 className="h-[18px] w-[18px]" aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
      </button>
    </div>
  );
}
