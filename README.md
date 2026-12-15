# Raithu Mithra Borewells (`రైతు మిత్ర బోరువెల్స్`)

Static website for **Raithu Mithra Borewells**, a borewell drilling contractor based near Main Road, Tarigoppula, Warangal, Telangana 506224.

- **Contact Person:** Ch. Sudhaker
- **Phone & WhatsApp:** `9949342474`
- **Confirmed Service Areas:** Tarigoppula (`తరిగొప్పుల`), Chinna Pendayala (`చిన్న పెండ్యాల`), Husnabad (`హుస్నాబాద్`), Jangaon (`జనగామ`), and Cherial (`చేర్యాల`).

---

## Technology Stack

- **Framework:** Next.js 15 (App Router with `output: "export"` static site generation), React 19, TypeScript
- **Styling:** Tailwind CSS, Lucide React icons
- **Deployment Target:** **Cloudflare Pages** (static `out/` directory)

---

## Pages & DPDP Compliance Features

- **Website Pages:** `/`, `/about`, `/services`, `/borewell-drilling`, `/borewell-machine`, `/projects`, `/service-areas`, `/contact`
- **DPDP Act, 2023 & Compliance Pages:** `/privacy-policy`, `/terms-and-conditions`, `/disclaimer`, `/cookie-policy`, `/accessibility`, `/data-deletion` (with `/privacy-policy.html` etc. redirects in `public/_redirects`)
- **Static WhatsApp & Phone Forms:** Both `/contact` and `/data-deletion` include DPDP Section 5 data notices, unchecked-by-default service consent, separate optional marketing consent, human verification (CAPTCHA), and open pre-filled WhatsApp enquiries to `9949342474` alongside direct click-to-call (`tel:9949342474`).
- **Security Headers:** Configured in `public/_headers` for Cloudflare Pages (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

---

## Local Development & Static Build

```bash
npm install
npm run dev        # Local development server at http://localhost:3000
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
npm run build      # Generates static site in ./out
```

---

## Deploying to Cloudflare Pages (Connected to GitHub)

1. Push this repository to GitHub (`raithu-mithra-borewells/raithu-mithra-borewells`, branch `main`).
2. Open **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**.
3. Select **`raithu-mithra-borewells/raithu-mithra-borewells`** and configure the static build settings:
   - **Production branch:** `main`
   - **Framework preset:** `Next.js (Static HTML Export)` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variables (optional):** `NEXT_PUBLIC_SITE_URL=https://<your-pages-domain>`
4. Click **Save and Deploy**. Every future push to `main` will automatically rebuild and publish `out/` to Cloudflare Pages.

Or deploy directly from CLI after running `npx wrangler login`:

```bash
npm run build
npm run pages:deploy
```
