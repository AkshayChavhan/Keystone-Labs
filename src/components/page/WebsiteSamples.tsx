'use client';

import { useState } from 'react';
import { websiteSamples } from '@/lib/pages';
import { WebsiteTabs } from '@/components/sections/WebsiteTabs';

// The website sample tabs (Restaurant, Clinic, Lawyer…) as a page section, without the home page's
// "Software & AI" tab.
export function WebsiteSamples() {
  const [tab, setTab] = useState(websiteSamples[0].id);
  return (
    <section id="designs" className="scroll-mt-20 border-t border-line py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <WebsiteTabs kinds={websiteSamples} tab={tab} onTab={setTab} withSoftware={false} />
      </div>
    </section>
  );
}
