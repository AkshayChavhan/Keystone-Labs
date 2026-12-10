import { SITE } from '../site';
import type { Demo } from './types';

const ASPECT = '408 / 900' as const;

// AI2Story (shown as "StoryForge AI" inside the app): type an idea, get a short narrated video.
// For businesses, coaching classes and creators who need a steady supply of Reels and Shorts.
export const ai2story: Demo = {
  slug: 'ai2story',
  projectId: 'ai2story',
  name: 'AI2Story',
  group: 'apps',
  audience: 'Coaching classes, creators and small brands that post short videos',
  useWhen: 'The owner knows they should post Reels but has no time, camera skills or editor.',
  cardLine: 'Type an idea and get a short narrated video, ready to post.',

  promise: 'Type one line. Get a short video with pictures and a voiceover.',
  intro:
    'AI2Story writes the scenes, makes the pictures, adds a natural voiceover and joins it all into a short video. You do not need a camera, an editor or a voice artist.',
  outcomes: ['A video from a single line of text', 'No camera, editor or voice artist', 'Tall 9:16 format, ready for Reels and Shorts'],
  cover: {
    frame: 'phone',
    aspect: ASPECT,
    images: [
      { src: '/images/ai2story_storyFormFilled.png', alt: 'Create New Story form with a title, a description and a story prompt filled in' },
      { src: '/images/ai2story_generatedScene.png', alt: 'Story editor showing a generated scene with narration and buttons to generate images, voices and video' },
      { src: '/images/ai2story_defaultTemplate.png', alt: 'Story templates such as A Family Reunion and The Chase, each with a Use Template button' },
    ],
  },
  opener:
    'Ask how often they post videos, and what stops them posting more. The usual answers are time, shyness in front of a camera, and the cost of an editor.',

  pains: [
    'You know short videos bring attention, but you have no time to make them.',
    'You are not comfortable in front of a camera.',
    'An editor charges for every video.',
    'You run out of ideas after the first few posts.',
    'Recording a voiceover takes several attempts.',
  ],
  discovery: [
    'How many videos did you post last month? How many did you want to post?',
    'Who makes your videos today, and how long does one take?',
    'What would you explain to customers if making a video were easy?',
  ],

  chapters: [
    {
      id: 'app',
      label: 'The app',
      who: 'Making a video',
      frame: 'phone',
      ask: 'What is the first story or tip you would turn into a video?',
      screens: [
        {
          image: '/images/ai2story_storyFormFilled.png',
          alt: 'Create New Story form with a title, a description and a story prompt filled in',
          aspect: ASPECT,
          title: 'Start with an idea in your own words',
          today: 'A blank screen and no idea where to begin.',
          points: ['Give it a title and a few lines', 'Say who it is for', 'Change anything later'],
          say: 'They type what the video is about, the way they would tell a friend. That is all the writing they do.',
          quick: true,
        },
        {
          image: '/images/ai2story_storySetting.png',
          alt: 'Story settings with genre, tone, target audience, length in seconds, image style and a 9:16 aspect ratio',
          aspect: ASPECT,
          title: 'Choose the mood, the length and the look',
          today: 'Explaining what you want to an editor takes three calls.',
          points: ['Funny, serious, for kids or adults', 'Length in seconds', 'Cartoon or cinematic pictures, tall 9:16 shape'],
          say: 'Twenty seconds, funny, for kids, cartoon style. Four choices, and the tall shape that fits Reels and Shorts.',
        },
        {
          image: '/images/ai2story_generatedScene.png',
          alt: 'Story editor with a generated scene, its narration text, and buttons to regenerate, generate images, generate voices and compose the video',
          aspect: ASPECT,
          title: 'It writes the scenes. You stay the editor.',
          today: 'Writing a script is the part everyone puts off.',
          points: ['Scenes and narration written for you', 'Edit any line, or regenerate it', 'Pictures and voice added with one tap each'],
          say: 'Here is the first scene it wrote, with the narration. If they do not like a line, they change it. Then one tap for pictures, one for voice, one for the video.',
          quick: true,
        },
        {
          image: '/images/ai2story_defaultTemplate.png',
          alt: 'Story templates by genre, such as Drama, Thriller and Fairy Tale, each with a Use Template button',
          aspect: ASPECT,
          title: 'No idea today? Start from a template',
          today: 'You run out of ideas after a few posts.',
          points: ['Ready story templates by type', 'Search for a topic', 'Change the details to make it yours'],
          say: 'On a day with no ideas, they pick a template and change the names and details.',
          quick: true,
        },
      ],
    },
  ],
  screensNote: 'These are real screens from the AI2Story app, where the product appears under the name StoryForge AI.',

  results: [
    { before: 'A video needs a camera, an editor and a free afternoon.', after: 'A video starts from a few typed lines.' },
    { before: 'Writing a script is the hard part.', after: 'Scenes and narration are written for you to edit.' },
    { before: 'Recording a voiceover takes many attempts.', after: 'A natural voice is added for you.' },
    { before: 'You post when you find time.', after: 'You can post regularly.' },
  ],
  factIds: ['instagramReach', 'internetUsers', 'indianLanguages'],

  steps: [
    { title: 'Try the live app', description: 'Open it on your phone and make a first video.' },
    { title: 'Tell us what you need', description: 'Your kind of videos, your language, your brand colours and logo.' },
    { title: 'We shape it for you', description: 'We set up a version that fits your business, or add it to your existing website or app.' },
    { title: 'Start posting', description: 'We show you how to make and download videos, and stay available for changes.' },
  ],
  pricing: {
    title: 'Quoted after a short call',
    text: 'The live app is free to try. A version shaped for your business, or built into your own website, is quoted once we know what you need.',
  },

  objections: [
    {
      q: 'Will the videos look fake?',
      a: 'The pictures are illustrated, not filmed, and people can tell. It suits stories, tips and explanations. For showing your real shop, your real products or your own face, a phone camera is still better, and we will say so.',
    },
    {
      q: 'Does it work in Hindi or Marathi?',
      a: 'Tell us the languages you post in. We test them with you before you rely on it.',
    },
    {
      q: 'I am not technical.',
      a: 'If you can type a WhatsApp message, you can start a video. The app does the rest in a few taps.',
    },
    {
      q: 'What does each video cost to make?',
      a: 'The app is built on free AI services, so the running cost is low. For heavy use we explain the limits and options before you commit.',
    },
  ],

  close: {
    title: 'Make your first video with us.',
    text: 'Message us on WhatsApp with one thing you would like to explain to your customers. We show you the video it becomes.',
    whatsappMessage: `Hi ${SITE.name}, I saw the AI2Story demo. I would like a video about: `,
  },
  live: { url: 'https://ai2story.vercel.app/', label: 'Open the live app' },
};
