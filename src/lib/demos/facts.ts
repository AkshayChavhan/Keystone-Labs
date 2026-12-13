import type { DemoFact } from './types';

// Facts quoted on the demo pages. Every one names its publisher and year and links to where it was
// reported, so the presenter can stand behind it. Figures are in crore and lakh, the way customers
// say them. Collected in December 2026: re-check them once or twice a year, and never add a
// number without a source.
//
// Three cautions when quoting these out loud:
// - UPI's share is by number of payments, not by value.
// - Instagram's figure is advertising reach, not a count of monthly users.
// - The 91% "chat with a business" figure is a Kantar study quoted by Meta; say so.
export const FACTS = {
  internetUsers: {
    value: '95 crore+',
    label: 'Indians use the internet actively, and more than half of them live in rural India.',
    source: 'IAMAI and Kantar, Internet in India 2025',
    url: 'https://www.businesstoday.in/technology/news/story/indias-internet-user-base-tops-950-million-as-rural-growth-ai-drive-adoption-513353-2026-01-29',
  },
  indianLanguages: {
    value: '98%',
    label: 'of internet users go online in an Indian language.',
    source: 'IAMAI and Kantar, Internet in India 2024',
    url: 'https://india.entrepreneur.com/news-and-trends/internet-users-in-india-set-to-cross-900-mn-led-by-indic/485634',
  },
  upiMonthly: {
    value: '2,400 crore+',
    label: 'UPI payments were made in a single month, November 2026. About 82 crore a day.',
    source: 'NPCI, November 2026',
    url: 'https://ddindia.co.in/2026/12/upi-transactions-ease-from-festive-high-to-rs-31-13-lakh-crore-in-november/',
  },
  upiShare: {
    value: 'About 87%',
    label: "of India's payment transactions, by count, now happen on UPI.",
    source: 'Reserve Bank of India, Payment Systems Report, first half of 2026',
    url: 'https://newsonair.gov.in/upi-continues-to-dominate-indias-digital-payment-ecosystem-rbi/',
  },
  onlineShoppers: {
    value: '29 to 30 crore',
    label: 'Indians shop online, about double the number five years ago.',
    source: 'Bain & Company with Flipkart, How India Shops Online 2026',
    url: 'https://www.bain.com/insights/how-india-shops-online-2026/',
  },
  smallTownShoppers: {
    value: 'About 65%',
    label: 'of new online shoppers in 2025 came from smaller cities and towns.',
    source: 'Bain & Company with Flipkart, How India Shops Online 2026',
    url: 'https://www.bain.com/insights/how-india-shops-online-2026/',
  },
  whatsappUse: {
    value: 'Nearly 9 in 10',
    label: 'internet users in India use WhatsApp every month.',
    source: 'GWI survey, mid-2026, reported by DataReportal',
    url: 'https://datareportal.com/reports/digital-2027-india',
  },
  chatWithBusiness: {
    value: '91%',
    label: 'of online adults in India chat with a business at least once a week.',
    source: 'Kantar study, 2025, as quoted by Meta',
    url: 'https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/',
  },
  instagramReach: {
    value: '51 crore',
    label: 'people in India can be reached on Instagram.',
    source: "Meta's advertising tools, October 2026, reported by DataReportal",
    url: 'https://datareportal.com/reports/digital-2027-india',
  },
  aggregatorCut: {
    value: '18 to 26%',
    label: 'of an online food order typically goes to the delivery app in commission and fees.',
    source: 'YourStory, July 2025, from industry interviews',
    url: 'https://yourstory.com/2025/07/zomato-swiggy-vs-restaurants-online-food-delivery-ondc-rapido',
  },
  sellOnline: {
    value: 'About 15%',
    label: 'of registered small businesses in India sell online. Most have not started yet.',
    source: 'Bain & Company with Meta, Win with Conversations, 2024',
    url: 'https://www.bain.com/insights/win-with-conversations/',
  },
  whatsappBusiness: {
    value: '1.5 crore',
    label: 'small businesses in India already use WhatsApp Business.',
    source: 'Bain & Company with Meta, Win with Conversations, 2024',
    url: 'https://www.bain.com/insights/win-with-conversations/',
  },
  codReturns: {
    value: '37.5% vs 5.3%',
    label: 'of cash-on-delivery orders came back undelivered, against prepaid orders, on one large courier network.',
    source: 'ClickPost, cash on delivery statistics, 2025-26',
    url: 'https://www.clickpost.ai/blog/cash-on-delivery-statistics-india',
  },
  homeResearch: {
    value: 'About 8 in 10',
    label: 'home buyers surveyed in Bengaluru do their main research online: property portals, Google or AI tools.',
    source: 'Square Yards survey of 538 home buyers, 2026',
    url: 'https://www.squareyards.com/blog/bengaluru-homebuyer-survey-delivery-record',
  },
  screenTime: {
    value: 'Over 60%',
    label: 'of children aged 2 to 5 in a study of 3,624 families spend 2 to 4 hours a day on screens.',
    source: 'BMJ Paediatrics Open, 2025',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41408668/',
  },
} satisfies Record<string, DemoFact>;

export type FactId = keyof typeof FACTS;
