import {
  Globe,
  Translate,
  SquaresFour,
  PencilSimple,
  Printer,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkle,
  Wine,
} from '@phosphor-icons/react/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';
import type { CarouselVideo } from '@/components/ui/ImageCarousel';

export interface Service {
  /** URL of its page: /services/<slug>. */
  slug: string;
  title: string;
  /** Examples shown in brackets after the title on the home page card, e.g. kinds of store. */
  titleNote?: string;
  description: string;
  icon: PhosphorIcon;
  deliverables: string[];
  examples: string[];
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  summary: string;
  description: string;
  metrics: { label: string; value: string }[];
  tech: string[];
  // A single landscape image, or several portrait (phone) screens shown side by side.
  cover: string | string[];
  images: string[];
  link?: string;
  status?: string;
  ownProduct?: boolean;
}

export interface Solution {
  /** The kind of business it was built for. */
  audience: string;
  description: string;
  /** Ids from `projects` that show it. Unknown ids are skipped. */
  projectIds: string[];
}

export interface Insight {
  title: string;
  excerpt: string;
  /** YYYY-MM-DD. Day-first dates like 04-06-2026 are rejected at build time. */
  date: `${number}-${number}-${number}`;
  readTime: string;
  url: string;
  /** Topic pill, e.g. 'AI'. */
  category: string;
  /** Where it's published, e.g. 'Medium'. */
  source: string;
}

export const services: Service[] = [
  {
    slug: 'business-websites',
    title: 'Business websites',
    description:
      'Fast, polished websites that make a business look established, for restaurants, shops, builders and consultants. Built to load quickly, show up on Google and turn visitors into enquiries.',
    icon: Globe,
    deliverables: ['Looks right on every phone', 'Set up to show on Google', 'Enquiries on WhatsApp & email', 'Change text and photos yourself'],
    examples: ['BuiltEnvironment Studio'],
  },
  {
    slug: 'saas-development',
    title: 'Software to run your business',
    description:
      'Bookings, billing, staff, stock or a portal for your customers, built around how your business already works, so the spreadsheets and paper registers can go.',
    icon: SquaresFour,
    deliverables: ['A login for each staff member', 'Each person sees only their screens', 'Reports on your phone', 'Online payments & subscriptions'],
    examples: ['Fast Menu', 'MSG2AI'],
  },
  {
    slug: 'ai-integration',
    title: 'AI chatbots & automation',
    description:
      "An assistant that answers your customers on WhatsApp or your website, day and night, from your own prices, policies and information. When it can't answer, it hands over to you.",
    icon: Sparkle,
    deliverables: ['Replies on WhatsApp & your website', 'Answers from your own information', 'Hands over to a person', 'Low monthly running cost'],
    examples: ['MSG2AI', 'AI2Story'],
  },
  {
    slug: 'ecommerce-development',
    title: 'Online stores',
    titleNote: 'your own store, like Flipkart, Myntra or Meesho',
    description:
      'Your own online shop: customers pick a product and pay by UPI, card or cash on delivery, and you get the order with their address. You run products, stock and orders from your phone.',
    icon: ShoppingBag,
    deliverables: ['UPI, cards & cash on delivery', 'Order tracking for buyers', 'Products & stock in one list', 'Run it from your phone'],
    examples: ['SAAKIE'],
  },
];

export const extraServices = [
  'Connect the tools you already use',
  'Fixes and updates after launch',
  'Speed and Google check-up',
  'Event invitations: website, video or card',
];

export const processSteps = [
  {
    title: 'Discover',
    description: 'A free call about your business, what you need and your budget. Then you get a written plan and a price.',
  },
  {
    title: 'Design',
    description: 'You see your screens and click through them before we build anything.',
  },
  {
    title: 'Build',
    description: 'Regular updates and a link where you can watch it come together.',
  },
  {
    title: 'Launch & support',
    description: 'We put it live, show you how to use it, and stay on hand for changes after launch.',
  },
];

export interface Feature {
  title: string;
  description: string;
  icon: PhosphorIcon;
}

