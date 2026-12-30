// Copy for the landing pages built for search: one page per service, the Fast Menu product page and
// the Pune page. Each page targets the searches people actually type ("website developer Pune",
// "QR menu for restaurants", ...) and answers their questions in an FAQ.
// House rules: no invented clients or numbers, no promises the studio hasn't made, and plain words
// a shop owner understands (spell out an acronym, or put it in brackets after the plain name).
// Prices appear only for the fixed-price offers: Fast Menu plans, the Instagram sellers packages and the
// starting price of a business website.
// Change them in `fastMenuPage.plans` and `sellersPage` below; the home page reads them from there.

import { SITE, WORK_PATH, whatsappLink } from './site';
import { fastMenuVideo } from './content';

export interface FAQ {
  q: string;
  a: string;
}

// What a preview of the customer's own website or store costs, before they decide on the full one.
export const PREVIEW_PRICE = '₹1,000';
/** Starting price of a website for a business (restaurant, clinic, shop…). */
export const WEBSITE_PRICE = '₹4,000';

export interface ServicePage {
  slug: string;
  /** <title>; the layout appends " | <brand>". Aim for under ~60 characters in total. */
  metaTitle: string;
  /** Search-result snippet, ~150–160 characters. */
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  idealFor: string[];
  includes: { title: string; description: string }[];
  /** Case studies shown on the page (ids from content.ts projects). */
  projectIds: string[];
  faqs: FAQ[];
  /** Shows the website sample tabs (Restaurant, Clinic, Lawyer…) under the heading. */
  websiteSamples?: boolean;
}

