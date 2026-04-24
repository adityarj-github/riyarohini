# Riya Rohini — Social Media Manager Portfolio

A modern, conversion-focused landing page for **Riya Rohini**, a growth-focused
Social Media Manager working with real estate and lifestyle brands.

Built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Motion (Framer Motion)**.

---

## Highlights

- Hero with **headline metrics** (6.7M+ impressions, 464% IG growth, +23% bookings YoY)
- **Growth Case Studies** in Goal → Strategy → Execution → Results format
- **Filterable content gallery** (by platform & format) — Instagram-feed inspired grid
- Achievement-focused **experience timeline**
- Strong **CTA / contact** section with starter-week deliverables
- SEO meta + Open Graph + Twitter cards
- Mobile-first, fully responsive
- Smooth Motion animations + hover micro-interactions
- Custom Tailwind theme (brand pink → purple → gold gradient)

---

## Project structure

```
ria-portfolio/
├── public/
│   ├── robots.txt
│   └── (place Riya-Rohini-CV.pdf here for the Download CV button)
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx          # fonts, metadata, OG
│   │   └── page.tsx            # composes all sections
│   ├── components/
│   │   ├── ui/SectionHeading.tsx
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Marquee.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── CaseStudies.tsx
│   │   ├── ContentGallery.tsx  # filterable grid
│   │   ├── Experience.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/portfolio.ts       # all editable content lives here
│   └── lib/utils.ts
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

All editable content (case studies, gallery items, experience, testimonials,
metrics) lives in **`src/data/portfolio.ts`** — change copy or add a new
case study without touching components.

---

## Setup

Requirements: **Node.js 18.18+** (Node 20 LTS recommended), npm or pnpm.

```bash
# 1. Install
cd ria-portfolio
npm install
# or: pnpm install / yarn install

# 2. Run the dev server
npm run dev
# open http://localhost:3000

# 3. Production build
npm run build
npm run start

# 4. Lint
npm run lint
```

---

## Add the downloadable CV

The hero and contact sections have a **"Download CV"** button that points to
`/Riya-Rohini-CV.pdf`. Drop the PDF file at:

```
public/Riya-Rohini-CV.pdf
```

(Source CV is in the project's `Doc/` folder — copy it over and rename.)

---

## Editing content

Open `src/data/portfolio.ts` — almost everything you'd want to change is there:

| Section           | Variable in `portfolio.ts` |
|-------------------|---------------------------|
| Name / tagline    | `profile`                 |
| Hero metrics      | `heroMetrics`             |
| About / value-prop| `valueProps`              |
| Skills            | `skillCategories`         |
| Case studies      | `caseStudies`             |
| Gallery posts     | `galleryItems`            |
| Experience        | `experience`              |
| Education         | `education`               |
| Testimonials      | `testimonials`            |
| Certifications    | `certifications`          |

Add a new case study by appending a `CaseStudy` object to the `caseStudies`
array — it auto-renders.

Add a new gallery post by appending a `GalleryItem` — filters update
automatically.

---

## Deploy to Vercel

This is a stock Next.js 15 App Router project — Vercel deploys it with zero
config.

**Option A — CLI**

```bash
npm i -g vercel
vercel            # preview deployment
vercel --prod     # production deployment
```

**Option B — GitHub**

1. Push the `ria-portfolio` folder to a new GitHub repo.
2. Visit <https://vercel.com/new>, import the repo.
3. Framework preset is auto-detected as **Next.js**. Click **Deploy**.
4. (Optional) Attach a custom domain in **Project Settings → Domains**.

No environment variables required.

---

## Customising the look

- Brand colors live in `tailwind.config.ts` under `theme.extend.colors.brand`
  (pink, purple, gold) — change once and the whole site re-themes.
- Background gradients (`gradient-hero`, `gradient-brand`,
  `gradient-instagram`) are also in `tailwind.config.ts`.
- Typography uses **Space Grotesk** (display) + **Inter** (body) via
  `next/font/google` — swap in `src/app/layout.tsx`.

---

## Performance notes

- All images in the gallery are CSS gradients (zero network cost). Replace
  any item's `gradient` with a real `<Image src=...>` if/when you have assets
  — `next.config.ts` already allow-lists `images.unsplash.com` as an example.
- Motion animations are `whileInView` with `once: true` — no re-trigger
  cost on scroll-back.
- No client-side data fetching — everything ships as a single static
  document.

---

## License

Personal portfolio. © Riya Rohini.