export const fastMenuFeatures: Feature[] = [
  {
    title: 'Scan at the table',
    description: 'Guests scan a QR code and see the menu instantly. No app to download.',
    icon: QrCode,
  },
  {
    title: 'Photos, allergens & diet filters',
    description: 'Dish photos, allergen badges and veg / vegan / gluten-free filters.',
    icon: Sparkle,
  },
  {
    title: 'Edit from your phone',
    description: 'Change a price or mark a dish sold out in seconds. The menu updates live.',
    icon: PencilSimple,
  },
  {
    title: 'Pairings & add-ons',
    description: 'Suggested drinks and sides on each dish to lift the average bill.',
    icon: Wine,
  },
  {
    title: 'QR studio',
    description: 'Print-ready table tents, sticker sheets and window decals, generated for you.',
    icon: Printer,
  },
  {
    title: 'Multi-language menus',
    description: 'Serve tourists and locals alike with menus in several languages.',
    icon: Translate,
  },
  {
    title: 'Your data stays private',
    description: 'Your menu, orders and sales are yours. No other restaurant can see them.',
    icon: ShieldCheck,
  },
];

// fast-menu3 (pricing table) and fast-menu6 (glitchy QR render) are left out on purpose.
export const fastMenuImages = [
  '/images/fast-menu1.png',
  '/images/fast-menu2.png',
  '/images/fast-menu5.png',
  '/images/fast-menu7.png',
];

// Promo reel shown before the screenshots. The file is a compressed 720p copy of the original
// (1.7 MB; the 3.8 MB original was too large to keep in git). To host it elsewhere, set src to its URL.
export const fastMenuVideo: CarouselVideo | null = {
  src: '/videos/fast-menu-reel.mp4',
  poster: '/videos/fast-menu-reel-poster.jpg',
  label: 'Fast Menu product video: live menu edits, QR table tents and the owner dashboard',
};

