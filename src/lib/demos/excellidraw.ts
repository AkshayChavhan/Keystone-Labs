import { SITE } from '../site';
import type { Demo } from './types';

const DIR = '/images/demo';

// Excellidraw (shown as "Sketchboard" inside the app): a shared drawing board. For coaching
// classes, trainers and teams. The screens are cleaned copies in public/images/demo/, with the
// browser bar cropped off and the signed-in email blurred.
export const excellidraw: Demo = {
  slug: 'excellidraw',
  projectId: 'excellidraw',
  name: 'Excellidraw',
  group: 'apps',
  audience: 'Coaching classes, trainers and teams that explain with drawings',
  useWhen: 'A teacher or team explains on a physical whiteboard and loses it when it is wiped.',
  cardLine: 'A shared online whiteboard: draw together live, and keep every board.',

  promise: 'A whiteboard your whole class can see, and nobody has to wipe.',
  intro:
    'Excellidraw is a drawing board in the browser. Several people draw on it at the same time, from different places, and every board is saved under your login to open again tomorrow.',
  outcomes: ['Everyone draws on the same board, live', 'Every board is saved', 'Opens in the browser, nothing to install'],
  cover: {
    frame: 'laptop',
    aspect: '1359 / 692',
    images: [{ src: `${DIR}/excellidraw-canvas.jpg`, alt: 'A whiteboard with a hand-drawn Learn python heading and arrows branching from it' }],
  },
  opener:
    'Ask how they explain a difficult idea today: a whiteboard, paper, or a screen share. Then ask what happens to that explanation after the class or meeting ends.',

  pains: [
    'The whiteboard is wiped, and the explanation is gone.',
    'Students who join online cannot see the board properly.',
    'Photos of the board are blurry and sit in someone\'s gallery.',
    'Only one person can draw; everyone else watches.',
    'Diagrams for notes are redrawn from scratch every batch.',
  ],
  discovery: [
    'When you explain something with a diagram, where does that diagram end up?',
    'Do you teach or meet with people who are not in the same room?',
    'How often do you draw the same thing again for a new batch or a new client?',
  ],

  chapters: [
    {
      id: 'board',
      label: 'The board',
      who: 'Using the board',
      frame: 'laptop',
      ask: 'What is the first thing you would draw on it for your students or team?',
      screens: [
        {
          image: `${DIR}/excellidraw-canvas.jpg`,
          alt: 'A whiteboard with a hand-drawn heading and arrows, and a toolbar of shapes, lines, text and stickers',
          aspect: '1359 / 692',
          title: 'Explain anything on a shared board',
          today: 'Online, you talk over slides. Nobody sees your thinking.',
          points: ['Shapes, arrows, text and freehand drawing', 'Several people draw at the same time', 'Looks hand-drawn, so it feels like a real board'],
          say: 'It looks like a marker on a board, on purpose. A teacher draws while students watch from home, and a student can come up and draw too.',
          quick: true,
        },
        {
          image: `${DIR}/excellidraw-stickers.jpg`,
          alt: 'A panel of stickers such as a star, heart, tick, cross, light bulb and warning sign',
          aspect: '739 / 578',
          title: 'Stickers that make a point land',
          today: 'A plain diagram does not hold a young student\'s attention.',
          points: ['Ticks, crosses, stars and warning signs', 'Emoji too', 'Stickers that move, to draw the eye'],
          say: 'A tick for the right answer, a warning sign on the common mistake. Small things, but students remember them.',
        },
        {
          image: `${DIR}/excellidraw-layers.jpg`,
          alt: 'A list of every item on the board, with a search box, and one item selected',
          aspect: '465 / 420',
          title: 'Find anything on a busy board',
          today: 'A full board becomes a mess nobody can read.',
          points: ['A list of every item on the board', 'Search and jump to it', 'Tidy up without starting again'],
          say: 'After an hour of teaching the board is full. This list finds any box or note and takes you straight to it.',
        },
        {
          image: `${DIR}/excellidraw-drawings.jpg`,
          alt: 'My drawings window showing two saved boards with small previews and a New button',
          aspect: '1169 / 615',
          title: 'Every board saved under your login',
          today: 'The board is wiped and tomorrow you start again.',
          points: ['All your boards in one place', 'Open last week\'s board and carry on', 'Export a board to share it'],
          say: 'Yesterday\'s lesson is still here. Open it, add today\'s part, and share it with the batch.',
          quick: true,
        },
      ],
    },
  ],
  screensNote: 'These are real screens from the Excellidraw app, where the product appears under the name Sketchboard. The signed-in email address is blurred.',

  results: [
    { before: 'The board is wiped after every class.', after: 'Every board is saved and can be reopened.' },
    { before: 'Online students cannot see the board.', after: 'Everyone sees the same board, live.' },
    { before: 'One person draws, the rest watch.', after: 'Several people draw at the same time.' },
    { before: 'The same diagram is redrawn for every batch.', after: 'Draw it once and reuse it.' },
  ],
  factIds: ['internetUsers', 'indianLanguages', 'whatsappUse'],

  steps: [
    { title: 'Try the live app', description: 'Open it in your browser and draw your first board.' },
    { title: 'Tell us how you teach or work', description: 'How many people, in the room or online, and what you draw most.' },
    { title: 'We set it up for you', description: 'With your name and logins, or built into your own website or app.' },
    { title: 'Start using it', description: 'We show your team how it works and stay available for changes.' },
  ],
  pricing: {
    title: 'Quoted after a short call',
    text: 'The live app is free to try. A version with your own name and logins, or a board built into your own platform, is quoted once we know what you need.',
  },

  objections: [
    {
      q: 'We already use a physical whiteboard.',
      a: 'Keep it for the room. This is for what the room cannot do: students who join from home, and boards you want to keep and reuse.',
    },
    {
      q: 'Do students need to install anything?',
      a: 'No. It opens in the browser on a phone, tablet or laptop.',
    },
    {
      q: 'Is drawing with a mouse or a finger not difficult?',
      a: 'Boxes, arrows and typed text do most of the work, so neat handwriting is not needed. On a tablet with a pen it feels close to a real board.',
    },
    {
      q: 'Can it carry our institute\'s name?',
      a: 'Yes. A version built for you carries your name and has logins for your teachers and students.',
    },
  ],

  close: {
    title: 'Try a board with your own class or team.',
    text: 'Message us on WhatsApp with how you teach or work today. We tell you how a shared board would fit.',
    whatsappMessage: `Hi ${SITE.name}, I saw the Excellidraw demo and want a shared whiteboard for: `,
  },
  live: { url: 'https://excellidraw.vercel.app/', label: 'Open the live app' },
};
