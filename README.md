# C4 — Crystal Clear Cleaning Company

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4, animated with Motion (Framer Motion) for scroll-scrubbed effects, GSAP 3.15 for the loader, page transitions and interactive pieces, and Lenis smooth scrolling.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000, hot reload
```

Production:

```bash
npm run build
npm start
```

All five pages are prerendered as static HTML at build time.

## Where things live

| What | File |
|---|---|
| All copy, services, stats, reviews, cities, contact details | `lib/content.ts` |
| Pages | `app/page.tsx`, `app/services/`, `app/projects/`, `app/about/`, `app/contact/` |
| Header, menu, loader, page transitions, cursor, smooth scroll | `components/Shell.tsx` |
| Scroll-scrubbed animations (Motion) | `lib/scrub.ts` |
| Hover/magnetic effects, wipe-to-clean hero, map, review stack | `lib/fx.ts` |
| Home services cards (hover reveal, Motion) | `components/ServiceCards.tsx` |
| Quote builder (sends to WhatsApp / email) | `components/Estimator.tsx` |
| Gallery filter + lightbox | `components/Gallery.tsx` |
| Theme tokens, breakpoints, custom variants | `app/globals.css` |
| Shared class recipes (`cx`, photo tiles…) | `lib/ui.ts` |
| Photos | `public/img/` |

Animations are wired by `data-*` attributes in the page markup (`data-reveal`, `data-split`, `data-parallax`, `data-count`, `data-marquee`, …), so a new section picks them up just by adding the attribute. All scroll animations are scrubbed: they play forward as you scroll down and rewind as you scroll back up.

## Styling (Tailwind v4)

Styles live on the markup as Tailwind classes. The layout is **desktop-first**: base classes describe the desktop layout and `max-*` variants step it down.

| Variant | Applies below |
|---|---|
| `max-xl:` | 1020px (nav collapses to the menu button) |
| `max-lg:` | 900px (most two-column layouts stack) |
| `max-md:` | 760px |
| `max-sm:` | 640px |
| `max-xs:` | 480px |

Defined in `app/globals.css`:

- **Colours**: `lime`, `ink`, `coal`, `ash`, `bone`, `mute`, `soft`, `line`, `wa` (e.g. `bg-lime`, `text-mute`, `border-line`).
- **Utilities**: `wrap` (page container), `sec` (section padding), `t-display` / `t-h2` / `t-h3` (headings; override size with `[--fs:…]`), `eyebrow`, `lede`, `link-u`, `tone-light` (flips accents on lime/bone sections).
- **Variants**: `menu-open:`, `has-cursor:`, `js:` (state classes on `<html>`), `stack-desk:` (≥1000px wide and ≥760px tall).
- A short plain-CSS section covers what utilities can't reach: Lenis, the range-slider thumb, the ticket notches, the dust texture and the runtime-built coverage map.

Some elements keep plain class names (`hero__panel`, `scard`, `step`, `tcard`, …) with no CSS attached. They are hooks for the animation code in `lib/fx.ts` and `components/Shell.tsx`; don't remove them.

## Deploying

- **Vercel**: import the folder or repo; no settings needed.
- **Any Node host**: `npm run build && npm start`.
- **Plain static hosting (cPanel etc.)**: add `output: "export"` to `next.config.ts`, run `npm run build`, upload the generated `out/` folder.

## SEO, AEO & GEO

| What | Where |
|---|---|
| Site URL, keywords, page metadata helper, schema.org data | `lib/seo.ts` |
| Site-wide meta (robots, Open Graph, Twitter, geo tags, verification) | `app/layout.tsx` |
| Per-page title, description, canonical, keywords | `export const metadata = pageMeta(...)` in each `app/**/page.tsx` |
| Sitemap (with image entries) | `app/sitemap.ts` → `/sitemap.xml` |
| Robots (search engines and AI crawlers allowed) | `app/robots.ts` → `/robots.txt` |
| Plain-text brief for AI assistants | `app/llms.txt/route.ts` → `/llms.txt` |
| FAQ (visible on home + FAQPage schema) | `FAQS` in `lib/content.ts`, `components/Faq.tsx` |
| Share image (1200×630) | `public/og.jpg` |

Structured data on the site: `LocalBusiness` (address, hours 24/7, phone, area served, services), `WebSite`, `Service` ×5, `FAQPage` and `BreadcrumbList`.

**Environment variables (Vercel → Settings → Environment Variables):**
- `NEXT_PUBLIC_SITE_URL` — set to `https://c4cleanings.com` once the domain points at Vercel. Until then the Vercel production domain is used.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` — the codes Google Search Console and Bing Webmaster Tools give you.

## Performance notes

- Photos go through `next/image` (`Img` in `components/Blocks.tsx`): AVIF/WebP at the width each screen needs. Give every new `<Img>` a `sizes` value matching its rendered width, and add the photo's dimensions to `lib/images.ts`.
- The hero headline is painted immediately (under the loader) so it counts as the first meaningful paint; its animation starts when the loader lifts.
- Avoid infinite CSS animations on `box-shadow`, `filter` or layout properties: they repaint every frame. Animate `transform`/`scale`/`opacity` only.

## Contact form (Resend)

The form on `/contact` (`components/ContactForm.tsx`) posts to `app/api/contact/route.ts`, which emails each lead through Resend to info@c4cleanings.com and Crystalclearcleaning.co@gmail.com (`CONTACT.leadEmails` in `lib/content.ts`). It has a hidden spam trap, a minimum fill time and a per-IP limit. Variables are listed in `.env.example`.

## Deploying on Hostinger (Node.js Web App)

1. hPanel → **Websites → Add website → Node.js Web App**, connect the GitHub repo `c4clean` (branch `main`).
2. Framework **Next.js**, Node version **22 or 24**, build command `npm run build`, start command `npm start`.
3. **Environment variables:** `RESEND_API_KEY` (required) and `NEXT_PUBLIC_SITE_URL=https://c4cleanings.com`.
4. Deploy, then attach the domain `c4cleanings.com` to the app.
5. In Resend → Domains, `c4cleanings.com` must show **Verified** (DNS records added in Hostinger → DNS), or emails from `website@c4cleanings.com` are rejected.
