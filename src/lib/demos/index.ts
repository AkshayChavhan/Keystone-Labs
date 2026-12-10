import { aiAmbassador } from './ai-ambassador';
import { ai2story } from './ai2story';
import { buddies } from './buddies';
import { builtEnvironment } from './built-environment';
import { captainKiddo } from './captain-kiddo';
import { excellidraw } from './excellidraw';
import { fastmenu } from './fastmenu';
import { msg2ai } from './msg2ai';
import { saakiebyknk } from './saakiebyknk';
import type { Demo, DemoGroupId } from './types';
import { waCampaigns } from './wa-campaigns';

// The sales demos: /demo lists them, /demo/<slug> shows one. To add a demo, write a file in this
// folder (types.ts explains every field) and add it to `demos` below. The order here is the order
// on the hub, within each group.
export const DEMO_PATH = '/demo';

export const demos: Demo[] = [
  fastmenu,
  aiAmbassador,
  saakiebyknk,
  waCampaigns,
  msg2ai,
  builtEnvironment,
  captainKiddo,
  ai2story,
  excellidraw,
  buddies,
];

export interface DemoGroup {
  id: DemoGroupId;
  /** Who the customer is. The presenter picks by this. */
  title: string;
  description: string;
}

// The hub is organised by who you are meeting, not by product.
export const demoGroups: DemoGroup[] = [
  { id: 'food', title: 'Restaurants, cafés and hotels', description: 'For anyone who serves guests.' },
  { id: 'retail', title: 'Shops, boutiques and online sellers', description: 'For anyone who sells products.' },
  { id: 'messaging', title: 'Any business with a customer list', description: 'Clinics, salons, classes and shops that want customers to come back.' },
  { id: 'property', title: 'Builders, architects and interior designers', description: 'For anyone who sells space.' },
  { id: 'apps', title: 'Schools, classes, creators and custom ideas', description: 'Apps we have built, to show what we can build for you.' },
];

export const getDemo = (slug: string) => demos.find((demo) => demo.slug === slug);

export const groupOf = (demo: Demo) => demoGroups.find((group) => group.id === demo.group) ?? demoGroups[0];

// What every customer can count on, whichever product they choose. Each line repeats a promise
// already made on the public site; do not add one the studio has not made.
export const assurances = [
  { title: 'A real person in Pune', description: 'You deal with a person you can call or WhatsApp. For Pune businesses, we can meet in person.' },
  { title: 'See it before you decide', description: 'You see the product working, and a clear scope and price, before any work starts.' },
  { title: 'We set it up with you', description: 'You do not need to be technical. We set things up and show you how to run them.' },
  { title: 'We stay after launch', description: 'We remain available for fixes and improvements once you are live.' },
];

// The case for being online, for any small business. Used on the hub.
export const whyOnline = {
  title: 'Why does a small business need to be online?',
  intro: 'Not because it is modern. Because that is where your customers already are, and where they already pay.',
  reasons: [
    {
      title: 'Your customers are already there',
      description: 'They are on their phones before they step out. If they cannot find you there, they find someone else.',
    },
    {
      title: 'They already pay with their phones',
      description: 'A customer who pays you by UPI is ready to look, choose and order on a phone too.',
    },
    {
      title: 'It saves your time',
      description: 'Prices, timings and stock answer themselves. You stop repeating the same replies all day.',
    },
    {
      title: 'Your customers stay yours',
      description: 'With your own page or store, the customer list belongs to you, not to an app that can change its rules.',
    },
    {
      title: 'New customers can find you',
      description: 'Regulars know you already. Being online is how people who have never heard of you find you.',
    },
  ],
  factIds: ['internetUsers', 'upiShare', 'onlineShoppers', 'smallTownShoppers', 'whatsappUse', 'sellOnline'],
} as const;

// How to run a demo. Shown on the hub for the person presenting. Drawn from the research summary
// in reports/ (demo-method studies and field-sales practice for Indian small businesses).
export const presenterGuide = [
  {
    title: 'Ask before you show',
    description: 'Spend the first two minutes on their business. Turn Notes on: each demo lists questions to ask. Use their answers as your examples.',
  },
  {
    title: 'Show the result first',
    description: 'Open with the finished thing the customer would get, then explain how. Do not start with who we are.',
  },
  {
    title: 'One screen, one point',
    description: 'Say the headline in your own words and move on. Do not read the screen aloud, and do not show every screen.',
  },
  {
    title: 'Stop and ask, every minute',
    description: 'Never talk for more than about a minute without a question. Each chapter ends with one to ask.',
  },
  {
    title: 'Skip what they do not need',
    description: 'Use the chapter tabs to jump to the part this customer cares about. Quick tour is the two-minute version.',
  },
  {
    title: 'Speak their language',
    description: 'The page is in simple English. Talk in Hindi, Marathi or whatever the owner is comfortable in, and use rupees and their own products as examples.',
  },
  {
    title: 'Promise only what is on the page',
    description: 'Every number here has a source. Do not add figures of your own or promise results we cannot guarantee.',
  },
  {
    title: 'End with one next step',
    description: 'Agree what happens next, then send the demo to their WhatsApp so they can show a partner or family member.',
  },
  {
    title: 'Before the meeting',
    description: 'Open the demo once on your device so the screens are loaded. Turn Notes off before you hand the device to the customer.',
  },
];
