import { fastMenuPage } from '../pages';
import { SITE } from '../site';
import { fromShowcase } from './helpers';
import type { Demo } from './types';

const DIR = '/images/fast-menu';
const starter = fastMenuPage.plans.items[0];
const guest = fromShowcase(DIR, fastMenuPage.showcase.guest);
const waiter = fromShowcase(DIR, fastMenuPage.showcase.waiter);
const owner = fromShowcase(DIR, fastMenuPage.showcase.owner);

// Fast Menu, for restaurant, café, bar and hotel owners. Screenshot text comes from
// fastMenuPage.showcase in pages.ts; the headlines and presenter lines here are written for a
// face-to-face demo. Plans and prices also come from pages.ts, so they are edited in one place.
export const fastmenu: Demo = {
  slug: 'fastmenu',
  projectId: 'fast-menu',
  name: 'Fast Menu',
  group: 'food',
  audience: 'Restaurants, cafés, bars and hotels',
  useWhen: 'The owner reprints menus, or guests wait to order.',
  cardLine: 'A QR menu guests open with one scan, and you change from your phone.',

  promise: 'Change your menu in seconds. Never reprint it again.',
  intro:
    'Guests scan a QR code on the table and see your menu with photos and prices. No app to download. You change a price or mark a dish sold out from your phone, and every table sees it at once.',
  outcomes: ['No more menu reprints', 'Guests order without waiting', 'You know what sells, and when'],
  cover: {
    frame: 'phone',
    images: [
      { src: `${DIR}/guest-menu-home.jpg`, alt: 'A restaurant menu open on a phone after scanning a QR code' },
      { src: `${DIR}/guest-dishes.jpg`, alt: 'Dishes with large photos, prices and Add buttons' },
      { src: `${DIR}/guest-order-status.jpg`, alt: 'Order status screen showing the order has gone to the kitchen' },
    ],
  },
  opener:
    'Start with their menu card, not with the product. Pick it up and ask when it was last reprinted and what changed. Let them tell you the cost and the trouble before you show a single screen.',

  pains: [
    'You reprint the menu every time a price changes.',
    'Guests order a dish that finished an hour ago.',
    'Guests wait for a menu card, then wait again to order.',
    'Orders are written on a pad and typed in again at the counter.',
    'A second round gets missed on the bill.',
    'You only know what sold by counting at night.',
  ],
  discovery: [
    'How often do your prices or dishes change? What did the last reprint cost, and how long did it take?',
    'On a busy evening, how long does a guest wait before someone takes the order?',
    'Which dish made you the most money last week? How do you know?',
  ],

  chapters: [
    {
      id: 'guests',
      label: 'Guests',
      who: 'What your guests see',
      frame: 'phone',
      ask: 'Would your guests be comfortable with this? Most already scan a QR code to pay.',
      screens: [
        guest('guest-menu-home.jpg', {
          title: 'Your menu opens with one scan',
          quick: true,
          say: 'This is what a guest sees ten seconds after sitting down. They used the phone camera, the same way they scan to pay. Nothing was installed.',
        }),
        guest('guest-search-filter.jpg', {
          title: 'Guests find their dish in seconds',
          say: 'A family with one vegetarian taps Vegetarian and sees only those dishes. Nobody has to call the waiter to ask.',
        }),
        guest('guest-dishes.jpg', {
          title: 'Photos sell the dish for you',
          quick: true,
          say: 'People order what they can see. And look at the price: when you change it, this changes. No sticker over the old price.',
        }),
        guest('guest-addons.jpg', {
          title: 'Add-ons raise the bill',
          say: 'Add chicken, a larger size, a drink with it. The menu offers it on every order, even when your staff are too busy to ask.',
        }),
        guest('guest-cart.jpg', {
          title: 'Guests order without waiting for a waiter',
          quick: true,
          say: 'This is the Pro plan. The guest places the order and shows a code; your waiter confirms it. You stay in control of what reaches the kitchen.',
        }),
        guest('guest-order-status.jpg', {
          title: 'They can see the order has gone in',
          say: 'The guest sees the order is confirmed and the running total. They can order a second round the same way.',
        }),
      ],
    },
    {
      id: 'waiters',
      label: 'Waiters',
      who: 'What your waiters use',
      frame: 'phone',
      ask: 'How do orders reach your kitchen today? Where do mistakes happen?',
      screens: [
        waiter('waiter-home.jpg', {
          title: 'Orders are written once, not twice',
          say: 'The waiter works on their own phone. They scan the guest\'s code to confirm, or take the order themselves. No pad, no retyping at the counter.',
        }),
        waiter('waiter-tables.jpg', {
          title: 'Every table at a glance',
          say: 'Free tables and occupied tables are easy to tell apart, and an occupied table shows its running bill. A new waiter understands this on the first day.',
        }),
        waiter('waiter-bill.jpg', {
          title: 'Nothing is missed on the bill',
          say: 'Every round goes on the same bill for that table. The second plate of starters does not get forgotten.',
        }),
      ],
    },
    {
      id: 'owner',
      label: 'You',
      who: 'What you manage',
      frame: 'laptop',
      ask: 'If you could change one thing on your menu right now, from your phone, what would it be?',
      screens: [
        owner('owner-menu.jpg', {
          title: 'Change a price in seconds. No reprint.',
          quick: true,
          say: 'This is the screen owners ask about most. Change the price here and every table sees it. Switch a dish off when it finishes, and nobody can order it.',
        }),
        owner('owner-overview.jpg', {
          title: 'Run the venue from your phone',
          say: 'Kitchen overloaded? Pause orders with a message for guests. You do not have to be on the floor to do it.',
        }),
        owner('owner-dish.jpg', {
          title: 'Every dish carries its allergens and diet tags',
          say: 'You fill this in once. After that the menu answers "does this have nuts?" correctly every time.',
        }),
        owner('owner-kitchen.jpg', {
          title: 'The kitchen sees every order clearly',
          say: 'A screen in the kitchen replaces handwritten tickets. Each order shows its table. The cook marks it started and ready.',
        }),
        owner('owner-billing.jpg', {
          title: 'Bills are ready at the counter',
          quick: true,
          say: 'The cashier sees every open table and what it owes. One tap marks it paid. At closing time you see the day\'s takings.',
        }),
        owner('owner-insights.jpg', {
          title: 'Know what sells, and when you are busy',
          quick: true,
          say: 'Best sellers, busiest hours, and the dishes nobody ordered in a month. That last list tells you what to take off the menu.',
        }),
      ],
    },
    {
      id: 'setup',
      label: 'Setting up',
      who: 'Setting up your venue',
      frame: 'laptop',
      ask: 'How many tables do you have, and how many people would need a login?',
      screens: [
        owner('owner-table-cards.jpg', {
          title: 'QR cards for every table, ready to print',
          say: 'You do not need a designer. Each table gets its own card, so an order arrives with the table number already on it.',
        }),
        owner('owner-tables.jpg', {
          title: 'Your floor, your way',
          say: 'Add tables in one go. Rename one or switch it off when the layout changes. The printed cards keep working.',
        }),
        owner('owner-schedules.jpg', {
          title: 'Breakfast and happy hour switch on by themselves',
          say: 'Set the hours once. Breakfast disappears from the menu at eleven without anyone remembering to do it.',
        }),
        owner('owner-staff.jpg', {
          title: 'A login for each person',
          say: 'The waiter sees tables, the cook sees the kitchen, the cashier sees bills. When someone leaves, you switch their login off.',
        }),
      ],
    },
  ],
  screensNote: `${fastMenuPage.showcase.intro} ${fastMenuPage.showcase.note}`,

  results: [
    { before: 'Every price change means a reprint.', after: 'Change it on your phone. Every table sees it at once.' },
    { before: 'Guests order dishes that have finished.', after: 'Sold-out dishes are marked the moment you switch them off.' },
    { before: 'Guests wait for a menu, then wait to order.', after: 'They scan, choose and order from the table.' },
    { before: 'Orders are written on a pad and typed again.', after: 'One order goes from table to kitchen to bill.' },
    { before: 'You guess what sells.', after: 'Best sellers and busiest hours are on your screen.' },
  ],
  factIds: ['upiMonthly', 'internetUsers', 'indianLanguages'],

  steps: [
    { title: 'Start the free trial', description: 'Everything in Pro, free for 15 days. No payment to begin.' },
    { title: 'Put your menu in', description: 'Add dishes, photos and prices yourself, or send us your menu and we set it up.' },
    { title: 'Print your QR cards', description: 'Table tents, stickers and window decals come ready to print.' },
    { title: 'Guests scan', description: 'Guests open your menu on their own phones, in their own language.' },
  ],
  pricing: {
    title: 'Two simple plans',
    text: fastMenuPage.plans.trial,
    plans: fastMenuPage.plans.items.map((plan) => ({
      name: plan.name,
      price: plan.price,
      period: plan.period,
      bestFor: plan.bestFor,
    })),
    note: 'Starter works out to about ₹17 a day.',
  },

  objections: [
    {
      q: 'My guests are not comfortable with phones.',
      a: 'They already scan a QR code to pay by UPI. This is the same scan with the phone camera, and there is no app to install. You can keep a few printed menus for guests who prefer them.',
    },
    {
      q: 'I am not good with technology. Who sets it up?',
      a: 'If you can use WhatsApp, you can change a price here. Send us your menu and we set it up with you. After that you change prices and dishes yourself, from your phone.',
    },
    {
      q: 'Do I have to let guests order from the table?',
      a: 'No. The Starter plan is the menu only: guests scan, read and order from the waiter as usual. Ordering from the table, the waiter app and the kitchen screen are part of Pro.',
    },
    {
      q: 'Does it need the internet?',
      a: 'Yes. The menu is a light web page that opens in the phone\'s browser, on the guest\'s mobile data or your Wi-Fi.',
    },
    {
      q: 'What does it cost?',
      a: `The Starter plan is ${starter.price} ${starter.period}. You can try everything in Pro free for 15 days before you pay.`,
    },
    {
      q: 'Is my restaurant\'s data safe?',
      a: 'Yes. Each restaurant\'s menu, orders and staff are kept separate, so no other venue can see them.',
    },
  ],

  close: {
    title: 'Try it in your own restaurant for 15 days.',
    text: 'Message us on WhatsApp with a photo of your menu. We set it up, and you see it working on your own tables before you pay anything.',
    whatsappMessage: `Hi ${SITE.name}, I saw the Fast Menu demo and would like to try it for my restaurant.`,
  },
  live: { url: SITE.fastMenu.demoUrl, label: 'Open the live demo' },
};
