import type { Demo } from '@/lib/demos/types';
import { SafeImage } from '@/components/ui/SafeImage';

// The picture beside a demo's headline: the finished product, shown before any explanation. One
// laptop screenshot in a browser frame, or up to three phone screens side by side.
export function DemoCover({ cover, priority = false }: { cover: NonNullable<Demo['cover']>; priority?: boolean }) {
  if (cover.frame === 'laptop') {
    const [image] = cover.images;
    return (
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/10">
        <div className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-stone" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone" />
        </div>
        <div className="relative bg-surface" style={{ aspectRatio: cover.aspect ?? '16 / 10' }}>
          <SafeImage src={image.src} alt={image.alt} fill priority={priority} sizes="(max-width: 1024px) 100vw, 560px" className="object-cover object-top" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end justify-center gap-3 sm:gap-4">
      {cover.images.slice(0, 3).map((image, i) => (
        // The middle phone stands a little taller, so the row reads as one picture.
        <div
          key={image.src}
          className={`w-[31%] max-w-[190px] rounded-[1.6rem] bg-[#1c1917] p-1.5 shadow-xl shadow-black/15 ring-1 ring-line ${i === 1 ? 'mb-6' : ''}`}
        >
          <div className="relative overflow-hidden rounded-[1.25rem] bg-surface" style={{ aspectRatio: cover.aspect ?? '750 / 1624' }}>
            <SafeImage src={image.src} alt={image.alt} fill priority={priority} sizes="(max-width: 640px) 31vw, 190px" className="object-cover object-top" />
          </div>
        </div>
      ))}
    </div>
  );
}
