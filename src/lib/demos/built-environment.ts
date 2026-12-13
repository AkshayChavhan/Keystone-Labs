import { SITE } from '../site';
import type { Demo } from './types';

// BuiltEnvironment Studio, for builders, developers, architects and interior designers. The
// screens are from the live site (built-env.vercel.app), cropped to the part each one is about.
// The live 3D showcase still uses sample projects, so say so when you open it.
export const builtEnvironment: Demo = {
  slug: 'built-environment',
  projectId: 'built-environment',
  name: 'BuiltEnvironment Studio',
  group: 'property',
  audience: 'Builders, developers, architects and interior designers',
  useWhen: 'The builder sells from brochures and a sample flat, or has buyers who cannot visit the site.',
  cardLine: 'A project website where buyers walk through the flat in 3D before it is built.',

  promise: 'Let buyers walk through the flat before a brick is laid.',
  intro:
    'A project website with 360° room tours, a 3D tower where buyers click a flat to see it, and a walkthrough of your show flat. It opens in the phone\'s browser, so a buyer in another city can see the project tonight.',
  outcomes: ['Buyers see the flat from anywhere', 'Serious buyers arrive at the site already informed', 'Your firm looks established online'],
  cover: {
    frame: 'laptop',
    aspect: '1122 / 620',
    images: [{ src: '/images/built-environment1.png', alt: 'Website headline: Websites and 3D that win work in the built environment' }],
  },
  opener:
    'Ask how a buyer first hears about the project, and what they see before they visit the site. Ask how many of their enquiries come from people who live in another city or abroad.',

  pains: [
    'Buyers compare several projects online before they call anyone.',
    'A brochure and a floor plan do not show what the flat feels like.',
    'Buyers from other cities and abroad cannot visit the site.',
    'A sample flat is expensive, and shows only one layout.',
    'Site visits are spent explaining basics instead of closing.',
  ],
  discovery: [
    'What does a buyer see of your project before they visit the site?',
    'How many of your enquiries come from outside the city?',
    'On a site visit, how much time goes in explaining the layout and how much in discussing the booking?',
  ],

  chapters: [
    {
      id: 'product',
      label: 'The website',
      who: 'What your buyers see',
      frame: 'laptop',
      ask: 'Which of your current projects would you show this way first?',
      screens: [
        {
          image: '/images/built-environment1.png',
          alt: 'Website headline: Websites and 3D that win work in the built environment, with buttons to see the 3D showcase or request a quote',
          aspect: '1122 / 620',
          title: 'A website that makes your firm look established',
          today: 'Buyers search your name and find a portal listing, or nothing.',
          points: ['Your projects, past and current', 'Works on every phone', 'Enquiries come to you directly'],
          say: 'Before a buyer trusts a builder with their savings, they look the builder up. This is what they should find.',
          quick: true,
        },
        {
          image: '/images/built-environment2.png',
          alt: 'A panel for builders titled Sell the flat before a brick is laid, in 3D, listing a clickable 3D tower, 360 degree tours and a show-flat walkthrough',
          aspect: '1227 / 560',
          title: 'Buyers choose a flat by clicking the building',
          today: 'A floor plan on paper means little to most families.',
          points: ['Click a floor in the 3D tower to pick a flat', '360° tours of every type of flat', 'Availability and price on click'],
          say: 'The buyer turns the building around, clicks the seventh floor and sees that flat, its price and whether it is available. The whole family can do this at home.',
          quick: true,
        },
        {
          image: '/images/built-environment5.png',
          alt: 'Three choices for viewing a project: 360 degree tours, a 3D tower and a scanned show flat',
          aspect: '1153 / 380',
          title: 'Three ways to show a project',
          today: 'One sample flat shows one layout, to people who can travel to it.',
          points: ['360° tours: walk room to room', '3D tower: click any flat', 'Show flat: a scan of the real one'],
          say: 'A 2 BHK and a 3 BHK can both be walked through, even if only one sample flat exists. If they have a real show flat, we scan it so buyers abroad can walk it too.',
          quick: true,
        },
      ],
    },
  ],
  screensNote:
    'These screens are from the BuiltEnvironment Studio website. The projects shown in its live 3D showcase are samples, not client projects.',

  results: [
    { before: 'Buyers see a brochure and a floor plan.', after: 'They walk through the flat on their phone.' },
    { before: 'Buyers outside the city cannot visit.', after: 'They see the same tour from anywhere.' },
    { before: 'One sample flat, one layout.', after: 'Every type of flat can be shown.' },
    { before: 'Site visits start from zero.', after: 'Buyers arrive already knowing the layout.' },
  ],
  factIds: ['homeResearch', 'internetUsers', 'whatsappUse'],

  steps: [
    { title: 'A short call', description: 'We understand the project, the unit types and who your buyers are.' },
    { title: 'You share plans and photos', description: 'Floor plans, renders, and photos or a scan of the show flat if there is one.' },
    { title: 'We build the site and tours', description: 'You get a preview link and can ask for changes.' },
    { title: 'Launch', description: 'Share the link in your ads, on WhatsApp and with your channel partners.' },
  ],
  pricing: {
    title: 'Quoted for your project',
    text: 'A website alone costs less than one with 3D tours, and the tours depend on how many unit types you want to show. After a short call we send a clear scope and quote before any work starts.',
  },

  objections: [
    {
      q: 'Buyers still want to visit the site.',
      a: 'They should, and they will. This does not replace the visit. It means the buyer who comes has already seen the layout, and the family members who could not come have seen it too.',
    },
    {
      q: 'We already list on the property portals.',
      a: 'Keep the listings. A portal shows your project next to your competitors. Your own site shows only your project, in full, and the enquiry comes straight to you.',
    },
    {
      q: 'Does the buyer need a special app or a headset?',
      a: 'No. It opens in the phone\'s browser from a link, the same way a website does.',
    },
    {
      q: 'Our project is not built yet. What can you show?',
      a: 'We build the tours from your plans and renders, so buyers can walk a flat that does not exist yet. If you already have a show flat, we scan the real one.',
    },
    {
      q: 'Is the website also useful for architects and interior designers?',
      a: 'Yes. For them it is a portfolio of finished work that brings enquiries, with the same 360° tours for projects they want to show off.',
    },
  ],

  close: {
    title: 'Show us one project. We will show you how buyers would see it.',
    text: 'Message us on WhatsApp with your project name and a floor plan. We tell you what the site and tours would include, and what they would cost.',
    whatsappMessage: `Hi ${SITE.name}, I saw the BuiltEnvironment demo and want a website with 3D tours for my project: `,
  },
  live: { url: 'https://built-env.vercel.app/', label: 'Open the live site' },
};
