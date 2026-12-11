// The shape of a sales demo (/demo/<slug>). Each demo is one file in this folder.
//
// House rules for demo copy:
// - Speak to the business owner, in their words. Benefit first, feature second.
// - One idea per screen. Keep a screen to about 30 words: a headline, the problem today, up to
//   three short points.
// - No invented clients, testimonials or numbers. A fact needs a named source (see facts.ts).
// - Prices appear only where the site already publishes them (Fast Menu plans, store packages).

import type { FactId } from './facts';

export type DemoFrame = 'phone' | 'laptop';

export interface DemoScreen {
  /** Path under public/, e.g. "/images/fast-menu/guest-menu-home.jpg". */
  image: string;
  /** Describes the screenshot for screen readers. */
  alt: string;
  /** The benefit, as a short headline. */
  title: string;
  /** The owner's problem this screen removes, in their words. Shown as "Today: ...". */
  today: string;
  /** Up to three short supporting points. */
  points: string[];
  /** Presenter note: what to say on this screen. Shown only with notes switched on. */
  say?: string;
  /** Small label beside the title, e.g. "Pro" for features that are not in every plan. */
  tag?: string;
  /** Part of the two-minute Quick tour. Aim for 4 to 6 quick screens per demo. */
  quick?: boolean;
  /** Width / height of the screenshot when it differs from the frame's default. */
  aspect?: `${number} / ${number}`;
}

/** One part of the walkthrough, told from one person's point of view. */
export interface DemoChapter {
  id: string;
  /** Tab label, e.g. "Guests". */
  label: string;
  /** Whose screen this is, e.g. "What your guests see". */
  who: string;
  frame: DemoFrame;
  /** Presenter note: a question to ask the customer before leaving this chapter. */
  ask?: string;
  screens: DemoScreen[];
}

export interface DemoFact {
  value: string;
  label: string;
  /** Publisher and year, e.g. "IAMAI and Kantar, 2025". */
  source: string;
  url: string;
}

export interface DemoPlan {
  name: string;
  price: string;
  /** e.g. "a year". Left out for one-time prices. */
  period?: string;
  bestFor: string;
}

export type DemoGroupId = 'food' | 'retail' | 'messaging' | 'property' | 'apps';

export interface Demo {
  /** URL of the demo: /demo/<slug>. */
  slug: string;
  /** The matching case study in content.ts (projects), for the cover and live link. */
  projectId: string;
  name: string;
  group: DemoGroupId;
  /** Who this demo is for, e.g. "Restaurants, cafés, bars and hotels". */
  audience: string;
  /** Hub card: when to open this demo, as a trigger the presenter can match in seconds. */
  useWhen: string;
  /** Hub card: the one-line outcome. */
  cardLine: string;

  /** The page headline: the outcome, in the owner's words. */
  promise: string;
  intro: string;
  /** Three short outcomes shown under the headline. */
  outcomes: string[];
  /** One laptop screenshot, or up to three phone screenshots, shown beside the headline. Left out when the product has no screens yet. */
  cover?: { frame: DemoFrame; images: { src: string; alt: string }[]; aspect?: `${number} / ${number}` };
  /** Presenter note: how to open the meeting. */
  opener: string;

  /** "Does this happen in your business?" The pains, in the owner's words. */
  pains: string[];
  /** Presenter note: questions to ask before showing anything. */
  discovery: string[];

  chapters: DemoChapter[];
  /** For a product with no screens yet: what it does, shown in place of the walkthrough. */
  features?: { title: string; description: string }[];
  /** Small print under the walkthrough: whose screens these are and what was hidden in them. */
  screensNote?: string;

  /** What changes, as before and after pairs. */
  results: { before: string; after: string }[];
  /** Two or three sourced facts that make the case for this product. Keys of FACTS in facts.ts. */
  factIds: FactId[];

  /** How the customer gets started. */
  steps: { title: string; description: string }[];
  pricing: { title: string; text: string; plans?: DemoPlan[]; note?: string };

  /** Questions owners ask, with honest answers. */
  objections: { q: string; a: string }[];

  close: { title: string; text: string; whatsappMessage: string };
  /** A live site or app the customer can open on their own phone. */
  live?: { url: string; label: string };
  /** e.g. "In development". Shown on the hub card and the page. */
  status?: string;
}