export const projects: Project[] = [
  {
    id: 'fast-menu',
    name: 'Fast Menu',
    subtitle: 'QR menus for restaurants',
    category: 'Restaurants & cafés',
    summary: 'QR menus that hotels, restaurants, cafés and bars change from a phone, with no reprints.',
    description:
      "Multi-tenant SaaS platform for hotels, restaurants, cafés and bars to run mobile-first QR digital menus. Guests scan at the table to see photos, allergen badges, dietary filters and upsell pairings; owners manage categories, dishes and prices from a dashboard and can mark a dish sold out instantly from their phone. Includes a QR studio for printable table tents, sticker sheets and window decals, multi-language menus, and Postgres row-level security isolating every restaurant's data.",
    metrics: [
      { label: 'Menus', value: 'QR-based' },
      { label: 'Dashboard', value: 'Live updates' },
      { label: 'Privacy', value: 'Walled off per venue' },
    ],
    tech: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Zod'],
    cover: '/images/fast-menu1.png',
    images: fastMenuImages,
    link: 'https://fastmenu-app.netlify.app/',
    ownProduct: true,
  },
  {
    id: 'saakie',
    name: 'SAAKIE',
    subtitle: 'Online saree store',
    category: 'Online store',
    summary: 'An online store for sarees and ethnic wear: customers pay by UPI or card, and the owner runs orders and stock from one screen.',
    description:
      'Full-stack e-commerce platform for premium Indian sarees and ethnic wear. Advanced product catalogue with filtering, dual payment gateways (Stripe and Razorpay), an admin dashboard with real-time analytics and inventory management, role-based sign-in, Cloudinary image optimisation, wishlist, reviews and ratings, order tracking and an Instagram feed.',
    metrics: [
      { label: 'Admin', value: 'Full dashboard' },
      { label: 'Payments', value: 'Stripe + Razorpay' },
      { label: 'Logins', value: 'Staff & customers' },
    ],
    tech: ['Next.js 14', 'TypeScript', 'MongoDB', 'Prisma', 'Clerk', 'Stripe', 'Cloudinary'],
    cover: ['/images/saakie1.png', '/images/saakie3.png', '/images/saakie6.png'],
    images: [
      '/images/saakie1.png',
      '/images/saakie3.png',
      '/images/saakie2.png',
      '/images/saakie4.png',
      '/images/saakie5.png',
      '/images/saakie6.png',
      '/images/saakie7.png',
      '/images/saakie8.png',
      '/images/saakie9.png',
      '/images/saakie10.png',
      '/images/saakie11.png',
    ],
    link: 'https://saakiebyknk.in',
  },
  {
    id: 'built-environment',
    name: 'BuiltEnvironment Studio',
    subtitle: 'Websites for builders',
    category: 'Builders & real estate',
    summary: 'A website for builders where buyers tour a flat in 360°, turn a 3D tower around and try finishes before they visit.',
    description:
      'Marketing and demo site for a web agency serving architects, civil engineers, builders and interior designers. The headline feature is an interactive 3D flat and society showcase with three browser-native tiers: 360° room-to-room tours, an orbitable 3D tower with a live finish configurator, and a photoreal LiDAR show-flat walkthrough with an AR model view.',
    metrics: [
      { label: 'Showcase', value: '3D tower + AR' },
      { label: 'Tours', value: '360° walkthroughs' },
      { label: 'Show flat', value: 'Photoreal walkthrough' },
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'React Three Fiber', 'Three.js', 'Framer Motion'],
    cover: '/images/built-environment1.png',
    images: [
      '/images/built-environment1.png',
      '/images/built-environment2.png',
      '/images/built-environment3.png',
      '/images/built-environment5.png',
    ],
    link: 'https://built-env.vercel.app/',
  },
  {
    id: 'ai-ambassador',
    name: 'AI Ambassador',
    subtitle: 'AI assistant for hotels and venues',
    category: 'Hotels & venues · AI',
    summary: 'An assistant that answers guests on WhatsApp day and night and handles check-ins for hotels, rentals and venues.',
    description:
      'AI-powered platform for hotels, vacation rentals, event venues and nonprofits. Each sector gets its own assistant that answers guest and attendee questions around the clock on WhatsApp, automates check-ins and workflows, and coordinates vendors and tasks. It also offers dynamic pricing and demand forecasting, a unified analytics dashboard, GDPR-ready security, role-based access for multiple businesses, and integrations with PMS, booking engines, ticketing tools, CRMs and donation platforms.',
    metrics: [
      { label: 'Sectors', value: '4 industries' },
      { label: 'Assistant', value: '24/7 on WhatsApp' },
      { label: 'Access', value: 'Multi-business roles' },
    ],
    tech: ['Next.js', 'OpenAI', 'Prisma', 'MongoDB', 'Twilio'],
    cover: '/images/ai-ambassador-1.webp',
    images: [
      '/images/ai-ambassador-1.webp',
      '/images/ai-ambassador-2.webp',
      '/images/ai-ambassador-3.webp',
      '/images/ai-ambassador-4.webp',
    ],
    link: 'https://ai-ambassador-website.vercel.app/',
  },
  {
    id: 'wa-campaigns',
    name: 'WhatsApp Campaigns',
    subtitle: 'WhatsApp marketing tool',
    category: 'WhatsApp marketing',
    summary: 'Send offers to your customers on WhatsApp, answer replies from one shared inbox, and track the results.',
    description:
      'Multi-tenant SaaS for creating and running WhatsApp marketing campaigns at scale on the Twilio WhatsApp Business API. Businesses send bulk messages built from 500+ ready-made templates, handle replies in a shared inbox, embed chat widgets on their websites, and connect other systems through API keys and webhooks. Includes team and user access management, billing and an activity log for auditing. New workspaces start on a shared sender with free messages, then connect their own branded WhatsApp number.',
    metrics: [
      { label: 'Templates', value: '500+' },
      { label: 'Messaging', value: 'Official WhatsApp' },
      { label: 'Built for', value: 'Many businesses' },
    ],
    tech: ['Next.js', 'Twilio', 'WhatsApp Business API', 'Webhooks'],
    cover: '/images/wa-campaigns-1.webp',
    images: [
      '/images/wa-campaigns-1.webp',
      '/images/wa-campaigns-2.webp',
      '/images/wa-campaigns-3.webp',
      '/images/wa-campaigns-4.webp',
    ],
    link: 'https://www.wa-campaigns.com/',
  },
  {
    id: 'msg2ai',
    name: 'MSG2AI',
    subtitle: 'WhatsApp and SMS with an AI assistant',
    category: 'Business messaging · AI',
    summary: 'Message many customers at once on WhatsApp and SMS, with an AI assistant that replies and reports that show what worked.',
    description:
      'SaaS platform for businesses to send SMS and WhatsApp messages at scale with AI-powered assistants. Features broadcast campaigns, multi-LLM support (OpenAI, Gemini, Groq, Claude), real-time analytics, sentiment analysis and role-based access control.',
    metrics: [
      { label: 'Messaging', value: 'SMS & WhatsApp' },
      { label: 'AI', value: '5+ AI services' },
      { label: 'Built for', value: 'Many businesses' },
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Node.js', 'MongoDB', 'Prisma', 'Twilio'],
    cover: '/images/msg2ai-dashboard.png',
    images: [
      '/images/msg2ai-dashboard.png',
      '/images/msg2ai-broadcast-messages.png',
      '/images/msg2ai-messaging-logs.png',
      '/images/msg2ai-simulator.png',
    ],
    link: 'https://dev.msg2ai.xyz/',
  },
  {
    id: 'captain-kiddo',
    name: 'Captain Kiddo',
    subtitle: 'Early-learning app for ages 3–6',
    category: 'Learning app',
    summary: 'A playful learning app for small children, with tracing practice, songs and a progress page for parents.',
    description:
      'Gamified, audio-first Progressive Web App that teaches children aged 3–6 numbers, alphabets, colours, animals, shapes and more. Each module has three difficulty tiers with tap-to-speak audio, animations and celebrations. Includes finger-tracing handwriting practice, sing-along songs with synced lyrics, lullabies with a sleep timer, and bedtime stories. A PIN-protected parent dashboard tracks progress and daily goals, and a Razorpay flow unlocks paid modules. Installable and offline-ready.',
    metrics: [
      { label: 'Audience', value: 'Ages 3–6' },
      { label: 'Payments', value: 'Razorpay' },
      { label: 'App', value: 'Installs from the browser' },
    ],
    tech: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'MongoDB', 'Razorpay'],
    cover: ['/images/captain-kiddo-1.png', '/images/captain-kiddo-2.png', '/images/captain-kiddo-3.png'],
    images: [
      '/images/captain-kiddo-1.png',
      '/images/captain-kiddo-2.png',
      '/images/captain-kiddo-3.png',
      '/images/captain-kiddo-4.png',
      '/images/captain-kiddo-5.png',
      '/images/captain-kiddo-6.png',
    ],
  },
  {
    id: 'ai2story',
    name: 'AI2Story',
    subtitle: 'Turns a story idea into a video',
    category: 'AI video',
    summary: 'Type a story idea and get a short narrated video, with pictures and a voiceover made by AI.',
    description:
      'Open-source platform that turns text prompts into polished short video stories. It generates structured scenes with AI, creates images, produces natural voiceovers with text-to-speech, and composes the final video with Ken Burns effects and crossfade transitions, all on free APIs.',
    metrics: [
      { label: 'AI', value: 'Gemini + TTS' },
      { label: 'Video', value: 'Auto-composed' },
      { label: 'Running cost', value: 'Free tools only' },
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'MongoDB', 'Prisma', 'Zustand', 'FFmpeg'],
    cover: '/images/ai2story_main.png',
    images: [
      '/images/ai2story_main.png',
      '/images/ai2story_login.png',
      '/images/ai2story_createNewStory.png',
      '/images/ai2story_storyFormFilled.png',
      '/images/ai2story_storySetting.png',
      '/images/ai2story_generatedScene.png',
      '/images/ai2story_defaultTemplate.png',
      '/images/ai2story_sidePanel.png',
    ],
    link: 'https://ai2story.vercel.app/',
  },
  {
    id: 'excellidraw',
    name: 'Excellidraw',
    subtitle: 'Shared online whiteboard',
    category: 'Online whiteboard',
    summary: 'A drawing board several people can use at the same time, with AI help built in.',
    description:
      'Collaborative drawing application with sign-in, real-time multi-user collaboration and AI-powered features, built for a smooth, fast drawing experience in the browser.',
    metrics: [
      { label: 'Sync', value: 'Real-time' },
      { label: 'AI', value: 'Built in' },
      { label: 'Users', value: 'Multi-user' },
    ],
    tech: ['Next.js', 'TypeScript', 'Prisma', 'MongoDB'],
    cover: '/images/excelledraw01.png',
    images: [
      '/images/excelledraw01.png',
      '/images/excelledraw02.png',
      '/images/excelledraw03.png',
      '/images/excelledraw04.png',
      '/images/excelledraw05.png',
      '/images/excelledraw06.png',
    ],
    link: 'https://excellidraw.vercel.app/',
  },
  {
    id: 'buddies',
    name: 'Buddies',
    subtitle: 'Group trip planner',
    category: 'Travel app',
    summary: 'Plan trips with friends: shared itineraries, invitations and fair bill-splitting.',
    description:
      'A trip planner built around group travel. Smart trip grouping (past, active, upcoming and drafts, with a countdown to the next trip), email invitations, automatic place insights, a day-by-day itinerary timeline, and a bill-splitting algorithm that settles shared expenses in the fewest payments. Multi-language with dark mode throughout.',
    metrics: [
      { label: 'Travel', value: 'Group trips' },
      { label: 'Expenses', value: 'Smart bill split' },
      { label: 'Status', value: 'In development' },
    ],
    tech: ['Next.js 14', 'TypeScript', 'MongoDB', 'Prisma', 'Better Auth', 'Cloudinary', 'Resend'],
    cover: '/images/buddies-preview.png',
    images: ['/images/buddies-preview.png'],
    status: 'In development',
  },
];

