# Exora Events

A single landing page built with Next.js, TypeScript and Tailwind CSS.

## Run it

You need Node.js 24 or newer (Node.js 26 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test the finished version:

```bash
npm run build
npm start
```

### On Android (Termux)

The same commands work. Next.js uses webpack there instead of Turbopack, so the first load is slower. If it still picks the wrong one, run `npx next dev --webpack`.

## Before you launch

```bash
npm run check:content
```

This lists every placeholder and brand file that is still missing.

1. **Fill in `content/site.ts`.** All text, packages, services, links and questions are in this one file. Replace everything in `[SQUARE BRACKETS]`.
   - `whatsapp` needs the country code, for example `+91 98765 43210`. Until it is set, WhatsApp buttons open the contact picker.
   - `url` is your live address. It is used for search and social sharing.
   - `price` is free text, so it can also say "Message us for pricing".
2. **Review the FAQ answers.** Each shows a "Draft answer" tag. Set `needsReview: false` once you approve it.
3. **Add your files to `/public`,** then restart the dev server or build again:

| File | Where it shows |
| --- | --- |
| `logo-transparent-for-dark-bg.png` | Navbar, mobile menu and footer |
| `logo-transparent-for-light-bg.png` | Not used yet, because the logo only sits on navy. It is ready as `logoForLight` in `lib/assets.ts` |
| `exora-logo-animation.mp4` | Hero phone, until the first reel is added |
| `reels/reel-1.mp4` to `reel-6.mp4` | Hero phone (first one available) and the reel row |
| `reels/reel-1.jpg` to `reel-6.jpg` | Optional still frames, shown before each video plays |

Anything missing falls back to a simple wordmark or an illustrated scene.

Match each reel's `title` and `scene` in `content/site.ts` to the video in that slot.

### Preparing reels

Aim for under 4 MB each. With ffmpeg:

```bash
ffmpeg -i original.mp4 -vf scale=720:-2 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart public/reels/reel-1.mp4
ffmpeg -i public/reels/reel-1.mp4 -ss 1 -frames:v 1 -q:v 4 public/reels/reel-1.jpg
```

Use music you have the right to publish on a website.

## Folder structure

```
app/                  Page, layout, global styles, fonts, icon, social image, sitemap
components/
  brand/              Logo, rings, spark, social icons
  motion/             Smooth scroll, headings, ring transitions, gold dust, cursor sparks
  sections/           One file per section of the page
  ui/                 Button, accordion and form fields (shadcn style, on Radix)
content/site.ts       All text, packages and services
lib/                  Links, form rules, file checks, animation helpers
public/scenes/        Illustrated placeholder artwork
scripts/              Launch checklist
```

## Changing things later

- **Launch a new service:** change its `status` to `"available"` in `services`.
- **Add a package or question:** add an entry to the list in `content/site.ts`.
- **Add a page:** create `app/your-page/page.tsx`.
- **Colours and type sizes:** the top of `app/globals.css`.

## Libraries

| Library | Used for |
| --- | --- |
| Motion | Heading reveals, magnetic buttons, phone tilt, reel viewer, carousel dot |
| GSAP + ScrollTrigger | Gold lines and ring transitions |
| Lenis | Smooth scrolling, driven by GSAP's ticker |
| Embla Carousel | Swipeable reel row |
| tsParticles | Gold dust in the hero |
| canvas-confetti | Burst after the enquiry form |
| Radix UI | Accordion, dialogs |
| React Hook Form + Zod | Form and validation |
| lucide-react | Interface icons |

- Motion and GSAP never animate the same element.
- GSAP, Lenis, tsParticles, confetti, Zod and the reel viewer load only when needed.
- The marquee, bento grid and shimmer button are hand-built versions of the Magic UI patterns, so there is no extra package.
- The intro and hero headline are plain CSS, so they start before any JavaScript loads.
- Lora and Inter are bundled in `app/fonts` and served with `next/font/local`, so builds do not depend on Google Fonts.
- TypeScript stays on 6 because `eslint-config-next` requires `<6.1.0`, and ESLint stays on 9 because plugins bundled by `eslint-config-next` (`eslint-plugin-react`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`) do not yet declare ESLint 10 peer support.

With "reduce motion" switched on, the intro, smooth scroll, dust, sparks and autoplay are all off.

## Backend & Editable Content (Supabase)

Every visible field on the site — brand name, city, email, phone, WhatsApp number and prefilled message, social links (Instagram, Facebook, YouTube, plus extra `social_links`), SEO metadata, logos, hero video, all reel videos and posters, navigation, section copy, occasions, packages, services, FAQs, and form text — is editable directly in **Supabase**, and every booking enquiry is saved to the `enquiries` table.

If Supabase env vars are not set yet, the site automatically falls back to `content/site.ts` and `/public`.

### Setup

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, run:
   - `supabase/schema.sql` (creates all tables, RLS policies, and the public `media` Storage bucket)
   - `supabase/seed.sql` (loads the starter content so every row is ready to edit)
3. Copy `.env.example` to `.env.local` and paste your **Project URL** and **Publishable key** (or anon key) from **Project Settings → API**:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
   Add the same variables in Vercel **Project Settings → Environment Variables**.

### Editing videos & media from Supabase

1. Go to **Storage → `media`** and upload your files (for example `reels/haldi.mp4`, `posters/haldi.jpg`, `branding/logo-dark.png`).
2. Copy the file's **public URL**.
3. Paste the URL into:
   - **`reels` table** (`video_url`, `poster_url`) to add, edit, reorder (`sort_order`), hide (`is_active`), or feature a reel in the hero phone (`is_featured_hero = true`).
   - **`site_settings` table** to swap the hero phone video directly (`hero_video_url`, `hero_video_poster_url`, `hero_video_title`, or `hero_featured_reel_id`), logos (`logo_dark_url`, `logo_light_url`, `logo_animation_url`), social preview image (`og_image_url`), email, phone, WhatsApp, or social links.

### Instant refresh after editing (optional)

Pages refresh automatically every 60 seconds (`revalidate = 60`). For instant updates when you save in Supabase:

1. Set `REVALIDATION_SECRET` in `.env.local` and Vercel.
2. In Supabase **Database → Webhooks**, add a webhook calling `POST https://your-domain.com/api/revalidate` with header `x-revalidation-secret: <REVALIDATION_SECRET>`.

### Enquiries

When a visitor submits the booking form, `POST /api/enquiries` validates and inserts the row into **`public.enquiries`** (with `status = 'new'`, optional `email` and `notes`), then opens WhatsApp with the same details prefilled.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New, Project** and import it. The defaults are correct.
3. Add your domain, set the same address as `url` in `content/site.ts`, and push again.
