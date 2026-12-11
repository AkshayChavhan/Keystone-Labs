import { SITE } from '../site';
import type { Demo } from './types';

const DIR = '/images/demo';

// MSG2AI, for businesses that answer the same customer questions all day. The screens are cleaned
// copies of the product's dashboard (public/images/demo/msg2ai-*.jpg): browser bars cropped off,
// and names and phone numbers blurred.
export const msg2ai: Demo = {
  slug: 'msg2ai',
  projectId: 'msg2ai',
  name: 'MSG2AI',
  group: 'messaging',
  audience: 'Clinics, coaching classes, service businesses and hotels',
  useWhen: 'Staff answer the same questions on WhatsApp all day, or messages at night go unanswered.',
  cardLine: 'An AI assistant that answers customers on WhatsApp and SMS, day and night.',

  promise: 'Every customer message gets an answer, even at midnight.',
  intro:
    'MSG2AI puts an assistant on your WhatsApp and SMS number. It answers the questions customers ask every day, from your own information, and hands over to your staff when a person is needed.',
  outcomes: ['Answers in seconds, at any hour', 'Your staff handle only what needs a person', 'Every conversation recorded'],
  cover: {
    frame: 'laptop',
    aspect: '1400 / 703',
    images: [{ src: `${DIR}/msg2ai-logs.jpg`, alt: 'Messaging logs with counts of conversations, messages, response time and answered questions' }],
  },
  opener:
    'Ask them to open the business WhatsApp and scroll through yesterday\'s messages with you. Count how many are the same three or four questions: timings, fees, address, availability.',

  pains: [
    'The same questions all day: timings, fees, address, "is it available?"',
    'Messages that come at night are answered the next morning, if at all.',
    'Whoever holds the phone is always replying instead of working.',
    'When that person is on leave, nobody replies.',
    'You have no record of what customers asked, or what they were told.',
  ],
  discovery: [
    'How many messages does the business get in a day? Who answers them?',
    'Which three questions do you answer most often?',
    'What happens to a message that comes at 11 at night?',
  ],

  chapters: [
    {
      id: 'product',
      label: 'The product',
      who: 'What you manage',
      frame: 'laptop',
      ask: 'If the assistant answered your top three questions, how much of the day would that free up?',
      screens: [
        {
          image: `${DIR}/msg2ai-dashboard.jpg`,
          alt: 'Dashboard listing AI assistants, with buttons to create a new assistant and a menu of tools',
          aspect: '1400 / 788',
          title: 'An assistant for each branch or business',
          today: 'One phone, one person, every question.',
          points: ['An assistant that knows your own information', 'Works on WhatsApp and SMS', 'One login for all your branches'],
          say: 'Each card is one assistant. You give it your information: timings, services, prices, address. The names here are blurred because they belong to test accounts.',
          quick: true,
        },
        {
          image: `${DIR}/msg2ai-simulator.jpg`,
          alt: 'Message simulator with a form on the left and a phone showing a WhatsApp chat on the right',
          aspect: '1400 / 788',
          title: 'Test every answer before customers see it',
          today: 'You worry about what a machine might say to your customer.',
          points: ['Try real questions on a practice phone', 'Fix an answer before it goes live', 'Nothing reaches customers until you are happy'],
          say: 'This is the part that removes the fear. Type a customer\'s real question here and see the reply on the practice phone. Change it until it sounds like you.',
          quick: true,
        },
        {
          image: `${DIR}/msg2ai-logs.jpg`,
          alt: 'Message analytics: total conversations, messages, average response time, positive and negative sentiment, and questions with no answer found',
          aspect: '1400 / 703',
          title: 'See every conversation, and how it went',
          today: 'You have no idea what customers asked yesterday.',
          points: ['How many conversations, and how fast the reply', 'Which questions had no answer', 'Whether customers left happy or unhappy'],
          say: 'Look at "No answer found". Those are the questions to teach it next. And "average response time" here is five seconds.',
          quick: true,
        },
        {
          image: `${DIR}/msg2ai-broadcast.jpg`,
          alt: 'Broadcast messages table with scheduled date, message and delivery status for each broadcast',
          aspect: '1400 / 607',
          title: 'Send one message to many customers',
          today: 'A holiday notice means messaging people one by one.',
          points: ['Schedule a message for a date and time', 'See whether it was delivered', 'Surveys to collect feedback'],
          say: 'Closed on a festival, new batch starting, camp next Sunday. Write it once, pick the time, and it goes to the whole group. Numbers are blurred here.',
        },
      ],
    },
  ],
  screensNote:
    'These are real screens from the MSG2AI dashboard, used with test accounts. Names and phone numbers are blurred.',

  results: [
    { before: 'Customers wait for an answer.', after: 'Common questions are answered in seconds.' },
    { before: 'Night-time messages wait until morning.', after: 'The assistant replies at any hour.' },
    { before: 'One person spends the day replying.', after: 'Staff step in only when a person is needed.' },
    { before: 'No record of what was asked.', after: 'Every conversation is saved and counted.' },
  ],
  factIds: ['chatWithBusiness', 'whatsappUse', 'internetUsers'],

  steps: [
    { title: 'Share your common questions', description: 'Send us the questions customers ask and the answers you give.' },
    { title: 'We set up the assistant', description: 'It learns from your own information, and only answers what you allow.' },
    { title: 'You test it', description: 'Try your customers\' real questions in the simulator until the answers are right.' },
    { title: 'Go live', description: 'The assistant starts replying, and hands over to your team when needed.' },
  ],
  pricing: {
    title: 'Quoted for your business',
    text: 'The cost depends on how many conversations you have each month. We estimate the monthly running cost before you commit, so you know what to expect.',
    note: 'WhatsApp and SMS providers charge for messages separately. We include those in the estimate.',
  },

  objections: [
    {
      q: 'What if it gives a customer a wrong answer?',
      a: 'It answers from the information you give it, and we limit it to the topics you allow. We test it against real customer questions before it goes live. When it does not know, it hands over to your team instead of guessing.',
    },
    {
      q: 'My customers want to talk to a person.',
      a: 'They still can. The assistant handles the simple, repeated questions and passes everything else to your staff, who see the full conversation.',
    },
    {
      q: 'Will it work on my existing WhatsApp number?',
      a: 'It connects through the official WhatsApp Business service. We check your number with you and tell you clearly what is needed before you start.',
    },
    {
      q: 'I am not technical. Can I change the answers myself?',
      a: 'We set it up with you and show you how to test and change answers. If you prefer, send us the changes and we make them.',
    },
    {
      q: 'What does it cost every month?',
      a: 'It depends on how many conversations you have. We estimate the monthly cost, including message charges, before you commit.',
    },
  ],

  close: {
    title: 'Send us your five most common questions.',
    text: 'Message us on WhatsApp with the questions your customers ask most. We show you how the assistant would answer them, and what it would cost.',
    whatsappMessage: `Hi ${SITE.name}, I saw the MSG2AI demo. The questions my customers ask most are: `,
  },
};
