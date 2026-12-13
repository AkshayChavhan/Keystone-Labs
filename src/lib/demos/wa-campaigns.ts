import { SITE } from '../site';
import type { Demo } from './types';

// WhatsApp Campaigns, for any business with a list of customers it wants to bring back. The
// screens are from the product's own site (wa-campaigns.com); the phone previews in them use
// sample businesses, not clients.
export const waCampaigns: Demo = {
  slug: 'wa-campaigns',
  projectId: 'wa-campaigns',
  name: 'WhatsApp Campaigns',
  group: 'messaging',
  audience: 'Shops, salons, clinics, restaurants and event organisers',
  useWhen: 'The owner has customer numbers but only forwards offers one by one.',
  cardLine: 'Send offers, reminders and updates on WhatsApp to your whole customer list, and track them.',

  promise: 'Bring your old customers back, on the app they open every day.',
  intro:
    'You already have your customers\' numbers. WhatsApp Campaigns sends them offers, reminders and updates as proper branded messages with buttons, to everyone at once, and shows you who replied.',
  outcomes: ['One message to your whole list', 'Replies in one shared inbox', 'A record of what was sent, and to whom'],
  cover: {
    frame: 'laptop',
    aspect: '1440 / 900',
    images: [{ src: '/images/wa-campaigns-1.webp', alt: 'WhatsApp Campaigns home page with a phone showing a branded WhatsApp message with buttons' }],
  },
  opener:
    'Ask how they tell customers about a new offer today. Usually it is a status update or forwards sent one at a time. Ask how many customers they have in total, and how many came back last month.',

  pains: [
    'You have hundreds of customer numbers, and no easy way to message them all.',
    'Your offer goes out as a plain forward, and looks like every other forward.',
    'Replies land on one person\'s phone. If they are busy, the customer waits.',
    'You do not know who saw the offer or who came because of it.',
    'Customers who bought once never hear from you again.',
  ],
  discovery: [
    'How many customer numbers do you have saved? Where are they: a phone, a register, a billing system?',
    'When did you last message all of them? What happened?',
    'Who replies when customers message the shop, and what happens when that person is on leave?',
  ],

  chapters: [
    {
      id: 'product',
      label: 'The product',
      who: 'How it works',
      frame: 'laptop',
      ask: 'Which message would you send first: an offer, a reminder, or a thank-you?',
      screens: [
        {
          image: '/images/wa-campaigns-1.webp',
          alt: 'A phone showing a WhatsApp message from a business with picture cards and buttons such as View pass and Add to calendar',
          aspect: '1440 / 900',
          title: 'Messages that look like your brand',
          today: 'Your offer is a plain forward that customers scroll past.',
          points: ['Your name and photos in the message', 'Buttons the customer can tap', 'Sent through the official WhatsApp Business service'],
          say: 'Look at the phone. That is a WhatsApp message, but it has pictures and buttons. The customer taps instead of typing. This is what your offer would look like.',
          quick: true,
        },
        {
          image: '/images/wa-campaigns-3.webp',
          alt: 'A searchable library of more than 500 message templates, filtered by industry, goal and tone',
          aspect: '1440 / 900',
          title: 'Start from a ready message, not a blank screen',
          today: 'You are not sure what to write, so you do not send anything.',
          points: ['500+ ready templates', 'Search by your type of business', 'Change the words, keep the design'],
          say: 'You do not have to write from scratch. Find a template for your kind of business, change the name and the offer, and send.',
          quick: true,
        },
        {
          image: '/images/wa-campaigns-2.webp',
          alt: 'A list of what one WhatsApp chat can handle: check-in, quick replies, offers and handing over to a person',
          aspect: '1440 / 900',
          title: 'One chat handles questions, bookings and offers',
          today: 'Customers ask something simple and wait hours for an answer.',
          points: ['Quick-reply buttons for common questions', 'Offers inside the same chat', 'Hands over to your staff at any time'],
          say: 'The example here is a hotel, but the idea is the same for a salon or a clinic. Simple questions get a tap-to-answer reply. Anything else goes to a person.',
        },
        {
          image: '/images/wa-campaigns-4.webp',
          alt: 'Use cases by type of business: events, hospitality, marketing agencies, nonprofits, SaaS and consulting',
          aspect: '1440 / 900',
          title: 'Made for your kind of business',
          today: 'You are told to "do WhatsApp marketing" but nobody says what to send.',
          points: ['Booking confirmations and reminders', 'Offers and festival greetings', 'Follow-ups after a visit or purchase'],
          say: 'Pick the box closest to their business and read two of the uses out loud. Then ask which one they would send this week.',
          quick: true,
        },
      ],
    },
  ],
  screensNote:
    'These screens are from the WhatsApp Campaigns website. The businesses shown inside the phone previews are samples. The platform also includes a shared inbox for replies, team logins, a chat button for your website and a log of every message sent.',

  results: [
    { before: 'Offers are forwarded one customer at a time.', after: 'One campaign reaches your whole list.' },
    { before: 'Plain text that looks like spam.', after: 'A branded message with photos and buttons.' },
    { before: 'Replies sit on one person\'s phone.', after: 'Your team answers from one shared inbox.' },
    { before: 'You cannot tell what was sent or who replied.', after: 'Every campaign is recorded and tracked.' },
  ],
  factIds: ['whatsappUse', 'chatWithBusiness', 'whatsappBusiness'],

  steps: [
    { title: 'Tell us about your customers', description: 'How many you have, where their numbers are, and what you want to tell them.' },
    { title: 'We set up your workspace', description: 'You start on a shared sender with free messages, to try it.' },
    { title: 'Send your first campaign', description: 'Choose a template, add your offer and send it to customers who agreed to hear from you.' },
    { title: 'Connect your own number', description: 'When you are ready, messages go out from your own branded WhatsApp number.' },
  ],
  pricing: {
    title: 'Quoted for your business',
    text: 'The cost depends on how many customers you message and how often. Tell us on WhatsApp and we send a clear quote before you commit to anything.',
    note: 'WhatsApp itself charges businesses for each marketing message delivered through its official service. We show you the current rate before you send, so you can plan what a campaign will cost.',
  },

  objections: [
    {
      q: 'I already send offers from my WhatsApp Business app. Why do I need this?',
      a: 'For a small list, the app is fine, and you can keep using it. This is for when the list grows: ready templates, messages with buttons, replies shared across your team and a record of what was sent.',
    },
    {
      q: 'Does WhatsApp charge for these messages?',
      a: 'Yes. WhatsApp charges businesses for each marketing message delivered through its official service. We show you the current rate before you send anything, so there are no surprises.',
    },
    {
      q: 'Will my number get blocked for sending bulk messages?',
      a: 'Blocks usually happen to unofficial bulk-sending tools. This uses the official WhatsApp Business service with approved templates, and you send only to customers who agreed to receive messages from you.',
    },
    {
      q: 'I do not have my customers\' numbers in one place.',
      a: 'That is common. We help you bring them together from your phone, your billing system or a spreadsheet before the first campaign.',
    },
    {
      q: 'Will customers find it annoying?',
      a: 'They will if you send too often, or send things they do not care about. A useful message once in a while, such as a reminder, a real offer or an order update, is welcome. Customers can opt out at any time.',
    },
  ],

  close: {
    title: 'Send your first campaign with us.',
    text: 'Message us on WhatsApp with what you sell and roughly how many customers you have. We suggest a first message and show you what it would cost.',
    whatsappMessage: `Hi ${SITE.name}, I saw the WhatsApp Campaigns demo and want to message my customers. My business is: `,
  },
  live: { url: 'https://www.wa-campaigns.com/', label: 'Open the product site' },
};
