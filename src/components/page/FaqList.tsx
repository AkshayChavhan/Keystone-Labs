import { Plus } from '@phosphor-icons/react/ssr';
import type { FAQ } from '@/lib/pages';
import { faqJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

// Questions as native <details>, so they work without JavaScript and every answer stays in the
// HTML for search engines. Also emits FAQPage data.
export function FaqList({ faqs, title = 'Frequently asked questions' }: { faqs: FAQ[]; title?: string }) {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="faq-heading">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 id="faq-heading" className="mb-8 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg">{faq.q}</h3>
                <Plus className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
