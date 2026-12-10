# Make Me Online

Marketing website for Make Me Online (formerly Keystone Lab), a digital product studio (websites, SaaS, AI integration, e-commerce) and maker of Fast Menu.

Built with Next.js 16, React 19, Tailwind CSS 4 and Framer Motion. Live at https://keystone-lab.netlify.app (no custom domain yet).

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000 (draft articles are visible here)
npm run build   # production build
npm run lint
```

## Pages

| Page | Route | Content lives in |
| --- | --- | --- |
| Home | `/` | `src/app/page.tsx`, `src/components/sections/` |
| Service pages | `/services/<slug>` | `src/lib/pages.ts` (`servicePages`) |
| Fast Menu product page | `/fast-menu` | `src/lib/pages.ts` (`fastMenuPage`) |
| Pune page | `/web-development-pune` | `src/lib/pages.ts` (`punePage`) |
| Case studies | `/work/<project id>` | `src/lib/content.ts` (`projects`) |
| Articles | `/insights`, `/insights/<slug>` | `src/lib/articles.ts` |
| AI summary | `/llms.txt` | generated from the data above |
| Sales demos | `/demo`, `/demo/<slug>` | `src/lib/demos/` (one file per demo) |

## Where to edit

| What | File |
| --- | --- |
| Brand name, tagline, email, WhatsApp, booking link, form endpoint | `src/lib/site.ts` (the name is the `NAME` constant) |
| Services, Fast Menu features, projects, solutions, Medium posts | `src/lib/content.ts` |
| Service / Fast Menu / Pune page copy and FAQs | `src/lib/pages.ts` |
| Articles | `src/lib/articles.ts` |
| Search metadata and structured data | `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| Colours (Stone & Ember palette) and fonts | `src/app/globals.css` |
| Logo (arch with ember keystone) | `src/components/brand/Logo.tsx`, `src/app/icon.svg` |
| Project screenshots | `public/images/` |

## Sales demos

`/demo` is for our own team: a hub that lists a guided demo for each product, organised by the kind of business the customer runs. `/demo/<slug>` walks through one product with real screenshots, for showing a customer in person on a phone, tablet or laptop.

| Demo | Route |
| --- | --- |
| Fast Menu | `/demo/fastmenu` |
| AI Ambassador | `/demo/ai-ambassador` |
| Online store (Saakie) | `/demo/saakiebyknk` |
| WhatsApp Campaigns | `/demo/wa-campaigns` |
| MSG2AI | `/demo/msg2ai` |
| BuiltEnvironment Studio | `/demo/built-environment` |
| Captain Kiddo | `/demo/captain-kiddo` |
| AI2Story | `/demo/ai2story` |
| Excellidraw | `/demo/excellidraw` |
| Buddies (in development, no screens yet) | `/demo/buddies` |

- **Presenting.** "Present" fills the screen; arrow keys, swipe or the Next button move between screens; tapping a screenshot zooms in. "Quick" keeps only the screens marked `quick` for a two-minute version. A link ending in `#screen-7` opens on that screen.
- **Notes.** "Notes on" shows what to say on each screen and which questions to ask. Turn it off before handing the device to a customer. The choice is remembered on that device.
- **Editing.** Each demo is one file in `src/lib/demos/`; `types.ts` explains every field. Fast Menu and the store demo take their screenshot text, plans and prices from `src/lib/pages.ts`, so those are edited in one place.
- **Facts.** Every number on a demo page comes from `src/lib/demos/facts.ts`, with its source. Re-check them once or twice a year, and do not add a number without a source.
- **Screenshots.** `public/images/demo/` holds cleaned copies of a few screenshots (browser bars cropped, names, phone numbers and an email address blurred).
- **Search engines.** The demo pages are marked `noindex` in `src/app/demo/layout.tsx` and left out of the sitemap. They hide the site's navbar and footer (`src/components/layout/SiteChrome.tsx`).
- **Short addresses** such as `/demo/fast-menu` or `/demo/saakie` redirect to the right demo (`src/lib/demos/aliases.ts`).

## Publishing an article

1. Draft articles have `status: 'draft'` and only show in `npm run dev`, with a "Draft" banner.
2. Review the text at `http://localhost:3000/insights`.
3. Set `status: 'published'` and `date` to the publish day (`YYYY-MM-DD`), then deploy. It then appears on `/insights`, in the sitemap and in `llms.txt`.

## Environment variables (Netlify → Site configuration → Environment variables)

| Variable | When |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Once a domain is bought, e.g. `https://example.com`. Defaults to the netlify.app address. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | The `content` value of Google Search Console's HTML-tag verification. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | The `content` value of Bing Webmaster Tools' `msvalidate.01` tag. |

## Before launch

- [ ] Buy a domain, add it in Netlify and make it the primary domain (the netlify.app address then redirects to it), and set `NEXT_PUBLIC_SITE_URL`.
- [ ] Create a business email (e.g. `hello@<domain>`) and update `email` in `src/lib/site.ts`.
- [ ] Add a Calendly / Cal.com link to `bookingUrl`. Until then, "Book a call" opens an email draft.
- [ ] Optional: create a separate Formspree form for Make Me Online so inquiries don't mix with portfolio messages.

## Deploy

Netlify builds from `main` automatically (it detects Next.js and uses Node 22 from `.nvmrc`). No environment variables are required to build.