export const servicePages: ServicePage[] = [
  {
    slug: 'business-websites',
    metaTitle: 'Business Website Development in Pune',
    metaDescription:
      'Fast, mobile-first business websites for restaurants, builders, shops and consultants in Pune and across India, built to show on Google and bring enquiries.',
    eyebrow: 'Business websites',
    h1: 'Business website design & development that brings in enquiries',
    intro:
      'Your website is often the first place a customer meets your business. We design and build fast, mobile-first websites for restaurants, builders, shops, consultants and service businesses in Pune, across India and abroad, set up to show on Google and turn visitors into calls, WhatsApp messages and form enquiries.',
    idealFor: [
      'Restaurants, cafés and hotels',
      'Builders, architects and interior designers',
      'Retail shops and local brands',
      'Consultants and professional services',
      'Schools and trainers',
    ],
    includes: [
      {
        title: 'Design made for your brand',
        description: 'Not a recycled template. A design that fits your business and looks right on every phone, tablet and laptop.',
      },
      {
        title: 'Built for speed',
        description: 'Pages that open quickly, even on slow mobile data. Visitors stay longer, and Google notices.',
      },
      {
        title: 'Set up for Google',
        description:
          'Clear page titles and descriptions, a list of your pages for Google, and Google Search Console connected, so Google understands what you offer.',
      },
      {
        title: 'Enquiries that reach you',
        description: 'Contact forms, click-to-call and WhatsApp buttons, with every enquiry delivered to your inbox or phone.',
      },
      {
        title: 'Easy updates',
        description: 'Simple editing for text, photos and menus if your team wants it, or send changes to us.',
      },
      {
        title: 'Launch and after',
        description: 'Domain, hosting and analytics set up for launch, and support when you need changes later.',
      },
    ],
    projectIds: ['built-environment', 'ai-ambassador', 'wa-campaigns'],
    websiteSamples: true,
    faqs: [
      {
        q: 'How long does it take to build a business website?',
        a: 'It depends on the number of pages and features: a simple brochure site is much quicker than one with bookings or a store. After a short call we send a scope with a clear timeline before any work starts.',
      },
      {
        q: 'How much does a business website cost?',
        a: `A website for your business starts from ${WEBSITE_PRICE}: one page with your services, photos, timings and contact buttons. More pages, bookings or a store cost more. Tell us what you need and you get a fixed price before any work starts.`,
      },
      {
        q: 'Will my website show up on Google?',
        a: 'Every site is built with Google in mind: fast pages, clear titles and descriptions, and a list of your pages that Google can read. We also help you set up Google Search Console and your Google Business Profile, so you show on Google Maps. How high you rank also depends on competition and time, so we will tell you honestly what to expect.',
      },
      {
        q: 'Can I update the website myself?',
        a: 'Yes. We can set up simple editing for text, images and menus, or you can send changes to us.',
      },
      {
        q: 'Do you redesign existing websites?',
        a: 'Yes. We can rebuild a slow or outdated site so it is fast and looks right on phones, and point your old page addresses to the new ones so you keep the visitors Google already sends you.',
      },
      {
        q: 'Do you work with businesses outside Pune?',
        a: 'Yes. We are based in Pune and work with clients across India and abroad over video calls, WhatsApp and email.',
      },
    ],
  },
  {
    slug: 'google-search',
    metaTitle: 'Get Found on Google Search and Maps in Pune',
    metaDescription:
      'Show up on Google Search and Google Maps when people nearby look for what you sell. Google listing, Business Profile, reviews and a website Google can read.',
    eyebrow: 'Get found on Google',
    h1: 'Get found on Google when customers near you search',
    intro:
      'When someone types "veg thali near me" or "clinic in Baner", Google shows a few businesses first. We set your business up so Google knows you exist, understands what you offer and where you are, and can show you in those results and on Google Maps. More people find you, call you and walk in.',
    idealFor: [
      'Restaurants, cafés and sweet shops',
      'Clinics, salons and garages',
      'Lawyers, tutors and other local services',
      'Shops and brands with a new website',
      'Businesses that do not show on Google yet',
    ],
    includes: [
      {
        title: 'Listed on Google',
        description:
          'We tell Google about every page of your website, so it adds them to its search results (this is called indexing), and fix anything that stops a page from showing.',
      },
      {
        title: 'On Google Maps',
        description:
          'Your free Google Business Profile set up or cleaned up: name, address, timings, phone, photos and a Directions button, so you show when people search nearby.',
      },
      {
        title: 'The words customers search',
        description:
          'Your pages use the words people actually type, like "birthday cake in Wakad", so Google matches you to those searches.',
      },
      {
        title: 'A good first look in results',
        description:
          'A clear title and a short description for every page, plus your timings, prices and reviews where Google can show them under your name.',
      },
      {
        title: 'More reviews',
        description:
          'A short link and a QR code for your counter, so happy customers can leave a Google review in a few seconds. Good reviews help you show higher.',
      },
      {
        title: 'See who found you',
        description:
          'Google Search Console connected, so you can see how many people found you on Google and what they searched for.',
      },
    ],
    projectIds: ['fast-menu', 'saakie', 'built-environment'],
    faqs: [
      {
        q: 'How soon will my business show on Google?',
        a: 'Google usually lists a new page within a few days to a few weeks once we tell it about the page. Climbing higher in the results takes longer and depends on how many similar businesses are near you.',
      },
      {
        q: 'Can you get me the first result on Google?',
        a: 'No one can honestly promise that, because Google decides the order. What we do is fix everything Google looks at, so you have the best chance of showing near the top.',
      },
      {
        q: 'Do I need a website to show on Google?',
        a: 'Your Google Maps listing works without one. A website gives Google much more to show, though, and it is where people check your menu, prices or services before they call.',
      },
      {
        q: 'Is this included with my website?',
        a: 'The basics come with every website we build: Google is told about your pages and Search Console is connected. If you already have a website, we can set up your Google listing on its own.',
      },
    ],
  },
  {
    slug: 'saas-development',
    metaTitle: 'SaaS & Custom Web App Development Company',
    metaDescription:
      'Custom software, SaaS platforms, dashboards and web apps built end to end: staff logins, payments, admin panels and reports, shaped around how you work.',
    eyebrow: 'Software for your business',
    h1: 'Custom software & web apps for your business, from idea to launch',
    intro:
      'Has your business outgrown spreadsheets, paper registers or WhatsApp groups? We build software around how you already work: bookings, billing, staff and stock, a portal for your customers, or a dashboard that shows how the business is doing. Have an idea for an app people pay for monthly (often called SaaS)? We build that too, from the first version to launch. We run our own, Fast Menu, so we know what it takes after launch.',
    idealFor: [
      'Founders building the first version of their app (MVP)',
      'Businesses replacing spreadsheets and manual work',
      'Agencies that need a development partner',
      'Teams adding a customer portal or dashboard',
    ],
    includes: [
      {
        title: 'Product scoping',
        description: 'We help decide what to build first, so the first version is useful, affordable and quick to launch.',
      },
      {
        title: 'Many customers, one system',
        description: "One system serving many customers or branches, with each one's data kept separate and private.",
      },
      {
        title: 'Sign-in, roles and permissions',
        description: 'Owner, admin, staff and customer access, each seeing only what they should.',
      },
      {
        title: 'Payments and subscriptions',
        description: 'One-time payments, monthly subscriptions and invoices, by UPI, card or net banking (Razorpay and Stripe).',
      },
      {
        title: 'Admin dashboards and analytics',
        description: 'The tools to run the business: users, orders, content and reports in one place.',
      },
      {
        title: 'Connected to your other tools',
        description: 'WhatsApp, SMS, email and the software you already use, linked so information moves on its own.',
      },
    ],
    projectIds: ['fast-menu', 'msg2ai', 'wa-campaigns', 'ai-ambassador'],
    faqs: [
      {
        q: 'Can you build a small first version and grow it later?',
        a: 'Yes, and we usually recommend it. We plan the first version around what your users need most, on a foundation that can grow into the full product.',
      },
      {
        q: 'Which technologies do you use?',
        a: 'Mostly Next.js, React and TypeScript, with Node.js on the server and PostgreSQL, Supabase or MongoDB for data, deployed on modern cloud platforms. We choose based on your product, not habit.',
      },
      {
        q: 'Can you take over an existing app?',
        a: 'Often, yes. We first look through the existing app and its code, then suggest fixes, improvements or a rebuild where it makes sense.',
      },
      {
        q: 'How do you keep customer data secure?',
        a: "Each customer's data is kept separate, each person sees only what their role allows, and we follow standard practice: encrypted connections, secure logins and regular updates. In Fast Menu, for example, no restaurant can see another restaurant's menu, orders or sales.",
      },
      {
        q: 'Do you support the product after launch?',
        a: 'Yes. We offer maintenance and ongoing improvements after launch, so the product keeps working as you grow.',
      },
    ],
  },
  {
    slug: 'ai-integration',
    metaTitle: 'AI Chatbot & AI Integration Services',
    metaDescription:
      'AI chatbots that answer your customers on WhatsApp and your website from your own information, plus automation for repetitive work. Accurate and affordable.',
    eyebrow: 'AI integration',
    h1: 'AI chatbots & AI integration that actually help your business',
    intro:
      'AI is useful when it saves you time or answers customers faster. We build assistants that reply to customers on WhatsApp or your website from your own prices, policies and information, and we automate repetitive work such as summaries and draft replies. We pick the AI service that suits each job (OpenAI, Claude, Gemini or Groq) and keep the monthly running cost low.',
    idealFor: [
      'Businesses answering the same customer questions every day',
      'Apps and software adding AI features',
      'Teams with large document libraries or knowledge bases',
      'Hospitality and service businesses that want replies around the clock',
    ],
    includes: [
      {
        title: 'AI assistants and chatbots',
        description: 'Answer customer questions on WhatsApp, SMS or your website, with a clean handover to a person when needed.',
      },
      {
        title: 'Answers from your own information',
        description: 'Customers or staff ask questions and get answers drawn from your own manuals, policies and data.',
      },
      {
        title: 'The right AI for each job',
        description: 'OpenAI, Claude, Gemini or Groq, each used where it works best, with a backup if one stops working.',
      },
      {
        title: 'Predictable running costs',
        description: 'Set up to use as little paid AI as possible, so the monthly bill stays small and predictable.',
      },
      {
        title: 'Automation',
        description: 'Summaries, classification, draft replies and other repetitive work handled automatically.',
      },
      {
        title: 'Careful rollout',
        description: 'Testing against real questions, limits on what the assistant may answer, and monitoring after launch.',
      },
    ],
    projectIds: ['msg2ai', 'ai-ambassador', 'ai2story'],
    faqs: [
      {
        q: 'Which AI services do you work with?',
        a: 'OpenAI (GPT), Anthropic Claude, Google Gemini and Groq. We often combine them, choosing per task for quality, speed and cost.',
      },
      {
        q: 'Can an AI chatbot reply to customers on WhatsApp?',
        a: "Yes. We connect the assistant to WhatsApp's official service for businesses, so customers can chat where they already are.",
      },
      {
        q: 'Will the chatbot make things up?',
        a: 'We reduce that risk by making it answer only from your own information, limiting what it is allowed to talk about, and testing it against real customer questions before launch. When it cannot answer, it hands over to your team.',
      },
      {
        q: 'How much does it cost to run an AI assistant?',
        a: 'It depends on how many conversations you have and which AI service it uses. We keep costs low from the start, by reusing answers, keeping questions short and using cheaper AI where it is good enough, and we estimate the monthly cost before you commit.',
      },
      {
        q: 'Can you add AI to our existing product?',
        a: 'Yes. AI can usually be added to an existing website or app by connecting it to an AI service, without rebuilding everything.',
      },
    ],
  },
  {
    slug: 'ecommerce-development',
    metaTitle: 'E-commerce Website Development with Razorpay',
    metaDescription:
      'Custom online stores with product catalogue, cart, checkout, Razorpay and Stripe payments, order tracking and an admin panel for stock and orders.',
    eyebrow: 'Online stores',
    h1: 'E-commerce website development for brands that want to sell online',
    intro:
      'Sell online from a store that fits your brand and the way you work. Customers browse your products, pay by UPI, card or net banking, and track their order. You get an admin panel to manage products, stock, orders and customers from your phone or laptop.',
    idealFor: [
      'Fashion, ethnic wear and lifestyle brands',
      'Local shops moving online',
      'Brands selling directly to customers, without a marketplace in between',
      'Businesses selling in India and abroad',
    ],
    includes: [
      {
        title: 'Product catalogue',
        description: 'Categories, filters, search, variants and fast-loading product photos.',
      },
      {
        title: 'Checkout and payments',
        description: 'Razorpay for UPI, cards and net banking in India; Stripe for international cards.',
      },
      {
        title: 'Order management',
        description: 'Order tracking for customers and an admin panel for your team.',
      },
      {
        title: 'Products and stock',
        description: "Add products, update stock and prices, and see what's selling.",
      },
      {
        title: 'Customer features',
        description: 'Accounts, wishlists, reviews and ratings.',
      },
      {
        title: 'Built to be found',
        description: 'Every product gets its own page that Google can list in search results.',
      },
    ],
    projectIds: ['saakie', 'captain-kiddo'],
    faqs: [
      {
        q: 'Why build a custom store instead of using Shopify?',
        a: 'Shopify suits many stores. A custom store makes sense when you need your own design or specific features, or when monthly app fees start adding up. We will tell you honestly which fits your business.',
      },
      {
        q: 'Which payment methods can customers use?',
        a: 'With Razorpay: UPI, cards, net banking and wallets in India. With Stripe: international cards. Many stores use both.',
      },
      {
        q: 'Can I manage products and orders myself?',
        a: 'Yes. Every store comes with an admin panel for products, stock, orders and customers.',
      },
      {
        q: 'Can you connect shipping and courier services?',
        a: 'Yes. We can connect a courier service, so orders reach them and tracking details reach your customer automatically.',
      },
      {
        q: 'Will my products show up on Google?',
        a: 'Every product gets its own page, with a clear title and description, so Google can understand it and show it in search results.',
      },
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find((page) => page.slug === slug);

export interface ShowcaseItem {
  /** File in public/images/sellers/. */
  image: string;
  /** Describes the screenshot for screen readers. */
  alt: string;
  title: string;
  /** The seller's problem this screen removes, in their words. */
  solves: string;
  points: string[];
  /** Small label on the card, e.g. for features that are not part of every package. */
  tag?: string;
  /** Shown first, full width, with an accent border. Use for the one or two features to lead with. */
  featured?: boolean;
}

export const FAST_MENU_PATH = '/fast-menu';

// Starter prices, named here because the FAQs quote them too.
const MENU_STARTER = { price: '₹2,000', period: 'a year' };
const STORE_STARTER_PRICE = '₹10,000';

export const fastMenuPage = {
  whatsappMessage: `Hi ${SITE.name}, I'm interested in Fast Menu for my restaurant.`,
  metaTitle: 'Fast Menu: QR Digital Menu for Restaurants, Cafés & Hotels',
  metaDescription:
    'QR digital menu for restaurants, cafés and hotels. Guests see photos and diet filters; owners change prices and sold-out dishes from their phone.',
  h1: 'Fast Menu: the QR digital menu for restaurants, cafés and hotels',
  intro:
    'Guests scan a QR code at the table and see a beautiful, always-current menu, with no app to download. You change prices, add dishes or mark something sold out from your phone, and the menu updates instantly. No reprints.',
  steps: [
    {
      title: 'Build your menu',
      description: 'Add categories and dishes with photos, prices, allergens and diet tags from the dashboard.',
    },
    {
      title: 'Print your QR codes',
      description: 'Download print-ready table tents, stickers and window decals from the QR studio.',
    },
    {
      title: 'Guests scan and browse',
      description: 'Diners open your menu on their own phone, in their language, with photos and filters.',
    },
  ],
  faqs: [
    {
      q: 'Do guests need to download an app?',
      a: 'No. Guests scan the QR code with their phone camera and the menu opens straight away in the browser.',
    },
    {
      q: 'Can I change prices or dishes myself?',
      a: 'Yes. Update prices, add dishes or mark a dish sold out from your phone or laptop, and the change shows on the menu immediately.',
    },
    {
      q: 'Does Fast Menu support multiple languages?',
      a: 'Yes. Menus can be shown in several languages, which helps with tourists and mixed audiences.',
    },
    {
      q: 'How do I get the QR codes?',
      a: 'The built-in QR studio creates print-ready table tents, sticker sheets and window decals for your venue.',
    },
    {
      q: "Is my restaurant's data private?",
      a: "Yes. Your menu, orders and sales are walled off, so no other restaurant can see them.",
    },
    {
      q: 'How much does Fast Menu cost?',
      a: `Starter is ${MENU_STARTER.price}, Pro is ₹5,000 and Enterprise is ₹9,999, each for a year. An extra staff login on Pro or Enterprise is ₹120 a month.`,
    },
  ] satisfies FAQ[],
  // Real Fast Menu screens, set up with the menu of Mayavi, a lounge bar in Pune. Phone screenshots
  // are what guests and waiters see; laptop screenshots are the owner's dashboard. Staff names and
  // emails in them are samples. Retake them if the product's design changes.
  showcase: {
    intro:
      'These are real Fast Menu screens, set up with the menu of Mayavi, a lounge bar in Pune. Your venue gets the same screens, with your own name, dishes and prices.',
    note: 'Staff names and email addresses are replaced with samples, and the orders shown are test orders. Features marked Pro are part of the Pro and Enterprise plans.',
    guest: [
      {
        image: 'guest-menu-home.jpg',
        alt: 'A restaurant menu open on a phone, with the venue name, a cover photo, a search box and category buttons',
        title: 'Your menu, one scan away',
        solves: 'Guests wait for a menu card, or get one that is torn and out of date.',
        points: ['Opens from a QR code, with no app to install', 'Your name, logo and cover photo', 'Light and dark mode'],
      },
      {
        image: 'guest-search-filter.jpg',
        alt: 'Menu with a search box, a Vegetarian filter and category buttons above the first dish',
        title: 'Search, filters and categories',
        solves: 'Guests flip through pages looking for the vegetarian options.',
        points: ['Search for any dish', 'Diet filters such as Vegetarian', 'Jump to a category in one tap'],
      },
      {
        image: 'guest-dishes.jpg',
        alt: 'Two dishes shown with large photos, descriptions, prices and Add buttons',
        title: 'Photos and clear prices',
        solves: 'Guests ask the waiter what a dish looks like.',
        points: ['Photo, description and price for every dish', 'Diet tags on each dish', 'Sold-out dishes are marked straight away'],
      },
      {
        image: 'guest-addons.jpg',
        alt: 'A dish opened with optional add-ons and their prices, a note box for the kitchen and a quantity picker',
        title: 'Add-ons and kitchen notes',
        solves: '"Less spicy, add chicken" gets lost between the table and the kitchen.',
        points: ['Add-ons and sizes with their prices', 'A note for the kitchen on any dish', 'Quantity picker'],
      },
      {
        image: 'guest-cart.jpg',
        alt: 'Order screen with one dish, a choice of Dine in or Parcel, a note box and a Place order button',
        title: 'Order from the table',
        solves: 'Guests wave for a waiter just to place an order.',
        points: ['Dine in or parcel', 'A note for the restaurant', 'The guest shows the order code and the waiter confirms it'],
        tag: 'Pro',
      },
      {
        image: 'guest-order-status.jpg',
        alt: 'Order status screen saying the order is confirmed for table 4 and has gone to the kitchen, with the total',
        title: 'Live order status',
        solves: '"Has my order gone in?"',
        points: ['Shows when the waiter has confirmed', 'Running total for the table', 'Order more at any time'],
        tag: 'Pro',
      },
    ] satisfies ShowcaseItem[],
    waiter: [
      {
        image: 'waiter-home.jpg',
        alt: 'Waiter app home screen with Scan an order and New order buttons and one open table',
        title: 'Waiter app',
        solves: 'Orders are scribbled on a pad and typed in again at the counter.',
        points: ['Scan a guest\'s order code to confirm it', 'Take a new order directly', 'See every open table and its bill'],
        tag: 'Pro',
      },
      {
        image: 'waiter-tables.jpg',
        alt: 'Table board showing which tables are free and one table with an open order and its amount',
        title: 'Live table board',
        solves: 'Nobody is sure which tables are free.',
        points: ['Free and occupied tables at a glance', 'Tap a free table to seat guests', 'The running bill on each table'],
        tag: 'Pro',
      },
      {
        image: 'waiter-bill.jpg',
        alt: 'A table\'s bill in the waiter app, listing its order and total, with an Add an order button',
        title: 'One bill per table',
        solves: 'Second rounds get missed on the bill.',
        points: ['Every order for the table on one bill', 'Add another order to the same bill', 'Settled at the counter'],
        tag: 'Pro',
      },
    ] satisfies ShowcaseItem[],
    owner: [
      {
        image: 'owner-menu.jpg',
        alt: 'Menu editor listing dishes with photos, prices, add-ons and an on-off switch for each dish',
        title: 'Change your menu in seconds',
        solves: 'Every price change means reprinting the menu.',
        points: [
          'Edit any dish, price or photo yourself',
          'Flip a dish off when it sells out, and every phone updates',
          'Group dishes into categories and reorder them',
          'No reprints, ever',
        ],
        tag: 'Highlight',
        featured: true,
      },
      {
        image: 'owner-overview.jpg',
        alt: 'Dashboard overview with counts of categories and dishes, a Menu is live switch and a Taking orders switch',
        title: 'Your venue at a glance',
        solves: 'You have to be on the floor to know what is going on.',
        points: ['Categories, dishes, featured and sold-out counts', 'Turn the whole menu on or off', 'Pause orders with a message when the kitchen is busy'],
      },
      {
        image: 'owner-dish.jpg',
        alt: 'Edit dish form with a photo, name, price, category, description, allergen buttons and diet tags',
        title: 'Edit a dish',
        solves: 'Guests ask about allergens and the waiter is not sure.',
        points: ['Photo, name, price and description', 'Allergen and diet tags', 'Sizes, add-ons and featured dishes'],
      },
      {
        image: 'owner-table-cards.jpg',
        alt: 'Printable QR cards, one for each table number, each saying Scan to see the menu and order',
        title: 'Printable QR table cards',
        solves: 'You pay a designer and a printer for QR stands.',
        points: ['One QR card for each table, ready to print', 'Orders arrive with the table already filled in', 'Rename a table without reprinting its card'],
        tag: 'Pro',
      },
      {
        image: 'owner-tables.jpg',
        alt: 'Tables screen listing tables 1 to 12, Bar and Patio tables, each with an on-off switch',
        title: 'Tables',
        solves: 'Your floor changes and your system does not.',
        points: ['Add tables in one go, such as 1-20 or Patio 1-4', 'Rename a table or switch it off'],
        tag: 'Pro',
      },
      {
        image: 'owner-billing.jpg',
        alt: 'Orders and billing screen with open bills by table and a Mark paid button',
        title: 'Billing counter',
        solves: 'The cashier types in again what the waiter wrote.',
        points: ['Every open bill by table, exactly as approved', 'Mark a bill paid in one tap', "Today's paid bills and takings"],
        tag: 'Pro',
      },
      {
        image: 'owner-insights.jpg',
        alt: 'Insights screen with charts of busiest hours and days, a best sellers list and dishes not ordered in 30 days',
        title: 'Insights',
        solves: 'You guess which dishes sell and when you are busiest.',
        points: ['Sales by day', 'Busiest hours and days', 'Best sellers, and dishes nobody ordered in 30 days'],
        tag: 'Pro',
      },
      {
        image: 'owner-schedules.jpg',
        alt: 'Schedules screen with Breakfast, Lunch and Happy hour time windows and the categories that use them',
        title: 'Breakfast, lunch and happy hour',
        solves: 'Guests try to order breakfast dishes at dinner.',
        points: ['Set time windows for parts of your menu', 'A category shows only while its window is open'],
        tag: 'Pro',
      },
      {
        image: 'owner-staff.jpg',
        alt: 'Staff screen listing team members with Manager, Cashier, Kitchen and Waiter roles and an on-off switch for each',
        title: 'Staff logins',
        solves: 'Everyone shares one password.',
        points: ['Manager, cashier, waiter and kitchen roles', 'Each person sees only their own screens', 'Switch a login off when someone leaves'],
        tag: 'Pro',
      },
      {
        image: 'owner-kitchen.jpg',
        alt: 'Dark kitchen screen showing an order ticket for table 4 with Start all and All ready buttons',
        title: 'Kitchen screen',
        solves: 'Paper tickets get lost or misread.',
        points: ['Every confirmed order as a ticket', 'Mark dishes started and ready', 'Print a ticket when you need one'],
        tag: 'Pro',
      },
    ] satisfies ShowcaseItem[],
  },
  // The plans sold today. The Fast Menu app holds its own copy (docs/PLANS.md in the fast_menu repo).
  plans: {
    intro: 'Paid once a year. Pick the size that fits your menu and your team.',
    items: [
      {
        name: 'Starter',
        ...MENU_STARTER,
        bestFor: 'For small cafés and bars',
        features: [
          'Up to 60 dishes',
          'QR menu with photos, allergens and diet tags',
          'Sizes and add-ons, pairings and the sold-out switch',
          'Two languages',
          'Guest reviews and your Google review link',
          'Import and export your whole menu',
        ],
      },
      {
        name: 'Pro',
        price: '₹5,000',
        period: 'a year',
        bestFor: 'For restaurants that take orders at the table',
        features: [
          'Everything in Starter, with up to 200 dishes',
          'Guests order from the table',
          'GPS Guard: dine-in orders only from phones near your restaurant',
          'A QR code for each table',
          'Call waiter and request bill',
          'Waiter app, kitchen screen and billing counter',
          'Sales reports',
          '5 staff logins, plus the owner',
          'All 19 languages',
          'Breakfast, lunch and dinner menus, and daily specials',
          'No Fast Menu branding on your menu',
        ],
      },
      {
        name: 'Enterprise',
        price: '₹9,999',
        period: 'a year',
        bestFor: 'For large restaurants',
        features: [
          'Everything in Pro',
          'GPS Guard: dine-in orders only from phones near your restaurant',
          'Up to 500 dishes',
          '15 staff logins, plus the owner',
        ],
      },
    ],
    extras: [
      { title: 'Extra staff login', description: '₹120 a month for each login, on Pro and Enterprise.' },
      {
        title: 'Setup, if you want us to do it',
        description: 'One time: ₹999 for Starter and ₹2,999 for Pro. Free for our first five restaurants. Ask us about Enterprise.',
      },
      {
        title: 'Grow add-on (coming soon)',
        description: '₹2,999 a year on Pro or Enterprise, for thank-you messages, reminders and offers. Message charges are extra.',
      },
      { title: 'Also coming soon', description: 'GST on bills and UPI payment from the menu. Payment gateway fees will apply to UPI.' },
    ],
    note: 'Need more than 500 dishes? Ask us for a price.',
  },
};

export const PUNE_PATH = '/web-development-pune';

export const punePage = {
  metaTitle: 'Website & App Development Company in Pune',
  metaDescription: `Pune-based studio building websites, web apps, SaaS, AI chatbots and online stores for local businesses and startups. Get a free quote from ${SITE.name}.`,
  h1: 'Website & app development in Pune',
  intro: `${SITE.name} is based in Pune. We build websites, online stores, business software and AI chatbots for Pune businesses and startups, and work with clients across India and abroad.`,
  areas: [
    'Baner',
    'Hinjewadi',
    'Wakad',
    'Aundh',
    'Kothrud',
    'Shivajinagar',
    'Koregaon Park',
    'Viman Nagar',
    'Kharadi',
    'Hadapsar',
    'Magarpatta',
    'Pimpri-Chinchwad',
  ],
  industries: [
    { title: 'Restaurants, cafés and hotels', description: 'Websites and QR digital menus with Fast Menu.' },
    { title: 'Builders and real estate', description: 'Project sites with 3D and 360° tours that help sell flats.' },
    { title: 'Retail and fashion', description: 'Online stores with UPI and card payments, and your stock in one list.' },
    { title: 'Startups', description: 'The first version of your app, built to grow, with AI features where they help.' },
    { title: 'Schools and education', description: 'Websites, learning platforms and enquiry handling.' },
  ],
  faqs: [
    {
      q: `Is ${SITE.name} based in Pune?`,
      a: `Yes. ${SITE.name} is based in Pune, Maharashtra, and works with clients across Pune, the rest of India and abroad.`,
    },
    {
      q: 'Can we meet in person?',
      a: 'For Pune clients, meeting in person is an option when it helps, for example at the start of a project. Day to day we keep things quick over WhatsApp, calls and email.',
    },
    {
      q: 'What kinds of Pune businesses do you work with?',
      a: 'Restaurants and cafés, builders and real estate, retail and fashion brands, startups and schools, among others.',
    },
    {
      q: 'Can you help my business show up on Google Maps?',
      a: 'Yes. We build your website for local search and can help you set up and improve your Google Business Profile, so you show up when people nearby search for what you offer.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Send a few details through the contact form or WhatsApp. We will set up a short call and then send a scope and quote.',
    },
  ] satisfies FAQ[],
};

// The page for businesses that sell on Instagram and have no website yet. This is the link for the
// Instagram bio and for outreach messages, so it speaks to sellers in their own words.
export const RESTAURANT_SITES_PATH = '/restaurant-websites';

// Restaurant website designs. The screenshots come from sample sites made for Pune restaurants, with
// each restaurant's name, rating, phone number and address removed: they show a style, not a client.
// Never link to the sample sites from here. Starts from WEBSITE_PRICE.
export const restaurantSitesPage = {
  metaTitle: 'Restaurant Website Design in Pune',
  metaDescription:
    'Websites for restaurants, cafés and dhabas in Pune: menu with photos, Call, WhatsApp and Directions buttons, in English, Hindi and Marathi. See designs.',
  eyebrow: 'Restaurant websites',
  h1: 'A website for your restaurant',
  intro:
    'Your menu with photos, your timings, and Call, WhatsApp and Directions buttons, in English, हिंदी and मराठी. We set it up; you just share the link.',
  whatsappMessage: `Hi ${SITE.name}, I'd like a website for my restaurant.`,
  galleryIntro:
    'A few of the designs we have made for Pune restaurants. Yours gets your own name, menu, photos and colours.',
  galleryNote: 'Sample designs. Restaurant names, ratings and contact details are removed.',
  includes: [
    { title: 'Your menu, with photos and prices', description: 'Easy to read on a phone. Change it any time, or link your Fast Menu so it is always up to date.' },
    { title: 'Call, WhatsApp and Directions', description: 'One tap to call you, message you, or open the way to your door in Google Maps.' },
    { title: 'Timings and table booking', description: 'Your opening hours, and a simple way to ask for a table on WhatsApp.' },
    { title: 'Reviews and photos', description: 'What your guests say, and pictures of your food and your place.' },
    { title: 'English, हिंदी and मराठी', description: 'Guests switch language with one tap.' },
    { title: 'Found on Google', description: 'Set up so Google understands your restaurant, and linked to your Google Business Profile.' },
  ],
  fastMenuNote: {
    title: 'Works with Fast Menu',
    text: 'Already using Fast Menu, or planning to? Your website can show the same menu, so a price changed on your phone changes everywhere.',
  },
  faqs: [
    {
      q: 'How much does a restaurant website cost?',
      a: `A website for your restaurant starts from ${WEBSITE_PRICE}: one page with your menu, photos, timings, and Call, WhatsApp and Directions buttons. Table booking or more pages cost more. Tell us what you need and you get a fixed price before any work starts.`,
    },
    {
      q: 'Can I change the menu and prices myself?',
      a: 'Yes. We show you how, step by step. Or link your Fast Menu, and every change you make there shows on the website too.',
    },
    {
      q: 'Do I need my own web address?',
      a: 'It is better to have one, like yourrestaurant.in. We help you choose and register it in your name.',
    },
    {
      q: 'Will guests be able to find me on Google?',
      a: 'We set the site up so Google can read it and link it to your Google Business Profile, so you show up on Google Maps. How high you appear also depends on competition and time.',
    },
  ] satisfies FAQ[],
  // Screenshots in public/images/restaurant-sites/. The first three also show on the home page.
  designs: [
    {
      id: 'patisserie',
      style: 'Patisserie & bistro',
      area: 'Deccan',
      points: ['Order cakes and desserts on WhatsApp', 'Book a table in one tap', 'A soft, elegant look for a café'],
      desktop: '/images/restaurant-sites/patisserie-laptop.webp',
      phone: '/images/restaurant-sites/patisserie-phone.webp',
    },
    {
      id: 'pure-veg',
      style: 'Pure-veg family restaurant',
      area: 'Baner',
      points: ['Menu tabs for starters, combos and more', '“Plan a family table” on WhatsApp', 'Bright, cheerful colours'],
      desktop: '/images/restaurant-sites/pure-veg-laptop.webp',
      phone: '/images/restaurant-sites/pure-veg-phone.webp',
    },
    {
      id: 'lakeside',
      style: 'Lakeside dining',
      area: 'Hadapsar',
      points: ['Drag the sun from afternoon to night', 'A calm look, led by photos', 'Book a table on WhatsApp'],
      desktop: '/images/restaurant-sites/lakeside-laptop.webp',
      phone: '/images/restaurant-sites/lakeside-phone.webp',
    },
    {
      id: 'biryani-wok',
      style: 'Biryani, tandoor & wok',
      area: 'Baner',
      points: ['Drag the line to see both kitchens', 'Menu split by cuisine', 'Big, bold photos of your best dishes'],
      desktop: '/images/restaurant-sites/biryani-wok-laptop.webp',
      phone: '/images/restaurant-sites/biryani-wok-phone.webp',
    },
    {
      id: 'thali',
      style: 'Maharashtrian thali',
      area: 'Deccan',
      points: ['Today’s thali, day by day', 'Marathi on the page', 'Call and Directions buttons'],
      desktop: '/images/restaurant-sites/thali-laptop.webp',
      phone: '/images/restaurant-sites/thali-phone.webp',
    },
    {
      id: 'tiffin',
      style: 'South Indian tiffin',
      area: 'Baner',
      points: ['A photo strip of idli, dosa and vada', 'Lunch and evening timings', 'Directions in one tap'],
      desktop: '/images/restaurant-sites/tiffin-laptop.webp',
      phone: '/images/restaurant-sites/tiffin-phone.webp',
    },
    {
      id: 'office-lunch',
      style: 'Office lunch spot',
      area: 'Hadapsar',
      points: ['A week planner for team lunches', 'WhatsApp and Directions up front', 'A clean look for the office crowd'],
      desktop: '/images/restaurant-sites/office-lunch-laptop.webp',
      phone: '/images/restaurant-sites/office-lunch-phone.webp',
    },
    {
      id: 'cafe-bar',
      style: 'Comfort food & drinks',
      area: 'Kothrud',
      points: ['A moody, full-screen photo', 'Book a table up front', 'Directions in one tap'],
      desktop: '/images/restaurant-sites/cafe-bar-laptop.webp',
      phone: '/images/restaurant-sites/cafe-bar-phone.webp',
    },
  ] satisfies SiteDesignData[],
};

/** One design in the gallery. Matches SiteDesign in components/page/DesignGallery.tsx. */
export interface SiteDesignData {
  id: string;
  style: string;
  area: string;
  points: string[];
  desktop: string;
  phone: string;
}

/**
 * Website samples by kind of business, shown as tabs in the home page's "Get Website for Business" card.
 * A kind with designs shows them; one without shows "samples on the way". To add a kind, add a line;
 * to add samples, give it designs (screenshots with the real business's name and details removed).
 */
export interface WebsiteSampleKind {
  id: string;
  label: string;
  /** "a clinic", for "Samples for a clinic are on the way" and the WhatsApp message. */
  noun: string;
  designs: SiteDesignData[];
  /** The full gallery, once there is one. */
  href?: string;
}

export const websiteSamples: WebsiteSampleKind[] = [
  { id: 'restaurant', label: 'Restaurant', noun: 'a restaurant', designs: restaurantSitesPage.designs, href: RESTAURANT_SITES_PATH },
  { id: 'clinic', label: 'Clinic', noun: 'a clinic', designs: [] },
  { id: 'lawyer', label: 'Lawyer', noun: 'a law practice', designs: [] },
  { id: 'mechanic', label: 'Mechanic', noun: 'a garage', designs: [] },
  { id: 'salon', label: 'Salon', noun: 'a salon', designs: [] },
  { id: 'shop', label: 'Shop', noun: 'a shop', designs: [] },
];

export const websiteTabsIntro = {
  eyebrow: 'Websites for every business',
  heading: ['A website for ', 'your business', '.'] as [string, string, string],
  intro: 'Pick your kind of business to see designs we have made. Yours gets your own name, photos and colours.',
};

/** Shown at the top of the Fast Menu page. */
export const restaurantSitesBand = {
  title: 'Get Website for My Restaurant',
  text: 'Your menu, photos, timings, and Call, WhatsApp and Directions buttons. Swipe through designs we have made.',
};

export const SELLERS_PATH = '/instagram-sellers';

export interface SellerPackage {
  name: string;
  /** Small words before the price, e.g. "Starts from". */
  pricePrefix?: string;
  price: string;
  bestFor: string;
  delivery: string;
  features: string[];
}

export const sellersPage = {
  metaTitle: 'Online Store for Instagram Sellers, Live in 7 Days',
  metaDescription:
    `Sell on Instagram? Get your own online store with payments and shipping, live in 7 days. From ${STORE_STARTER_PRICE}; preview with your products ${PREVIEW_PRICE}.`,
  eyebrow: 'For Instagram sellers',
  h1: 'Stop taking orders in DMs.',
  intro:
    'Get your own online store with checkout, live in 7 days. You keep selling on Instagram. Your customers tap the link, pick a product, pay, and you get the order with their address.',
  whatsappMessage: `Hi ${SITE.name}, I sell on Instagram and would like a preview of my store. My Instagram page is: `,
  // The launch reel that plays at the top of the page. It is Saakie's; every package includes one
  // like it, plus a poster. The file is a compressed 720p copy of the original (which is too large
  // for the repo). To host it elsewhere, set src to the full URL.
  reel: {
    src: '/videos/saakie-reel.mp4',
    poster: '/videos/saakie-reel-poster.jpg',
    label: 'Launch reel for the Saakie saree store: its home page, categories, product pages on a phone, checkout and product gallery',
    caption: 'Every store comes with a launch reel and a poster like this one, made from your own products and ready to post on your Instagram. This is Saakie\'s.',
  },
  pains: [
    'You answer the same price and size questions all day.',
    'You confirm payments by checking UPI screenshots.',
    'You lose orders when DMs pile up during a sale.',
    'Customers ask "do you have a website?" before they trust you.',
    'Your whole business depends on one Instagram account.',
  ],
  includes: [
    { title: 'Your products, moved over', description: 'We take your photos, prices and details from your Instagram page. You fill only the gaps.' },
    { title: 'Online payments and COD', description: 'UPI, cards and wallets through a payment gateway, plus cash on delivery if you offer it.' },
    { title: 'Shipping set up', description: 'Delivery charges and a courier partner, so every order arrives with an address and a label.' },
    { title: 'Your own domain', description: 'A proper web address for your brand, registered in your name.' },
    { title: 'Connected to Instagram', description: 'Link in bio, product catalogue and product tags in posts and Reels, subject to Meta approving your account.' },
    { title: 'WhatsApp button', description: 'Customers can still chat with you before they buy.' },
    { title: 'Policy pages', description: 'Returns, refunds, shipping and privacy pages, written from your own policies.' },
    { title: 'Training', description: 'A call and a recorded video showing how to add products and manage orders yourself.' },
    { title: 'Launch reel and poster', description: 'A short video and a poster of your new store, made from your own products, for you to post on Instagram on launch day.' },
  ],
  // Real screens from the Saakie store. Phone screenshots are what shoppers see; laptop screenshots
  // are the owner's admin panel. Customer details and sales figures in them are hidden or replaced
  // with sample details. Retake them if the store's design changes.
  showcase: {
    intro:
      'These are real screens from Saakie, a saree store we built. Your store does the same jobs, with your own name, colours and products.',
    note: 'Customer names, addresses and sales figures are hidden or replaced with sample details. The exact screens depend on your package; features marked Custom are part of Custom Store builds.',
    shopper: [
      {
        image: 'shop-home.jpg',
        alt: 'Store home page on a phone with a large banner photo and a New Arrivals section',
        title: 'A home page that looks like a brand',
        solves: 'Customers ask "do you have a website?" before they trust you.',
        points: ['Banner slider with your best photos', 'New arrivals shown first', 'Separate banners for phone and laptop'],
      },
      {
        image: 'shop-categories.jpg',
        alt: 'Shop by Category page showing Chiffon and Designer Sarees with product counts',
        title: 'Shop by category',
        solves: 'Buyers scroll through hundreds of posts to find one type of product.',
        points: ['Your own categories, each with a photo', 'Product count on every category', 'Sub-categories inside each one'],
      },
      {
        image: 'shop-products.jpg',
        alt: 'Product list on a phone with photos, names, prices and NEW badges',
        title: 'Every product with its price',
        solves: 'You answer "price please?" all day.',
        points: ['Photo, name and price on every product', 'NEW and discount badges', 'One-tap category buttons'],
      },
      {
        image: 'shop-search.jpg',
        alt: 'Search box with the word silk typed and matching products and categories listed below',
        title: 'Search that answers as they type',
        solves: '"Do you have this in silk?"',
        points: ['Matching products and categories appear instantly', 'Finds by name, fabric and pattern', 'Price shown in the results'],
      },
      {
        image: 'shop-filters.jpg',
        alt: 'Filter panel with a category list and minimum and maximum price boxes',
        title: 'Filter by type and budget',
        solves: '"Show me something under 5,000."',
        points: ['Filter by category', 'Minimum and maximum price', 'Sort by newest, price or popularity'],
      },
      {
        image: 'shop-product-photo.jpg',
        alt: 'Product page with a large saree photo, three thumbnails and a 21% OFF badge',
        title: 'A page for every product',
        solves: 'You send the same photos to every buyer, again and again.',
        points: ['Photo gallery with close-ups', 'Discount badge on sale items', 'Buy buttons always on screen'],
      },
      {
        image: 'shop-product-buy.jpg',
        alt: 'Product page showing price, saving, In Stock status and Add to Cart and Buy Now buttons',
        title: 'Price, stock and a Buy button',
        solves: '"Is it available?" and then waiting for your reply to pay.',
        points: ['Price with the saving shown', 'In stock or sold out, always up to date', 'Add to cart, buy now, save or share'],
      },
      {
        image: 'shop-wishlist.jpg',
        alt: 'Wishlist page with one saved saree and an Add to Cart button',
        title: 'Wishlist',
        solves: 'Buyers who like something today and forget it tomorrow.',
        points: ['Save a product for later', 'Move it to the cart in one tap'],
      },
      {
        image: 'shop-cart.jpg',
        alt: 'Shopping cart with one saree, a quantity control, an Only 1 left in stock note and the order total',
        title: 'Cart that adds everything up',
        solves: 'You total orders by hand in the chat.',
        points: ['Change quantity or remove items', '"Only 1 left" nudge to buy now', 'Shipping and total worked out for them'],
      },
      {
        image: 'shop-checkout.jpg',
        alt: 'Checkout page with a saved delivery address and payment by UPI, card or net banking',
        title: 'Checkout with UPI, cards and net banking',
        solves: 'You check payment screenshots and type out addresses.',
        points: ['Delivery address saved with the order', 'UPI, cards, net banking and wallets', 'Payment confirmed automatically'],
      },
      {
        image: 'shop-order.jpg',
        alt: 'Order details page showing Delivered and Paid badges, a tracking number and the delivery address',
        title: 'Order tracking for your customer',
        solves: '"Where is my order?" messages.',
        points: ['Order and payment status', 'Tracking number you add', 'Every past order in their account'],
      },
      {
        image: 'shop-assistant.jpg',
        alt: 'Chat window titled Fashion Assistant with quick buttons such as Wedding sarees and Under Rs. 5000',
        title: 'AI shopping assistant',
        solves: 'Buyers ask questions at midnight, when you are asleep.',
        points: ['Answers questions about your products', 'Suggests real items from your shop', 'Works at any hour'],
        tag: 'Custom',
      },
    ] satisfies ShowcaseItem[],
    admin: [
      {
        image: 'admin-customers.jpg',
        alt: 'Customer list in the admin panel showing each customer\'s name, email address, number of orders and joining date',
        title: 'Your own customer list',
        solves: 'On Instagram, your followers belong to Instagram. You cannot email them, and one account ban loses them all.',
        points: [
          'Every customer who signs up, with their name and email',
          'See how many orders each one has placed',
          'Find any customer in seconds',
          'Email them new collections, offers and discounts, with their consent',
        ],
        tag: 'Highlight',
        featured: true,
      },
      {
        image: 'admin-dashboard.jpg',
        alt: 'Admin dashboard with cards for users, orders, products and revenue, and shortcut buttons',
        title: 'Your shop on one screen',
        solves: 'You only know how the month went by scrolling through chats.',
        points: ['Orders, revenue, products and low stock at a glance', 'Shortcuts to every part of the shop', 'Figures are blurred here for our client\'s privacy'],
      },
      {
        image: 'admin-products.jpg',
        alt: 'Product management table with search, filters, price, stock and status for each product',
        title: 'All your products in one list',
        solves: 'Stock lives in a notebook, or in your head.',
        points: ['Search and filter your products', 'Stock count with a low-stock warning', 'Hide a product or feature it in one click'],
      },
      {
        image: 'admin-add-product.jpg',
        alt: 'Add New Product form with image upload, name, description, price and stock fields',
        title: 'Add a product in a minute',
        solves: 'You depend on someone else to put new stock online.',
        points: ['Upload up to 10 photos, resized for you', 'Set price, sale price, stock and category', 'No coding, just a form'],
      },
      {
        image: 'admin-order.jpg',
        alt: 'Admin order page with items and address on the left and order status, payment status and tracking number on the right',
        title: 'Manage every order',
        solves: 'Orders get lost between DMs and screenshots.',
        points: ['Items, payment and address together', 'Move an order from Confirmed to Shipped to Delivered', 'Add a tracking number and private notes'],
      },
      {
        image: 'admin-banners.jpg',
        alt: 'Hero Slides page listing home-page banners with Laptop and Mobile labels and on-off switches',
        title: 'Change your banners yourself',
        solves: 'Every festival sale needs someone to update the site.',
        points: ['Add or remove home-page banners', 'Different banners for phone and laptop', 'Switch a banner on or off'],
      },
      {
        image: 'admin-settings.jpg',
        alt: 'Store Settings page with a Charge shipping fee switch',
        title: 'Shop settings with a switch',
        solves: 'Free shipping this week? No need to call anyone.',
        points: ['Turn the shipping fee on or off', 'Applies to new orders straight away'],
      },
    ] satisfies ShowcaseItem[],
    // Screens from the store's visitor analytics (Umami), last 30 days, with the numbers blurred.
    analytics: [
      {
        image: 'analytics-overview.jpg',
        alt: 'Analytics overview with visitors, visits, views, bounce rate and a daily bar chart for the last 30 days',
        title: 'Visitors, day by day',
        solves: 'You cannot tell whether last week\'s Reels brought anyone to your shop.',
        points: ['Visitors, visits and page views', 'Up or down against the period before', 'Any range, from today to all time'],
      },
      {
        image: 'analytics-sources.jpg',
        alt: 'Sources table listing Instagram, Google and Facebook as the sites visitors came from',
        title: 'Which platform sends you buyers',
        solves: 'You post on Instagram and Facebook and do not know which one works.',
        points: ['Visitors from Instagram, Facebook, Google and other sites, ranked', 'See what a new post or ad actually brought in', 'Put your time where the buyers come from'],
      },
      {
        image: 'analytics-pages.jpg',
        alt: 'Pages table listing the most visited pages, including product and category pages',
        title: 'Which products people open',
        solves: 'You guess which designs to restock.',
        points: ['Most-visited products and categories', 'The page visitors land on first', 'The page they leave from'],
      },
      {
        image: 'analytics-cities.jpg',
        alt: 'Location table on the Cities tab listing Pune, Mumbai, Ahmedabad, Nagpur, Surat, Delhi, Bengaluru and Chennai',
        title: 'Which cities your buyers are in',
        solves: 'You do not know where to aim your ads or offers.',
        points: ['Visitors by country, state and city', 'Spot cities where demand is growing', 'Useful for ad targeting and delivery planning'],
      },
      {
        image: 'analytics-map-hours.jpg',
        alt: 'World map shading the countries visitors came from, beside a grid of busiest hours for each day of the week',
        title: 'World map and busiest hours',
        solves: '"What time should I post?"',
        points: ['Map of the countries your visitors are in', 'Busiest day and hour, at a glance', 'Post and go live when people are actually browsing'],
      },
      {
        image: 'analytics-devices.jpg',
        alt: 'Environment table on the Devices tab listing Mobile, Laptop and Desktop',
        title: 'Phone or laptop',
        solves: 'You are not sure the shop works where your buyers really are.',
        points: ['Split between phone, laptop and desktop', 'Browsers too, including Instagram\'s own', 'Confirms a phone-first shop is the right call'],
      },
    ] satisfies ShowcaseItem[],
  },
  steps: [
    { title: 'See a preview', description: `For ${PREVIEW_PRICE}, we build a preview store with a few of your products, so you see it before you decide.` },
    { title: 'You say yes', description: 'Pay 50% to start and fill in a short form.' },
    { title: 'We build', description: 'We set up products, payments, shipping and your domain.' },
    { title: 'You review', description: 'Check the store on your phone and ask for changes.' },
    { title: 'Go live', description: 'Pay the balance, the store goes live, and we show you how to run it.' },
  ],
  packages: [
    {
      name: 'Starter',
      price: STORE_STARTER_PRICE,
      bestFor: 'Your first store',
      delivery: 'Live in 7 days',
      features: ['Up to 25 products', 'Online payments and COD', 'Flat-rate shipping', 'Instagram catalogue and link in bio', 'Launch reel and poster for Instagram', '2 rounds of changes', '30 days of support'],
    },
    {
      name: 'Custom Store',
      pricePrefix: '',
      price: 'On request',
      bestFor: 'Growing sellers and brands',
      delivery: 'Timeline agreed before we start',
      features: ['More than 25 products', 'Custom design or custom-built store', 'Can be installed on a phone like an app', 'Courier partner with weight-based rates', 'Abandoned-cart reminders and order tracking messages', 'Ad tracking set up and tested', 'Launch reel and poster for Instagram'],
    },
  ] satisfies SellerPackage[],
  // What the store costs to run. Paid by the seller to those companies, not to us.
  runningCosts: {
    title: 'What you pay after that',
    items: [
      { label: 'Store platform', cost: 'About ₹1,500 a month' },
      { label: 'Each online payment', cost: 'About 2%' },
      { label: 'Your web address (domain)', cost: 'A small yearly fee' },
      { label: 'To us', cost: 'Nothing, unless you choose monthly care' },
    ],
    note: 'You pay the platform, payment and domain fees directly to those companies. We show you the full cost before you start.',
  },
  pricingNotes: [
    'The 7 days start when we receive your photos and details. Payment-gateway approval is decided by the gateway and can take a few days.',
    'You pay 50% to start and 50% before the store goes live.',
    'The store platform, domain and payment-gateway fees are paid by you directly to those companies. We show you the full cost before you start.',
  ],
  extras: [
    { title: 'Monthly store care', price: 'From ₹999 a month', description: 'Product uploads, sale banners, small changes and a monthly test order. Optional, cancel any time.' },
    { title: 'Outside India?', price: 'Starts from USD 900', description: 'We build the same stores for sellers abroad. Message us for details.' },
  ],
  faqs: [
    {
      q: 'I already sell on Instagram. Why do I need a store?',
      a: 'You keep Instagram. The store is the checkout behind it, so orders and payments stop depending on your DMs.',
    },
    {
      q: 'What will I pay every month?',
      a: 'The store platform costs about ₹1,500 a month, paid by you directly to the platform, and the payment gateway takes about 2% of each online payment. We show you the full cost before you start. Our own monthly care plan is optional.',
    },
    {
      q: 'Who owns the store?',
      a: 'You do. The store, the domain and the payment account are in your name from day one.',
    },
    {
      q: 'I am not good with technology. Can I manage it?',
      a: 'If you can post on Instagram, you can run this. We set it up, train you and record a video showing exactly what to tap.',
    },
    {
      q: 'What if I only get a few orders a month?',
      a: 'Then it may be too early, and we will tell you so. A store pays for itself when you have regular repeat orders.',
    },
    {
      q: 'What is the preview, and what does it cost?',
      a: `It costs ${PREVIEW_PRICE}. We put a few of your products into a preview store, so you can see how it would look with your own name and photos before you decide on the full store.`,
    },
    {
      q: 'Will my Instagram posts show product tags?',
      a: 'We connect your store to Instagram and submit your catalogue. Meta reviews each account and decides whether to approve product tagging, so we cannot promise a date.',
    },
  ] satisfies FAQ[],
};

// Home page. The hero has a fixed heading and a "Choose your business" picker: two photo tiles for
// the main customers (restaurants and Instagram sellers) and smaller picture tiles for the rest. Picking one
// swaps the words, buttons and sample screens below it. With nothing picked it shows the general
// studio pitch. Prices come from the Fast Menu plans and the sellers packages above, so the
// home page never shows a stale price. The screens are illustrations with sample names and numbers.
const fastMenuStarter = fastMenuPage.plans.items[0];
const sellersStarter = sellersPage.packages[0];

export type HeroIconId =
  | 'qr' | 'edit' | 'soldout' | 'rupee' | 'package' | 'instagram' | 'whatsapp' | 'map' | 'phone'
  | 'cube' | 'calendar' | 'panorama' | 'receipt' | 'robot' | 'warning' | 'rsvp' | 'video';

export interface HeroAction {
  label: string;
  /** A page or WhatsApp link. Leave out when `video` is set. */
  href?: string;
  external?: boolean;
  icon?: 'arrow' | 'whatsapp' | 'play';
  /** Plays this video in a pop-up instead of following a link. */
  video?: { src: string; poster: string; label: string };
}

export interface HeroContent {
  eyebrow: string;
  /** Text before, the highlighted words, text after. */
  heading: [string, string, string];
  intro: string;
  primary: HeroAction;
  secondary: HeroAction;
  /** Reassurance line under the buttons, joined with dots. */
  notes: string[];
}

export type HeroPhone = { header: string; title: string; button: string } & (
  | { kind: 'list'; items: { name: string; price: string }[] }
  | { kind: 'chat'; messages: { from: 'customer' | 'assistant'; text: string }[] }
);

export interface HeroMock {
  panel: { title: string; stats: { label: string; value: string }[]; rows: { left: string; right: string }[] };
  phone: HeroPhone;
  chips: { icon: HeroIconId; title: string; sub: string }[];
}

/** Our digital invitations website (Nimantran), a separate project, shown inside EVENTS_PATH. */
export const INVITATIONS_URL = 'https://aesthetic-zabaione-341901.netlify.app/';

export const EVENTS_PATH = '/events';

export interface BusinessHero extends HeroContent {
  id: 'restaurant' | 'instagram' | 'builder' | 'website' | 'events';
  /** `photos` (shown side by side) makes it a large photo tile; without them it is a small tile with a drawing (TileArt.tsx). */
  tile: { title: string; sub: string; photos?: string[]; /** CSS object-position for the photos. */ photoPosition?: string };
  /** A page a small tile goes straight to, instead of opening its panel. */
  opens?: string;
  /** The full page for this business: a button on its card and in its panel. */
  more?: { label: string; href: string };
  /** A smaller link under the buttons, to a related page. */
  also?: { label: string; href: string };
  mock: HeroMock;
}

const ask = (message: string): HeroAction => ({
  label: 'WhatsApp us',
  href: whatsappLink(message),
  external: true,
  icon: 'whatsapp',
});

export const homeHero: { title: [string, string, string]; line: string; general: HeroContent; businesses: BusinessHero[] } = {
  title: ['Get your business ', 'online', '.'],
  line: 'We set it up. You run it from your phone.',
  general: {
    eyebrow: `Websites & software · ${SITE.location}`,
    heading: ['Not sure what you need? ', 'Just ask', '.'],
    intro: SITE.tagline,
    primary: ask(`Hi ${SITE.name}, I'd like to get my business online.`),
    secondary: { label: 'See our work', href: WORK_PATH, icon: 'arrow' },
    notes: ['Free first call', 'No obligation', 'Quick replies on WhatsApp'],
  },
  businesses: [
    {
      id: 'restaurant',
      tile: {
        title: 'I run a restaurant',
        sub: `Digital menu starts from ${fastMenuStarter.price} ${fastMenuStarter.period}`,
        photos: ['/images/home/restaurant-qr-table.webp'],
        // Keeps the waiter's face in view when the tile is wide.
        photoPosition: '50% 10%',
      },
      more: { label: 'See full details', href: FAST_MENU_PATH },
      also: { label: 'Need a website too?', href: RESTAURANT_SITES_PATH },
      eyebrow: 'QR menus · Fast Menu',
      heading: ['Your menu, updated in ', 'seconds', ' from your phone.'],
      intro:
        'For restaurants, cafés and bars: guests scan the QR on the table and see your menu with photos. Change a price or mark a dish sold out, and every table sees it straight away. No reprints.',
      primary: ask(fastMenuPage.whatsappMessage),
      secondary: fastMenuVideo
        ? { label: 'Watch the 30-second tour', icon: 'play', video: { src: fastMenuVideo.src, poster: fastMenuVideo.poster, label: fastMenuVideo.label } }
        : { label: 'See how it works', href: '/fast-menu', icon: 'arrow' },
      notes: [`Starts from ${fastMenuStarter.price} ${fastMenuStarter.period}`, 'No app for guests', 'Help on WhatsApp'],
      mock: {
        panel: {
          title: 'Today at The Copper Fork',
          stats: [
            { label: 'Orders today', value: '38' },
            { label: 'Tables busy', value: '7 / 12' },
            { label: 'Dishes sold out', value: '2' },
          ],
          rows: [
            { left: 'Table 4 · Chicken biryani ×2, lime soda ×2', right: 'Kitchen' },
            { left: 'Table 9 · Veg thali ×1', right: 'Served' },
            { left: 'Table 2 · Filter coffee ×3', right: 'New' },
            { left: 'Parcel · Pav bhaji ×2', right: 'Ready' },
          ],
        },
        phone: {
          kind: 'list',
          header: 'Table 4 · scanned the menu',
          title: 'The Copper Fork',
          items: [
            { name: 'Mushroom risotto', price: '₹340' },
            { name: 'Chicken biryani', price: '₹320' },
            { name: 'Mango lassi', price: 'Sold out' },
          ],
          button: 'Order from the table',
        },
        chips: [
          { icon: 'qr', title: 'Menu opened', sub: 'Table 4 · just now' },
          { icon: 'edit', title: 'Price updated', sub: 'Biryani ₹320 · every table' },
          { icon: 'soldout', title: 'Marked sold out', sub: 'Mango lassi' },
        ],
      },
    },
    {
      id: 'instagram',
      tile: {
        title: 'I sell on Instagram',
        sub: `Your own store starts from ${sellersStarter.price}`,
        photos: ['/images/home/saree-red.webp', '/images/home/saree-yellow.webp', '/images/home/saree-purple.webp'],
      },
      more: { label: 'See full details', href: SELLERS_PATH },
      eyebrow: 'Online stores for Instagram sellers',
      heading: ['Stop taking orders in ', 'DMs', '.'],
      intro:
        'Get your own store with checkout, live in 7 days. You keep selling on Instagram: customers tap your link, pick a product and pay, and you get the order with their address.',
      primary: { label: `See a preview for ${PREVIEW_PRICE}`, href: whatsappLink(sellersPage.whatsappMessage), external: true, icon: 'whatsapp' },
      secondary: { label: 'Watch a store reel', icon: 'play', video: { src: sellersPage.reel.src, poster: sellersPage.reel.poster, label: sellersPage.reel.label } },
      notes: [`Preview for ${PREVIEW_PRICE}`, 'Live in 7 days', `Starts from ${sellersStarter.price}`, 'Help on WhatsApp'],
      mock: {
        panel: {
          title: 'Your shop this week',
          stats: [
            { label: 'New orders', value: '14' },
            { label: 'Paid online', value: '₹31,600' },
            { label: 'Low on stock', value: '3' },
          ],
          rows: [
            { left: '#1042 · Handloom cotton saree', right: 'Paid · UPI' },
            { left: '#1041 · Block-print kurta set', right: 'Shipped' },
            { left: '#1040 · Silk blend dupatta', right: 'Delivered' },
            { left: '#1039 · Linen saree', right: 'COD' },
          ],
        },
        phone: {
          kind: 'list',
          header: 'yourbrand.in',
          title: 'New arrivals',
          items: [
            { name: 'Handloom cotton saree', price: '₹2,450' },
            { name: 'Silk blend dupatta', price: '₹1,180' },
            { name: 'Block-print kurta', price: 'Only 1 left' },
          ],
          button: 'Buy now · Pay by UPI',
        },
        chips: [
          { icon: 'rupee', title: '₹2,450 paid', sub: 'UPI · address received' },
          { icon: 'package', title: 'Order shipped', sub: 'Tracking sent to the buyer' },
          { icon: 'instagram', title: 'Visitor from Instagram', sub: 'Tapped your link in bio' },
        ],
      },
    },
    {
      id: 'builder',
      tile: { title: 'Builder', sub: 'Real estate' },
      eyebrow: 'Websites for builders',
      heading: ['Let buyers ', 'walk through', ' the flat before they visit.'],
      intro:
        'For builders and developers: a project website with 360° room tours and a 3D tower buyers can turn around on their phone. Serious buyers book a site visit, and you get their details.',
      primary: ask(`Hi ${SITE.name}, I'm a builder and I'd like a website for my project.`),
      secondary: { label: 'See an example', href: '/work/built-environment', icon: 'arrow' },
      notes: ['Free first call', '360° and 3D tours', 'Works on any phone', 'Help on WhatsApp'],
      mock: {
        panel: {
          title: 'Site visits this week',
          stats: [
            { label: 'Tours opened', value: '412' },
            { label: 'Visits booked', value: '9' },
            { label: 'Enquiries', value: '27' },
          ],
          rows: [
            { left: 'Tower B · 2 BHK, 12th floor', right: 'Visit Sun' },
            { left: 'Tower A · 3 BHK corner flat', right: 'Enquiry' },
            { left: 'Tower B · 2 BHK, 7th floor', right: '360° tour' },
            { left: 'Tower C · 1 BHK', right: 'Brochure' },
          ],
        },
        phone: {
          kind: 'list',
          header: 'Tower B · Flat 1204',
          title: '2 BHK · east facing',
          items: [
            { name: 'Living room', price: '360° view' },
            { name: 'Main bedroom', price: '360° view' },
            { name: 'Balcony', price: '360° view' },
          ],
          button: 'Book a site visit',
        },
        chips: [
          { icon: 'cube', title: '3D tower opened', sub: 'Buyer picked floor 12' },
          { icon: 'calendar', title: 'Site visit booked', sub: 'Sunday · 11:00 am' },
          { icon: 'panorama', title: '360° tour started', sub: 'Living room → kitchen' },
        ],
      },
    },
    {
      // Opens tabs of website samples by kind of business (websiteSamples below); this content is its
      // last tab, "Software & AI".
      id: 'website',
      tile: { title: 'Get Website for Business', sub: 'Restaurant, clinic, lawyer…' },
      eyebrow: 'Software for your business',
      heading: ['Swap the registers and spreadsheets for ', 'one simple app', '.'],
      intro:
        'Bookings, billing, stock, staff or a portal for your customers, built around how your business already works. Add an AI assistant that answers customers on WhatsApp, day and night.',
      primary: ask(`Hi ${SITE.name}, I'd like software for my business.`),
      secondary: { label: 'Ask for a free call', href: '/#contact', icon: 'arrow' },
      notes: ['Free first call', 'Written plan and price', 'Works on phone and laptop', 'Help on WhatsApp'],
      mock: {
        panel: {
          title: 'Today',
          stats: [
            { label: 'Bookings', value: '18' },
            { label: 'Invoices sent', value: '11' },
            { label: 'Staff in', value: '6 / 7' },
          ],
          rows: [
            { left: 'Invoice #219 · Sharma Traders', right: 'Paid' },
            { left: 'Booking · 4:30 pm · Room 2', right: 'Confirmed' },
            { left: 'Stock · A4 paper', right: '4 left' },
            { left: 'Leave · Priya, Friday', right: 'Approved' },
          ],
        },
        phone: {
          kind: 'chat',
          header: 'AI assistant · WhatsApp',
          title: 'Customer chat',
          messages: [
            { from: 'customer', text: 'Are you open on Sunday?' },
            { from: 'assistant', text: 'Yes, 10 am to 2 pm. Shall I book you a slot?' },
            { from: 'customer', text: 'Yes, 11 am please' },
          ],
          button: 'Booked · 11:00 am Sunday',
        },
        chips: [
          { icon: 'receipt', title: 'Invoice sent', sub: 'On WhatsApp · ₹4,800' },
          { icon: 'robot', title: 'AI replied at 11:40 pm', sub: 'Booking question answered' },
          { icon: 'warning', title: 'Stock running low', sub: 'A4 paper · 4 left' },
        ],
      },
    },
    {
      id: 'events',
      tile: { title: 'Events', sub: 'Invitations' },
      opens: EVENTS_PATH,
      eyebrow: 'Digital invitations for weddings and events',
      heading: ['Beautiful invitations, ', 'sent on WhatsApp', '.'],
      intro:
        "For weddings, birthdays, housewarmings, family functions and business events: an invitation website with the venue map, a countdown and RSVPs, a short video invite, or a designed card. Send it on WhatsApp and know who's coming.",
      primary: ask(`Hi ${SITE.name}, I'd like an invitation for my event.`),
      secondary: { label: 'Ask for a free call', href: '/#contact', icon: 'arrow' },
      notes: ['Free chat first', 'Website, video or card', 'Works on any phone', 'Help on WhatsApp'],
      mock: {
        panel: {
          title: "Ananya & Rohan's wedding",
          stats: [
            { label: 'Invites opened', value: '312' },
            { label: 'Coming', value: '186' },
            { label: 'Days to go', value: '12' },
          ],
          rows: [
            { left: 'Sharma family · 4 guests', right: 'Coming' },
            { left: 'Priya & Karan · 2 guests', right: 'Coming' },
            { left: 'Mehta family · 5 guests', right: 'Maybe' },
            { left: 'Joshi uncle · 1 guest', right: "Can't come" },
          ],
        },
        phone: {
          kind: 'list',
          header: 'Saturday, 14 Feb · Pune',
          title: 'Ananya & Rohan',
          items: [
            { name: 'Haldi', price: 'Fri · 10 am' },
            { name: 'Sangeet', price: 'Fri · 7 pm' },
            { name: 'Wedding', price: 'Sat · 11 am' },
          ],
          button: "RSVP · I'm coming",
        },
        chips: [
          { icon: 'rsvp', title: 'New RSVP', sub: 'Sharma family · 4 guests' },
          { icon: 'map', title: 'Venue map opened', sub: 'Guest travelling from Mumbai' },
          { icon: 'video', title: 'Video invite shared', sub: 'Forwarded on WhatsApp' },
        ],
      },
    },
  ],
};

export const homePage = {
  faqs: [
    {
      q: 'How much does a website cost?',
      a: `It depends on what you need. An online store for Instagram sellers starts from ${sellersStarter.price}, and a digital menu for your restaurant starts from ${fastMenuStarter.price} ${fastMenuStarter.period}. A website for your business starts from ${WEBSITE_PRICE}. Software is priced after a free call, so you only pay for what you will use.`,
    },
    {
      q: 'How long does it take?',
      a: 'It depends on what you need. A Starter store for Instagram sellers goes live in 7 days once we have your photos and details. For everything else we agree a timeline on the first call, before you pay anything.',
    },
    {
      q: 'Can I change things on the website myself?',
      a: 'Yes. We set it up so you can change text, photos, prices and products from your phone or laptop, and we show you how, step by step. Or send the changes to us on WhatsApp.',
    },
    {
      q: 'Who owns the website?',
      a: 'You do. Your web address (domain) and payment account are registered in your name from day one.',
    },
    {
      q: 'What will I pay every month?',
      a: 'It depends on what we build, and we show you every running cost before you start. A website has small yearly fees for its web address (domain) and hosting. An online store also has a platform fee of about ₹1,500 a month and about 2% of each online payment, paid directly to those companies, not to us.',
    },
    {
      q: 'Will customers find me on Google?',
      a: 'We build every website so Google can understand it, and we help you set up your Google Business Profile, so you show up on Google Maps when people nearby search for what you offer. How high you rank also depends on competition and time, and we will be honest about what to expect.',
    },
    {
      q: 'I am not good with technology. Is that a problem?',
      a: 'Not at all. If you can use WhatsApp, you can run your website. We set everything up, explain it in plain words, and you can message us on WhatsApp whenever you are stuck.',
    },
  ] satisfies FAQ[],
};