// Only things we have built, each linked to the project that shows it.
export const solutions: Solution[] = [
  {
    audience: 'Restaurants, cafés and hotels',
    description: 'QR menus that guests open at the table, and AI assistants that answer their questions on WhatsApp.',
    projectIds: ['fast-menu', 'ai-ambassador'],
  },
  {
    audience: 'Shops and online sellers',
    description: 'Your own online store: customers pay by UPI or card, and you run orders and stock from one screen.',
    projectIds: ['saakie'],
  },
  {
    audience: 'Builders and architects',
    description: 'A website where buyers tour flats in 360°, turn a 3D tower around and try finishes before they visit.',
    projectIds: ['built-environment'],
  },
  {
    audience: 'Sales and marketing teams',
    description: 'Send offers on WhatsApp and SMS, answer replies from one shared inbox with AI help, and see what worked.',
    projectIds: ['msg2ai', 'wa-campaigns'],
  },
  {
    audience: 'Education and kids',
    description: 'A learning app with audio lessons, tracing practice, a progress page for parents and lessons they can unlock.',
    projectIds: ['captain-kiddo'],
  },
];

// Systems we take on but have no case study for yet. Shown as one plain sentence, not as tiles.
// Reads as "Lead and follow-up (CRM), ... and online course systems are built to order."
export const builtToOrder = ['Lead and follow-up (CRM)', 'stock and billing (ERP)', 'job board', 'hotel booking', 'online course'];

