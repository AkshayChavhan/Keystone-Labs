import { SITE } from '../site';
import type { Demo } from './types';

// AI Ambassador, for hotels, homestays, villas and event venues. The screens are from the
// product's own website. Screens 2 to 4 are shown cropped to the part that matters.
export const aiAmbassador: Demo = {
  slug: 'ai-ambassador',
  projectId: 'ai-ambassador',
  name: 'AI Ambassador',
  group: 'food',
  audience: 'Hotels, homestays, villas and event venues',
  useWhen: 'Guests message at all hours with the same questions, and the front desk cannot keep up.',
  cardLine: 'A guest assistant on WhatsApp that answers questions and handles check-in, day and night.',

  promise: 'Your guests get an answer at 2 a.m. You get to sleep.',
  intro:
    'AI Ambassador is an assistant for your property on WhatsApp. It answers guest questions around the clock, helps with check-in, and passes jobs to your staff, so the front desk is free for the guests standing in front of it.',
  outcomes: ['Guest questions answered at any hour', 'Check-in details sorted before arrival', 'Fewer calls to the front desk'],
  cover: {
    frame: 'laptop',
    aspect: '1440 / 900',
    images: [{ src: '/images/ai-ambassador-1.webp', alt: 'AI Ambassador home page with cards for vacation rentals, events, hotels and nonprofits' }],
  },
  opener:
    'Ask who answers the phone and WhatsApp at night, and what guests ask most before they arrive. For a homestay owner it is usually the owner, personally, every night.',

  pains: [
    'Guests ask the same things every day: check-in time, directions, Wi-Fi, breakfast.',
    'Messages at night wake you up, or wait until morning.',
    'The front desk is on the phone while a guest stands waiting.',
    'A request is passed on by word of mouth, and forgotten.',
    'One slow or half answer, and the guest books somewhere else.',
  ],
  discovery: [
    'Who replies to guests after 10 at night?',
    'What are the five questions every guest asks before arriving?',
    'When a guest asks for an extra towel or a late checkout, how does the request reach the right person?',
  ],

  chapters: [
    {
      id: 'product',
      label: 'The product',
      who: 'How it works',
      frame: 'laptop',
      ask: 'Which guest questions would you hand over to the assistant first?',
      screens: [
        {
          image: '/images/ai-ambassador-1.webp',
          alt: 'AI Ambassador home page with cards for vacation rentals, events, hotels and nonprofits',
          aspect: '1440 / 900',
          title: 'A guest assistant built for hospitality',
          today: 'Guests message at all hours and wait for a reply.',
          points: ['Answers guests on WhatsApp, day and night', 'Made for hotels, rentals and venues', 'No app for the guest to install'],
          say: 'The guest uses WhatsApp, which is already on their phone. They ask, and they get an answer straight away, in the middle of the night too.',
          quick: true,
        },
        {
          image: '/images/ai-ambassador-3.webp',
          alt: 'Three cards: Hotels and Resorts, Vacation Rentals and Event Venues, each listing what the assistant does',
          aspect: '1440 / 760',
          title: 'It knows what kind of property you run',
          today: 'A general chatbot gives general answers.',
          points: ['Hotels: guest questions and check-in', 'Villas and homestays: messages and maintenance alerts', 'Venues: attendee questions and coordination'],
          say: 'Point to their type of property and read its list. A homestay does not need what a banquet hall needs.',
          quick: true,
        },
        {
          image: '/images/ai-ambassador-2.webp',
          alt: 'Six feature cards including assistants for each sector, automated operations, analytics and integrations',
          aspect: '1440 / 760',
          title: 'Questions, check-ins and staff tasks in one place',
          today: 'Requests travel by phone call and memory.',
          points: ['Answers FAQs and handles check-in', 'Sends tasks to the right staff member', 'One dashboard for all your properties'],
          say: 'Two cards matter most for a small property: the assistant that answers, and the one that passes jobs to staff. The rest is there when they grow.',
        },
        {
          image: '/images/ai-ambassador-4.webp',
          alt: 'Three steps: instant setup, smart learning and measurable results, beside a video preview',
          aspect: '1440 / 700',
          title: 'Quick to start, and you can measure it',
          today: 'New software usually means weeks of setup.',
          points: ['Set up with your own property details', 'Improves as guests ask more', 'Reports show what it handled'],
          say: 'We set it up with their property\'s details. After a few weeks the report shows how many questions it answered without anyone picking up the phone.',
          quick: true,
        },
      ],
    },
  ],
  screensNote: 'These screens are from the AI Ambassador website.',

  results: [
    { before: 'Night messages wait until morning.', after: 'Guests get an answer at any hour.' },
    { before: 'The front desk answers the same questions all day.', after: 'The assistant answers them; staff look after guests.' },
    { before: 'Requests are passed on by word of mouth.', after: 'Each request goes to the right person as a task.' },
    { before: 'You do not know what guests keep asking.', after: 'Reports show the questions and how they were handled.' },
  ],
  factIds: ['chatWithBusiness', 'whatsappUse', 'internetUsers'],

  steps: [
    { title: 'Tell us about your property', description: 'Rooms, timings, rules, directions and the questions guests ask.' },
    { title: 'We set up your assistant', description: 'It answers from your own details, on your WhatsApp number.' },
    { title: 'You test it as a guest', description: 'Message it yourself and correct anything before guests see it.' },
    { title: 'Go live', description: 'Guests get answers straight away, and your staff get the tasks.' },
  ],
  pricing: {
    title: 'Quoted for your property',
    text: 'The cost depends on the number of rooms or properties and how many guest conversations you have. We send a clear quote and an estimate of the monthly running cost before you commit.',
  },

  objections: [
    {
      q: 'My guests expect a personal touch.',
      a: 'They still get it. The assistant answers the simple questions so your staff have time for the personal part. Whenever a guest wants a person, it hands over.',
    },
    {
      q: 'What if it tells a guest something wrong?',
      a: 'It answers from the details you give it, and it is limited to the topics you allow. We test it with real guest questions before it goes live. When it is not sure, it passes the guest to your staff.',
    },
    {
      q: 'I run a small homestay. Is this too big for me?',
      a: 'A small property often feels it most, because the owner answers every message personally. We start with only the questions and check-in, and add more if you need it.',
    },
    {
      q: 'Will it bring me more bookings?',
      a: 'We will not promise that. What it does is make sure nobody who messages you is left without a full answer, including people asking before they book.',
    },
    {
      q: 'Does it work with my booking software?',
      a: 'It can connect to property-management and booking systems. Tell us what you use and we check before you commit.',
    },
  ],

  close: {
    title: 'Tell us the questions your guests ask.',
    text: 'Message us on WhatsApp with your property and the questions you answer most. We show you how the assistant would reply.',
    whatsappMessage: `Hi ${SITE.name}, I saw the AI Ambassador demo and want it for my property. My property is: `,
  },
  live: { url: 'https://ai-ambassador-website.vercel.app/', label: 'Open the product site' },
};
