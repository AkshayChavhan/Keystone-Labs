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
  headline: 'Run your whole business from one screen.',
  tagline:
    'Websites, online stores (your own, like Flipkart, Myntra or Meesho), QR menus and simple software for local businesses. You tell us how your business works; we build it and show you how to use it.',
  description:
    `${NAME} builds websites, online stores, business software and AI chatbots for businesses in Pune, across India and abroad. Makers of Fast Menu, QR digital menus for restaurants.`,
  /** Search-result snippet for the home page (~155 characters). */
  metaDescription:
    `${NAME} designs and builds business websites, SaaS platforms, AI chatbots and e-commerce stores for businesses in Pune, across India and worldwide.`,
  location: 'Pune, India',
  serving: 'Working with clients in India and worldwide',

  // TODO: switch to a branded address (e.g. hello@<domain>) once the domain is bought.
  email: 'akshaychavhan676@gmail.com',
  phoneDisplay: '+91 97647 50567',
  whatsappNumber: WHATSAPP_NUMBER,

  // TODO: paste a Calendly (or Cal.com) link here. While empty, "Book a call" opens an email draft.
  bookingUrl: '',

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
    demoUrl: 'https://fastmenu-app.netlify.app/',
  },
} as const;

export function whatsappLink(message = `Hi ${SITE.name}, I'd like to talk about a project.`) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function bookingLink() {
  if (SITE.bookingUrl) return SITE.bookingUrl;
  const subject = encodeURIComponent(`Book a discovery call with ${SITE.name}`);
  const body = encodeURIComponent(
    'Hi,\n\nI would like to book a free discovery call.\n\nA few times that suit me:\n- \n- \n\nAbout my project:\n',
  );
  return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
}

// Links start with "/" so they work from every page, not just the home page.
export const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Fast Menu', href: '/fast-menu' },
  // Same path as SELLERS_PATH in pages.ts (not imported here, because pages.ts imports this file).
  { label: 'Instagram sellers', href: '/instagram-sellers' },
  { label: 'Work', href: '/#work' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const;
