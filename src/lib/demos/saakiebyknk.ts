import { PREVIEW_PRICE, sellersPage } from '../pages';
import { fromShowcase } from './helpers';
import type { Demo } from './types';

const DIR = '/images/sellers';
const shop = fromShowcase(DIR, sellersPage.showcase.shopper);
const admin = fromShowcase(DIR, sellersPage.showcase.admin);
const stats = fromShowcase(DIR, sellersPage.showcase.analytics);

// The online store demo, told with real screens from Saakie (saakiebyknk.in), a saree store we
// built. For boutiques, saree and clothing shops, and anyone selling through Instagram or WhatsApp.
// Screenshot text, packages, steps and most answers come from sellersPage in pages.ts.
export const saakiebyknk: Demo = {
  slug: 'saakiebyknk',
  projectId: 'saakie',
  name: 'Online store',
  group: 'retail',
  audience: 'Boutiques, saree shops and Instagram sellers',
  useWhen: 'The owner takes orders in DMs or on WhatsApp, and checks payment screenshots.',
  cardLine: 'Your own store: customers pick, pay and give their address without messaging you.',

  promise: 'Stop taking orders in DMs. Get your own online store.',
  intro:
    'Your customer taps your link, chooses a product and pays. You get the order with the address and the payment already confirmed. You keep selling on Instagram and WhatsApp; the store is the checkout behind them.',
  outcomes: ['No more "price please?" messages', 'Payment confirmed without screenshots', 'Your own customer list, in your hands'],
  cover: {
    frame: 'phone',
    images: [
      { src: `${DIR}/shop-home.jpg`, alt: 'Saakie store home page on a phone with a banner and new arrivals' },
      { src: `${DIR}/shop-product-buy.jpg`, alt: 'Product page with price, stock status and Buy Now button' },
      { src: `${DIR}/shop-checkout.jpg`, alt: 'Checkout with a delivery address and UPI, card and net banking' },
    ],
  },
  opener:
    'Ask to see their Instagram page or WhatsApp catalogue first, and scroll it with them. Ask how an order happens today, from the first message to the parcel leaving. Count the steps out loud.',

  pains: sellersPage.pains,
  discovery: [
    'When a customer likes a product, what do they have to do to buy it? How many messages is that?',
    'How do you know a payment has really come in?',
    'In your last sale or festive rush, did any orders get missed in the messages?',
    'If your Instagram account were blocked tomorrow, how would you reach your customers?',
  ],

  chapters: [
    {
      id: 'shoppers',
      label: 'Customers',
      who: 'What your customers see',
      frame: 'phone',
      ask: 'Which of your products would you put on the first page?',
      screens: [
        shop('shop-home.jpg', {
          quick: true,
          say: 'This is Saakie, a real saree store we built. Your store has your name, your colours and your photos. This is what opens when someone taps the link in your bio.',
        }),
        shop('shop-categories.jpg', {
          title: 'Customers go straight to what they want',
          say: 'On Instagram a buyer scrolls through everything you ever posted. Here they tap a category and see only that.',
        }),
        shop('shop-products.jpg', {
          title: 'Every product shows its price',
          quick: true,
          say: 'Count how many times you typed a price today. Here the price is on every product, so that question stops.',
        }),
        shop('shop-search.jpg', {
          title: 'Search answers before they ask you',
          say: 'They type "silk" and see every silk product with its price. That is one more message you do not have to answer.',
        }),
        shop('shop-product-buy.jpg', {
          title: 'Price, stock and a Buy button',
          quick: true,
          say: 'Is it available? The page says so. If they want it, they buy it now, at midnight if they like. Nobody waits for your reply.',
        }),
        shop('shop-cart.jpg', {
          say: 'The cart adds up the items and the shipping. "Only 1 left" is a gentle push to buy today.',
        }),
        shop('shop-checkout.jpg', {
          title: 'They pay by UPI, card or net banking',
          quick: true,
          say: 'The customer types their own address and pays. The payment is confirmed by the gateway, not by a screenshot. This one screen replaces most of your chat.',
        }),
        shop('shop-order.jpg', {
          title: 'Customers track their own order',
          say: 'You add the courier tracking number once. After that the customer checks here and does not message you to ask where the parcel is.',
        }),
      ],
    },
    {
      id: 'more',
      label: 'More for customers',
      who: 'More for your customers',
      frame: 'phone',
      screens: [
        shop('shop-filters.jpg', { say: 'A buyer with a budget sets it here and sees only what fits.' }),
        shop('shop-product-photo.jpg', {
          title: 'Your photos, sent once to everyone',
          say: 'The close-ups you send again and again on WhatsApp sit here for every buyer to see.',
        }),
        shop('shop-wishlist.jpg', { say: 'They save it today and come back for it on payday.' }),
        shop('shop-assistant.jpg', {
          title: 'An assistant that answers at midnight',
          say: 'This is part of Custom Store builds. It answers questions about your own products and suggests real items from your shop.',
        }),
      ],
    },
    {
      id: 'admin',
      label: 'You',
      who: 'What you manage',
      frame: 'laptop',
      ask: 'Who would add new products: you, or someone who helps you?',
      screens: [
        admin('admin-order.jpg', {
          title: 'Every order in one place',
          quick: true,
          say: 'Items, payment and address together. You move it from Confirmed to Shipped to Delivered. Nothing is lost between chats.',
        }),
        admin('admin-add-product.jpg', {
          say: 'New stock arrives. You upload the photos, type the price and the stock, and it is live. It is a form, like posting on Instagram.',
        }),
        admin('admin-products.jpg', {
          title: 'Your stock, always up to date',
          say: 'You see what is running low before you oversell. Hide a product in one click when it is finished.',
        }),
        admin('admin-customers.jpg', {
          title: 'Your own customer list',
          quick: true,
          say: 'This is the most valuable screen. On Instagram, your followers belong to Instagram. This list is yours: names, contacts and how often each one has bought.',
        }),
        admin('admin-dashboard.jpg', {
          say: 'Orders, revenue and low stock on one screen. The figures are blurred here because this is our client\'s real shop.',
        }),
        admin('admin-banners.jpg', {
          title: 'Change banners yourself for every festival',
          say: 'Diwali sale, wedding season, clearance. You put up the banner yourself, with a different one for phones.',
        }),
        admin('admin-settings.jpg', { title: 'Free shipping this week? One switch.', say: 'Small changes like this do not need a call to us.' }),
      ],
    },
    {
      id: 'visitors',
      label: 'Your visitors',
      who: 'Know your visitors',
      frame: 'laptop',
      ask: 'Where do you spend your marketing time today? How do you know it works?',
      screens: [
        stats('analytics-overview.jpg', {
          title: 'See how many people visit, day by day',
          say: 'Instagram shows you likes. This shows you how many people actually came to your shop. Numbers are blurred for our client\'s privacy.',
        }),
        stats('analytics-sources.jpg', {
          title: 'See which platform sends you buyers',
          quick: true,
          say: 'Instagram, Facebook or Google: you see which one brings visitors, so you put your effort and ad money there.',
        }),
        stats('analytics-pages.jpg', { title: 'See which products people open', say: 'The designs people keep opening are the ones to restock.' }),
        stats('analytics-cities.jpg', {
          title: 'See which cities your buyers are in',
          say: 'You see the cities your visitors come from, so you know where to aim your ads and offers.',
        }),
        stats('analytics-map-hours.jpg', { title: 'Know the best time to post', say: 'Post and go live at the hours when people are really browsing.' }),
        stats('analytics-devices.jpg', { title: 'Built for the phone, where your buyers are', say: 'You see how many visitors use a phone and how many a laptop. The shop is designed for the phone first.' }),
      ],
    },
  ],
  screensNote: `${sellersPage.showcase.intro} ${sellersPage.showcase.note}`,

  results: [
    { before: 'You answer the same price and size questions all day.', after: 'Price and stock are on every product page.' },
    { before: 'You confirm payments from UPI screenshots.', after: 'The payment gateway confirms each payment for you.' },
    { before: 'Orders get lost when messages pile up.', after: 'Every order arrives complete, with items, address and payment.' },
    { before: 'Your followers belong to Instagram.', after: 'Your customer list is yours, in your own admin panel.' },
    { before: 'You cannot tell which posts bring buyers.', after: 'You see where visitors come from, and from which cities.' },
  ],
  factIds: ['onlineShoppers', 'smallTownShoppers', 'sellOnline'],

  steps: sellersPage.steps,
  pricing: {
    title: 'Clear prices, no surprises',
    text: 'Pick the package that fits where your shop is today. You can move up later. You pay 50% to start and 50% before the store goes live.',
    plans: sellersPage.packages.map((pack) => ({
      name: pack.name,
      price: pack.pricePrefix ? `${pack.pricePrefix} ${pack.price}` : pack.price,
      bestFor: `${pack.bestFor}. ${pack.delivery}. ${pack.features[0]}.`,
    })),
    note: sellersPage.pricingNotes[2],
  },

  objections: [
    ...sellersPage.faqs.slice(0, 6),
    {
      q: 'I already sell on a marketplace. Why do I need my own store?',
      a: 'Keep the marketplace if it brings you orders. The difference is who owns the customer. On a marketplace the buyer belongs to the marketplace. In your own store you keep their name and contact, so you can bring them back for the next collection without paying for the same customer twice.',
    },
    {
      q: 'My customers want cash on delivery.',
      a: 'You can offer it. Every package supports online payment and COD. Prepaid parcels come back far less often: on one large courier network about 37% of COD orders were returned undelivered, against about 5% of prepaid ones (ClickPost, 2025-26). Keeping COD while nudging buyers to pay online is a sensible middle path.',
    },
  ],

  close: {
    title: 'See your own products in a store first.',
    text: `Send us your Instagram page on WhatsApp. For ${PREVIEW_PRICE}, we build a preview with a few of your products, so you see it before you decide.`,
    whatsappMessage: sellersPage.whatsappMessage,
  },
  live: { url: 'https://saakiebyknk.in', label: 'Open the live store' },
};
