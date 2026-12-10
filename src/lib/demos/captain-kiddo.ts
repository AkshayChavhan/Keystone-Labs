import { SITE } from '../site';
import type { Demo } from './types';

const shot = (n: number) => `/images/captain-kiddo-${n}.png`;
const ASPECT = '1220 / 2712' as const;

// Captain Kiddo, an early-learning app for ages 3 to 6. Shown to preschools, activity centres and
// coaching classes as an example of an app we can build under their own name.
export const captainKiddo: Demo = {
  slug: 'captain-kiddo',
  projectId: 'captain-kiddo',
  name: 'Captain Kiddo',
  group: 'apps',
  audience: 'Preschools, activity centres and parents of 3 to 6 year olds',
  useWhen: 'A school or class wants its own app for parents, or to sell learning content.',
  cardLine: 'A learning app for small children, with a parent dashboard and small in-app payments.',

  promise: 'Screen time that teaches, and a parent who can see it.',
  intro:
    'Captain Kiddo teaches numbers, alphabets, colours, animals and shapes through games and sound. Parents see what the child has learned, and can unlock more for a few rupees. We build apps like this for schools and classes, under their own name.',
  outcomes: ['Children learn by tapping, listening and tracing', 'Parents see real progress', 'Works without internet once installed'],
  cover: {
    frame: 'phone',
    aspect: ASPECT,
    images: [
      { src: shot(1), alt: 'Captain Kiddo home screen with buttons for Numbers, Alphabets, Colours, Animals, Shapes and Fruits' },
      { src: shot(4), alt: 'Parent dashboard listing a child and their progress in each subject' },
      { src: shot(2), alt: 'Numbers section with Easy, Medium and Hard levels' },
    ],
  },
  opener:
    'For a school owner, ask how parents know what their child did in class this week. For a parent, ask what the child watches on the phone today, and for how long.',

  pains: [
    'Small children are on phones anyway, mostly watching videos.',
    'Parents cannot tell what the child has actually learned.',
    'Most learning apps need reading, or fast internet, or a big yearly fee.',
    'A preschool has nothing of its own to give parents for home practice.',
    'Handwriting practice at home means worksheets and a patient adult.',
  ],
  discovery: [
    'What do your children do on a phone today? Who chooses it?',
    'How do parents find out what their child has learned?',
    'Would parents pay a small amount for something made by your school?',
  ],

  chapters: [
    {
      id: 'child',
      label: 'The child',
      who: 'What the child sees',
      frame: 'phone',
      ask: 'Which subject would your children open first?',
      screens: [
        {
          image: shot(1),
          alt: 'Home screen with large colourful buttons for Numbers, Alphabets, Colours, Animals, Shapes, Fruits and Trace Letters',
          aspect: ASPECT,
          title: 'Big buttons a three-year-old can use',
          today: 'Most apps need a child to read before they can start.',
          points: ['Tap to hear every word spoken', 'Numbers, alphabets, colours, animals, shapes', 'Finger tracing for letters'],
          say: 'There is no reading needed. The child taps a picture and hears it. Tracing letters with a finger replaces a worksheet.',
          quick: true,
        },
        {
          image: shot(2),
          alt: 'Numbers section with an Easy level open and Medium and Hard levels locked',
          aspect: ASPECT,
          title: 'Three levels, so every child starts at the right place',
          today: 'One level for everyone is too easy for some and too hard for others.',
          points: ['Easy, medium and hard in every subject', 'Next level opens as the child improves', 'Songs, stories and celebrations along the way'],
          say: 'A three-year-old starts at one to five. A five-year-old goes to twenty. The child earns the next level, which keeps them trying.',
        },
      ],
    },
    {
      id: 'parent',
      label: 'The parent',
      who: 'What the parent sees',
      frame: 'phone',
      ask: 'What would your parents most want to see about their child?',
      screens: [
        {
          image: shot(4),
          alt: 'Parent dashboard with a child profile, an Add a child button and progress for each subject',
          aspect: ASPECT,
          title: 'Parents see progress, not just screen time',
          today: 'A parent hands over the phone and hopes for the best.',
          points: ['Protected by a PIN the child does not know', 'Progress for each child, by subject', 'A daily goal the parent sets'],
          say: 'This is behind a PIN. The parent sees each subject and how far the child has got. Two children in the house get separate profiles.',
          quick: true,
        },
        {
          image: shot(5),
          alt: 'Unlock modules screen with a button to unlock all modules for 39 rupees and single modules for 5 rupees',
          aspect: ASPECT,
          title: 'Small prices parents say yes to',
          today: 'A yearly subscription is a big decision for one app.',
          points: ['Start free, unlock more when ready', 'One subject for ₹5', 'Everything for ₹39'],
          say: 'This is this app\'s own pricing. In an app for your school, you decide what is free, what is paid and how much.',
          quick: true,
        },
        {
          image: shot(6),
          alt: 'Razorpay payment screen with cards, net banking, wallet and pay later options',
          aspect: ASPECT,
          title: 'Payment in a few taps',
          today: 'Collecting small amounts from parents by hand is more trouble than it is worth.',
          points: ['Cards, net banking, wallets and pay later', 'Handled by Razorpay', 'Unlocks straight away'],
          say: 'The parent pays inside the app and the subject opens at once. Nobody has to collect or confirm anything.',
        },
      ],
    },
  ],
  screensNote: 'These are real screens from the Captain Kiddo app, taken on an Android phone.',

  results: [
    { before: 'Children watch videos on the phone.', after: 'They tap, listen, trace and answer.' },
    { before: 'Parents cannot see what was learned.', after: 'A dashboard shows progress in every subject.' },
    { before: 'Learning stops when the internet does.', after: 'The app is installed and works offline.' },
    { before: 'A school has nothing of its own for home practice.', after: 'An app with the school\'s own name and lessons.' },
  ],
  factIds: ['screenTime', 'internetUsers', 'upiMonthly'],

  steps: [
    { title: 'A short call', description: 'We understand your school or class, the age group and what you want children to practise.' },
    { title: 'We design it with you', description: 'Your name, your colours, your subjects. You see the designs before anything is built.' },
    { title: 'We build and test', description: 'You get a link to try it on your own phone, with regular updates.' },
    { title: 'Launch to parents', description: 'Parents install it from a link. We stay available for fixes and new content.' },
  ],
  pricing: {
    title: 'Quoted after a short call',
    text: 'An app built for your school is quoted once we know the subjects, the number of activities and whether parents will pay inside it. You get a clear scope and price before any work starts.',
    note: 'The ₹5 and ₹39 prices on the screens are Captain Kiddo\'s own in-app prices for parents, shown as an example.',
  },

  objections: [
    {
      q: 'Parents are worried about screen time.',
      a: 'They are right to be. Children are already on screens for hours, mostly watching. This is short, active practice a parent can supervise: the child taps, listens and traces, and the parent sets a daily goal and sees what was done.',
    },
    {
      q: 'Does it need the internet?',
      a: 'It is installed on the phone and keeps working offline, which matters where the connection is weak.',
    },
    {
      q: 'Can it be in our own language and syllabus?',
      a: 'An app built for you uses your own content. Tell us the languages and topics you teach and we plan it around them.',
    },
    {
      q: 'Can parents use this app today?',
      a: 'Captain Kiddo is our own app and the screens here are real. Ask us on WhatsApp for the link to try it.',
    },
    {
      q: 'We are a small preschool. Is an app too much for us?',
      a: 'It may be. If you only need to share updates with parents, a simple website or WhatsApp may be enough, and we will tell you so. An app makes sense when you want children practising at home.',
    },
  ],

  close: {
    title: 'Tell us what your children should practise at home.',
    text: 'Message us on WhatsApp with your school or class and the age group. We tell you what an app for you would include.',
    whatsappMessage: `Hi ${SITE.name}, I saw the Captain Kiddo demo and want to talk about a learning app for: `,
  },
};
