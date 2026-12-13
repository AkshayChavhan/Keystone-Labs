import { SITE } from '../site';
import type { Demo } from './types';

// Buddies, a group trip planner. It is still in development and has no screens of its own yet, so
// this demo has no walkthrough: the page shows what it does as a short list instead. Add
// `cover` and `chapters` here once real screenshots exist.
export const buddies: Demo = {
  slug: 'buddies',
  projectId: 'buddies',
  name: 'Buddies',
  group: 'apps',
  audience: 'Tour operators, travel agents and groups who travel together',
  useWhen: 'A travel business plans group trips over WhatsApp and settles money by hand.',
  cardLine: 'Plan a group trip in one place: the plan, the invitations and who owes whom.',
  status: 'In development. Screens coming soon.',

  promise: 'One place for the whole trip: the plan, the people and the money.',
  intro:
    'Buddies keeps a group trip together. Everyone sees the same day-by-day plan, invitations go out by email, and shared expenses are settled in the fewest payments. It is still being built, so this page shows what it will do.',
  outcomes: ['One shared plan instead of a long chat', 'Shared costs split fairly', 'Past, current and upcoming trips in order'],
  opener:
    'Be clear from the first minute that this one is still in development. Ask how they plan a group trip today, and where it goes wrong: usually the plan is buried in a chat and the money is settled weeks later.',

  pains: [
    'The trip plan is buried in a long WhatsApp group.',
    'Someone always asks "what time do we leave?" again.',
    'One person pays for everything and chases the rest for weeks.',
    'Working out who owes whom takes an evening and a calculator.',
    'After the trip, nobody can find the hotel or the driver\'s number for next time.',
  ],
  discovery: [
    'How do you share the plan for a group trip today?',
    'When several people pay for different things, how is it settled at the end?',
    'How many group trips do you run in a season?',
  ],

  chapters: [],
  features: [
    { title: 'A day-by-day plan', description: 'Every day of the trip on one timeline that the whole group can see.' },
    { title: 'Invitations by email', description: 'Invite the group once. Everyone lands on the same trip.' },
    { title: 'Place information, filled in for you', description: 'Useful details about each place are added automatically.' },
    { title: 'Fair bill splitting', description: 'Enter who paid for what. Buddies works out who owes whom, in the fewest payments.' },
    { title: 'Trips in order', description: 'Past, current, upcoming and draft trips, with a countdown to the next one.' },
    { title: 'Several languages and dark mode', description: 'Built for groups who do not all read the same language.' },
  ],

  results: [
    { before: 'The plan is scattered across a chat.', after: 'One timeline everyone can open.' },
    { before: 'Money is settled by hand, weeks later.', after: 'The app works out the fewest payments to settle up.' },
    { before: 'Every trip starts from zero.', after: 'Past trips stay saved for next time.' },
  ],
  factIds: ['internetUsers', 'upiMonthly', 'whatsappUse'],

  steps: [
    { title: 'Tell us how you plan trips', description: 'Group sizes, how you share plans and how money is handled.' },
    { title: 'We show you where it stands', description: 'An honest look at what works today and what is still being built.' },
    { title: 'Shape it for your business', description: 'If it fits, we plan a version with your name and your kind of trips.' },
    { title: 'Launch', description: 'We deploy it, show your team how it works and stay available afterwards.' },
  ],
  pricing: {
    title: 'Quoted after a short call',
    text: 'Buddies is not on sale yet. If you want a trip planner for your own travel business, we quote it after understanding what you need.',
  },

  objections: [
    {
      q: 'Can I use it today?',
      a: 'Not yet. It is still in development. We can show you where it stands and tell you honestly when it would be ready for your use.',
    },
    {
      q: 'My groups already use WhatsApp.',
      a: 'They can keep chatting there. Buddies holds the things a chat is bad at: the final plan, and the money.',
    },
    {
      q: 'Can it carry my travel company\'s name?',
      a: 'Yes. A version built for a travel business carries its name and its own trips.',
    },
  ],

  close: {
    title: 'Planning group trips for a living? Talk to us.',
    text: 'Message us on WhatsApp with how you run group trips today. We tell you honestly whether Buddies, or something built for you, would help.',
    whatsappMessage: `Hi ${SITE.name}, I saw the Buddies demo and want to talk about a trip planner for: `,
  },
};
