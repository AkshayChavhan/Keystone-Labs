// Articles published on the site at /insights/<slug>.
//
// Workflow: Claude drafts, the founder reviews. A draft only renders in local development
// (`npm run dev`), with a "Draft" banner. It is left out of production pages, the sitemap and
// llms.txt until its status is changed to 'published' (and `date` set to the publish day).
//
// Body format: a small Markdown subset (## / ### headings, paragraphs, "- " and "1. " lists,
// **bold**, [links](/path)). See components/article/Markdown.tsx.

export interface Article {
  slug: string;
  title: string;
  /** Search-result snippet, ~150–160 characters. */
  description: string;
  /** YYYY-MM-DD */
  date: `${number}-${number}-${number}`;
  readTime: string;
  category: string;
  status: 'draft' | 'published';
  body: string;
}

export const articles: Article[] = [
  {
    slug: 'qr-menu-for-restaurants-guide',
    title: 'QR menus for restaurants: a practical guide for owners in India',
    description:
      'What a QR digital menu is, why restaurants and cafés switch, what to look for before choosing one, and how to roll it out without annoying guests.',
    date: '2026-10-23',
    readTime: '6 min read',
    category: 'Restaurants',
    status: 'draft',
    body: `
A QR menu is a menu your guests open on their own phone by scanning a code on the table. No app, no login: the camera reads the code and the menu opens in the browser. For a restaurant, café, bar or hotel it replaces most printed menus, and, done well, it is easier to keep up to date than paper ever was.

This guide covers why owners switch, what separates a good QR menu from a frustrating one, and how to roll it out.

## Why restaurants switch to QR menus

**Prices and dishes change more often than menus get reprinted.** Ingredient costs move, seasonal dishes come and go, and every change on paper means a reprint or a pen correction. With a digital menu you change it once and every table sees the new version.

**Sold-out dishes stop causing awkward moments.** When the kitchen runs out of something, staff can mark it unavailable from a phone, so guests stop ordering it.

**Photos sell food.** Most guests decide faster when they can see the dish. A digital menu can show photos for every item without making a printed menu heavy and expensive.

**One menu, several languages.** In tourist areas, or anywhere with a mixed crowd, the same menu can be shown in more than one language.

**Clear dietary information.** Veg and non-veg marking, allergens, spice levels and tags such as Jain or vegan help guests choose with confidence, and cut down on repeated questions to staff.

## What to look for before choosing a QR menu

1. **No app download.** If guests have to install anything, many won't bother. Scanning should open the menu immediately in the browser.
2. **Fast on mobile data.** Guests are often on patchy 4G. A heavy PDF menu that takes ten seconds to load is worse than paper.
3. **Built for phones.** Large, readable text, easy scrolling and categories that are quick to jump between. A scanned PDF of your paper menu does not count.
4. **Easy edits from your phone.** Changing a price or marking a dish sold out should take seconds, not a call to a developer.
5. **Photos, tags and filters.** Dish photos, veg/non-veg marking, allergen badges and filters such as vegan or gluten-free.
6. **Print-ready QR codes.** Table tents, stickers or window decals you can print, so codes look professional and last.
7. **Your data stays yours.** Your menu, photos and prices should belong to you, and your data should be kept separate from other restaurants on the same platform.

## Common mistakes to avoid

- **Using a PDF as the "digital menu".** It is slow to load, hard to read on a phone and still needs re-uploading every time something changes.
- **Hiding the QR code.** Place it where every guest can see it without moving things around, and keep it clean and undamaged.
- **Removing every printed menu overnight.** Keep a few printed menus for guests who prefer them, especially older guests or anyone whose phone battery has died.
- **Letting it go out of date.** A digital menu that shows yesterday's prices is worse than a paper one. Make updating it part of the daily routine.

## How to roll it out

1. **Start with your current menu.** Add categories and dishes first, then photos for your most popular items.
2. **Add tags and allergens.** Veg/non-veg, spice level and allergen information prevent most repeated questions.
3. **Test on a few phones.** Open it on an older Android phone over mobile data, not just on office Wi-Fi.
4. **Print the codes.** Put them on every table and at the entrance.
5. **Brief your staff.** Show them how to mark dishes sold out and how to help guests who have trouble scanning.
6. **Review it weekly.** Check prices, add new dishes and remove ones that are no longer served.

## Where Fast Menu fits

We built [Fast Menu](/fast-menu) to do exactly the above: guests scan and browse with no app, owners edit prices and mark dishes sold out from their phone, and the QR studio produces print-ready table tents and stickers. If you run a restaurant, café or hotel and want to see it in action, try the [live demo](https://fastmenu-app.netlify.app/) or [get in touch](/#contact).
`,
  },
  {
    slug: 'choose-website-developer-pune',
    title: 'How to choose a website developer in Pune: 10 questions to ask before you hire',
    description:
      'Ten practical questions for Pune business owners hiring a website developer or agency, plus the warning signs that should make you think twice.',
    date: '2026-10-23',
    readTime: '7 min read',
    category: 'Websites',
    status: 'draft',
    body: `
Pune has no shortage of website developers, from freelancers to large agencies. Prices and quality vary widely, and it is hard to tell from a sales call who will actually deliver. These ten questions help you compare options fairly, whoever you end up hiring.

## 1. Can I see websites you've built that are live today?

Screenshots are easy to fake or borrow. Ask for links to live websites, open them on your phone and check how quickly they load and how easy they are to use. Ask which part of each project the developer actually did.

## 2. Who will actually build my website?

Some agencies sell the project and pass the work to someone else. That can be fine, but you should know who is doing the work and who you will talk to when you need changes.

## 3. How will it work on phones?

Most of your visitors will arrive on a phone. Ask how the site will look and perform on a mid-range Android phone over mobile data, not just on a big laptop screen.

## 4. How will people find it on Google?

A good developer should explain the basics without jargon: page titles and descriptions, fast loading, a sitemap, structured data, Google Search Console and a Google Business Profile for local searches. Be wary of anyone who guarantees a number-one ranking. Nobody can promise that.

## 5. Who will own the domain, hosting and code?

Register the domain in your own name, with your own email address, and make sure you can access the hosting account. If the relationship ends, you should be able to take your website with you.

## 6. Can I update it myself?

Ask how you will change text, photos, prices or menus after launch, and whether that needs the developer every time. Either answer can be fine, but agree on it up front.

## 7. How will enquiries reach me?

Contact forms, click-to-call and WhatsApp buttons should be set up and tested, with enquiries going straight to the right inbox or phone. A beautiful website that loses enquiries is a costly mistake.

## 8. What exactly is included in the quote?

Compare like with like: the number of pages, design revisions, copywriting, photos, contact forms, search setup, hosting, domain and support after launch. A cheaper quote that leaves out half of these is not really cheaper.

## 9. What happens after launch?

Ask who fixes things if something breaks, how updates are handled and what ongoing support costs, if anything. Websites need occasional care: security updates, content changes and small improvements.

## 10. How will we communicate during the project?

Agree on how often you will get updates, whether you will see work in progress on a preview link, and how feedback will be handled. Clear communication prevents most project problems.

## Warning signs to watch for

- **Guaranteed first-page rankings.** No honest developer can promise this.
- **No live examples.** Only screenshots, or examples they will not let you visit.
- **The domain registered in their name.** It should always be yours.
- **A price before they understand your business.** Good quotes come after good questions.
- **No clear answer about support after launch.**

## Working with us

We are a Pune-based studio building websites, web apps and online stores, and we are happy to answer every question on this list. See our [business website service](/services/business-websites), look at [our work](/#work), or [tell us about your project](/#contact).
`,
  },
];

const isDev = process.env.NODE_ENV === 'development';

/** Articles visible in this build: published ones everywhere, drafts only in local development. */
export function visibleArticles() {
  return articles
    .filter((article) => article.status === 'published' || isDev)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const publishedArticles = () => articles.filter((article) => article.status === 'published');

export const getArticle = (slug: string) => visibleArticles().find((article) => article.slug === slug);
