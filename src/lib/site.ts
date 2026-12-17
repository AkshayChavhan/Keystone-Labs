// Brand and contact details live here, so changing the name, email or links is a one-file edit.

const WHATSAPP_NUMBER = '919764750567';
// The brand name, used everywhere. Renaming the studio starts here.
const NAME = 'Make Me Online';

export const SITE = {
  name: NAME,
  // The logo shows shortName in bold, then nameSuffix in a lighter weight.
  shortName: 'Make Me',
  nameSuffix: 'Online',
  // The public address. Canonical links, the sitemap and social tags are all built from it.
  // NEXT_PUBLIC_SITE_URL overrides it (for a staging copy, say). Netlify keeps serving the site at its
  // own netlify.app address too; next.config.ts redirects that address here.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://makemeonline.in').replace(/\/+$/, ''),
  headline: 'Get your business online.',
  tagline:
    'Websites, online stores (your own, like Flipkart, Myntra or Meesho), QR menus and simple software for local businesses. You tell us how your business works; we build it and show you how to use it.',
  description:
    `${NAME} builds websites, online stores, business software and AI chatbots for businesses in Pune, across India and abroad. Makers of Fast Menu, QR digital menus for restaurants.`,
  /** Search-result snippet for the home page (~155 characters). */
  metaDescription:
    `QR menus for restaurants and online stores for Instagram sellers, plus websites and business software. ${NAME} sets it up and shows you how to run it.`,
  location: 'Pune, India',
  serving: 'Working with clients in India and worldwide',

  // Forwarded to the studio's inbox by ImprovMX. The forwarding rule lives there, not in this project.
  email: 'hello@makemeonline.in',
  phoneDisplay: '+91 97647 50567',
  whatsappNumber: WHATSAPP_NUMBER,

  formspreeEndpoint: 'https://formspree.io/f/xaqdqdpg',

  founder: {
    name: 'Akshay Chavhan',
    role: 'Founder',
    // Path to a square photo in /public, e.g. '/images/founder.jpg'. While empty, the About card shows initials.
    photo: '',
    linkedin: 'https://linkedin.com/in/akshay-chavhan',
    github: 'https://github.com/AkshayChavhan',
  },

  fastMenu: {
    name: 'Fast Menu',
    // The app itself, on its own Netlify site (separate repo: fast_menu). Owners sign up and sign in
    // here, and the live demo menus are here too. The old netlify.app and vercel.app addresses
    // forward to it.
    appUrl: 'https://menu.makemeonline.in/',
  },
} as const;

export function whatsappLink(message = `Hi ${SITE.name}, I'd like to get my business online.`) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Opens the phone's dialler. The WhatsApp number takes calls too. */
export const callLink = `tel:+${SITE.whatsappNumber}`;

/** The page with every project. */
export const WORK_PATH = '/work';

// Links start with "/" so they work from every page, not just the home page.
export const NAV_LINKS = [
  { label: 'For restaurants', href: '/fast-menu' },
  // Same path as SELLERS_PATH in pages.ts (not imported here, because pages.ts imports this file).
  { label: 'For Instagram sellers', href: '/instagram-sellers' },
  { label: 'Our work', href: WORK_PATH },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const;
