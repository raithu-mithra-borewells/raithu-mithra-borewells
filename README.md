# Raithu Mithra Borewells (`రైతు మిత్ర బోరువెల్స్`)

Official website for **Raithu Mithra Borewells**, a borewell drilling contractor based near Main Road, Tarigoppula, Warangal, Telangana 506224.

- **Contact Person:** Ch. Sudhaker
- **Phone & WhatsApp:** `9949342474`
- **Confirmed Service Areas:** Tarigoppula (`తరిగొప్పుల`), Chinna Pendayala (`చిన్న పెండ్యాల`), Husnabad (`హుస్నాబాద్`), Jangaon (`జనగామ`), and Cherial (`చేర్యాల`).

---

## Technology Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS, Lucide React icons
- **Deployment Target:** **Cloudflare Workers** via **OpenNext Cloudflare Adapter** (`@opennextjs/cloudflare`) and **Wrangler** (no Vercel dependencies or configs)

---

## Pages Implemented

1. `/` — Home
2. `/about` — About Us
3. `/services` — Confirmed Borewell Services
4. `/borewell-drilling` — Borewell Drilling Guide & Process
5. `/borewell-machine` — Borewell Drilling Machinery & Equipment
6. `/projects` — Interactive Project & Site Gallery with Category Filters & Lightbox
7. `/service-areas` — Dedicated Bilingual Service Areas (English & verified Telugu)
8. `/contact` — Contact Details & Validated Enquiry Form (`/api/enquiry`)
9. `/privacy-policy` (also `/privacy-policy.html`) — Customer Data Protection
10. `/terms-and-conditions` (also `/terms-and-conditions.html`) — Website Usage Terms
11. `/disclaimer` (also `/disclaimer.html`) — Service & Geological Disclaimer
12. `/cookie-policy` (also `/cookie-policy.html`) — Cookie & Tracking Information
13. `/accessibility` (also `/accessibility-statement.html`) — Accessibility Statement
14. `/data-deletion` (also `/data-deletion.html`) — Data Deletion Request Form (`/api/data-deletion`)

Security & Compliance Features:
- **CSP & Security Headers**: Configured in `next.config.ts` (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`). Enable **Always Use HTTPS** in Cloudflare Dashboard SSL/TLS settings for production.
- **CAPTCHA & Anti-Bot Protection**: Forms (`/contact`, `/data-deletion`) include a honeypot field, mandatory consent checkbox, and CAPTCHA verification via Cloudflare Turnstile (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET`) with an automatic Web Crypto HMAC-SHA256 fallback challenge when Turnstile keys are not yet configured.
- **Cookie Consent Manager**: Interactive preferences banner and modal accessible anytime from the Footer (`Cookie Settings`).
- **Security Contact**: Published at `/.well-known/security.txt` and on legal/contact pages.

Technical SEO files:
- `/sitemap.xml` via `src/app/sitemap.ts`
- `/robots.txt` via `src/app/robots.ts`
- Structured JSON-LD (`LocalBusiness`, `Service`, `BreadcrumbList`, `FAQPage`)

---

## Local Development

### Prerequisites
- **Node.js 20+ (LTS)** and **npm**
- **Cloudflare account** (for preview/deployment to Workers)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Local Environment Variables

Copy `.env.example` to `.env.local` and `.dev.vars.example` to `.dev.vars`:

```bash
cp .env.example .env.local
cp .dev.vars.example .dev.vars
```

Update `NEXT_PUBLIC_SITE_URL` in `.env.local` and `wrangler.jsonc` when your production domain is finalized.

### 3. Run Next.js Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`.

### 4. Typecheck, Lint & Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Cloudflare Workers Deployment (OpenNext + Wrangler)

This project uses `@opennextjs/cloudflare` with `open-next.config.ts` and `wrangler.jsonc`.

### Key Configuration Files
- `wrangler.jsonc`: Defines the Worker name (`raithu-mithra-borewells`), entrypoint (`.open-next/worker.js`), static asset binding (`ASSETS` -> `.open-next/assets`), `nodejs_compat` + `global_fetch_strictly_public` compatibility flags, and Workers Observability (Logs & Traces).
- `open-next.config.ts`: Configures OpenNext Cloudflare adapter via `defineCloudflareConfig()`.
- `next.config.ts`: Initializes local Cloudflare bindings for `next dev` using `initOpenNextCloudflareForDev()`.

### 1. Authenticate Wrangler

```bash
npx wrangler login
```

### 2. Configure Contact Form Backend (`/api/enquiry`)

The `/api/enquiry` endpoint validates customer submissions and supports **Cloudflare D1 storage**, **Resend email notifications**, and/or a **JSON webhook** (so no fake success message is ever shown if delivery fails or is unconfigured).

#### Option A: Enable Cloudflare D1 Database Storage (Recommended)
1. Create a D1 database:
   ```bash
   npx wrangler d1 create raithu-mithra-enquiries
   ```
2. Uncomment the `d1_databases` section in `wrangler.jsonc` and paste your `database_id`.
3. Run the migration locally and remotely:
   ```bash
   npx wrangler d1 execute raithu-mithra-enquiries --local --file=migrations/0001_enquiries.sql
   npx wrangler d1 execute raithu-mithra-enquiries --remote --file=migrations/0001_enquiries.sql
   ```
4. Regenerate Cloudflare Worker binding types:
   ```bash
   npm run cf:typegen
   ```

#### Option B: Set Email / Webhook Secrets via Wrangler Secrets
Never commit secrets to `wrangler.jsonc` or git. Use `wrangler secret put`:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put ENQUIRY_TO_EMAIL
npx wrangler secret put ENQUIRY_FROM_EMAIL
# Optional webhook alternative:
npx wrangler secret put ENQUIRY_WEBHOOK_URL
npx wrangler secret put ENQUIRY_WEBHOOK_SECRET
```

### 3. Preview Locally in Cloudflare Workers Runtime (`workerd`)

```bash
npm run cf:preview
```

### 4. Deploy to Cloudflare Workers

```bash
npm run cf:deploy
```

### 5. Cloudflare Dashboard & Account Settings Checklist
- **Custom Domain:** In Cloudflare Dashboard -> Workers & Pages -> `raithu-mithra-borewells` -> **Settings -> Domains & Routes**, attach your custom domain (e.g., `raithumithraborewells.in`).
- **Build Variables (if using Cloudflare Workers Builds CI/CD):** Set `NEXT_PUBLIC_SITE_URL` and any required build variables under Workers Builds settings, and set build command to `npm run cf:build` / deploy command to `npx wrangler deploy`.
- **Observability:** Workers Logs and Traces are pre-enabled in `wrangler.jsonc` for production monitoring.

---

## Replacing Illustrative Visuals with Client Photographs

The current images in `public/images/` (`hero-rig.jpg`, `agri-borewell.jpg`, `residential-borewell.jpg`, `dth-compressor.jpg`, `drilling-pipes.jpg`, `site-work.jpg`) are clearly labelled in the UI as **Illustrative Visuals**.

When genuine Raithu Mithra Borewells logo and site photographs are ready:
1. Replace the files in `public/images/` (prefer WebP/AVIF or optimized JPEG) and update `src/lib/business-data.ts`.
2. Set `isIllustrative: false` on verified gallery items in `src/lib/business-data.ts` and remove `<IllustrativeBadge />` where genuine photographs are used.
3. Place the official logo in `public/images/logo.svg` (or update `src/components/BrandLogo.tsx`).
