import type { ShowcaseItem } from '../pages';
import type { DemoScreen } from './types';

// Fast Menu and the online store already describe every screenshot in pages.ts, for their public
// pages. The demos reuse that text, so a screenshot is described in one place only. `extra` adds
// what a demo needs on top: a benefit headline, the presenter's line, the Quick tour flag.
export function fromShowcase(imageDir: string, items: ShowcaseItem[]) {
  const byImage = new Map(items.map((item) => [item.image, item]));
  return (image: string, extra: Partial<DemoScreen> = {}): DemoScreen => {
    const item = byImage.get(image);
    if (!item) throw new Error(`No showcase item for "${image}" in ${imageDir}`);
    return {
      image: `${imageDir}/${item.image}`,
      alt: item.alt,
      title: item.title,
      today: item.solves,
      points: item.points.slice(0, 3),
      // "Highlight" is a layout hint on the public pages, not a plan name.
      tag: item.featured ? undefined : item.tag,
      ...extra,
    };
  };
}