export const insights: Insight[] = [
  {
    title: 'How I Built One AI Platform That Talks to OpenAI, Claude, Gemini, and Groq',
    excerpt:
      'A practical look at multi-LLM architecture: what it means, why it saves money, and how it makes AI features more reliable.',
    date: '2026-06-04',
    readTime: '4 min read',
    category: 'AI',
    source: 'Medium',
    url: 'https://medium.com/@akshaychavhan676/how-i-built-one-ai-platform-that-talks-to-openai-claude-gemini-and-groq-and-why-your-business-9b66870263b7',
  },
  {
    title: 'Stop Burning Money on AI Tokens: 8 Techniques That Cut Our LLM Bill Without Hurting Quality',
    excerpt:
      'Token cost is the silent killer of AI features. How we made an AI platform much cheaper to run, with code, trade-offs and what actually worked.',
    date: '2026-06-04',
    readTime: '5 min read',
    category: 'AI',
    source: 'Medium',
    url: 'https://medium.com/@akshaychavhan676/stop-burning-money-on-ai-tokens-8-techniques-that-cut-our-llm-bill-without-hurting-quality-b6611e07a1af',
  },
];

export const projectTypes = [
  'Website for my business',
  'Online store',
  'Fast Menu for my restaurant',
  'Software for my business',
  'AI chatbot',
  'Event invitation',
  'Something else',
];

export const timelines = ['As soon as possible', 'Within a month', '1–3 months', 'Flexible'];
