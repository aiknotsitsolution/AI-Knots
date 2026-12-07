# AI Knots IT Solution — Modern Frontend (`Frontend`)

Scalable React 19 + Vite + Tailwind CSS v4 + Redux Toolkit + RTK Query frontend for **AI Knots IT Solution**, integrated with the production Express/MongoDB backend (`https://api.aiknotsit.com`) and structured with Decap-CMS-compatible static collections for marketing pages.

---

## 1. Tech Stack

- **Framework:** React 19 (`react`, `react-dom`)
- **Bundler:** Vite 6 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, design tokens, responsive utilities & animations in `src/index.css`)
- **State & Data Fetching:** Redux Toolkit & RTK Query (`@reduxjs/toolkit`, `react-redux`)
- **Routing & Code Splitting:** React Router DOM v7 (`react-router-dom`) with `React.lazy()` + `<Suspense>`
- **Icons & Motion:** `lucide-react`, `motion` (`motion/react`), plus custom WebGL2 interactive `HeroPattern` with CSS radial fallback
- **Security & Spam Protection:** `dompurify` HTML sanitization for CMS/API bodies and `react-google-recaptcha` on inquiry submission
- **Testing:** Vitest + React Testing Library + jsdom (configured in `vite.config.js`)

---

## 2. Folder Architecture

```text
Frontend/
├── public/
│   ├── admin/config.yml          # Decap CMS schema aligned with static marketing data
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── ...                       # Static brand logos, hero imagery, testimonials, process icons
├── src/
│   ├── assets/                   # Raw SVG paths (our-design-process.svg, our-process-5steps.svg)
│   ├── components/
│   │   ├── Animations/           # AnimatedNavLink, CountUp, FadeUpReveal, PixelCurtainImage, ProcessSection, Reveal, RollingText, TextSplitReveal
│   │   ├── Button/               # Shared Button component & CSS module
│   │   ├── Cards/                # ArticleCard, GradientCard, PlainCard, StatusBanner
│   │   ├── Forms/                # ContactForm (API + reCAPTCHA), JobApplicationModal (FormData upload)
│   │   ├── Input/                # Accessible Input, Select, Textarea
│   │   ├── Modal/                # Accessible Modal + OtpVerificationModal (Blog & AI Tech OTP flow)
│   │   └── Sections/             # ErrorBoundary, HeroPattern, PageMeta, ShareButton, ToastRegion
│   ├── constants/                # appConfig.js, apiEndpoints.js, siteConfig.js
│   ├── data/                     # fallbackData.js, navigationData.js, servicePages.js, servicesData.js
│   ├── hooks/                    # useIsMobile, useReducedMotionPref, useModalAccessibility
│   ├── layouts/                  # Header, Navbar (desktop mega-menu + mobile drawer), Footer, MainLayout
│   ├── pages/                    # Home, About, Services, ServiceDetailPage, RecentWork, AiTechnology, TechNews, Blog, BlogDetails, Careers, Gallery, Contact, Legal, NotFound
│   ├── routes/                   # AppRoutes.jsx (lazy-loaded route registry)
│   ├── services/
│   │   ├── api/                  # apiClient.js & RTK Query endpoints (blogsApi, aiTechApi, techNewsApi, recentWorkApi, galleryApi, careersApi, contactApi)
│   │   └── cms/                  # cmsConfig.js, cmsService.js
│   ├── store/                    # store.js, baseApi.js, uiSlice.js, preferencesSlice.js, selectors/index.js
│   ├── test/                     # setup.js (Testing Library / jest-dom)
│   ├── utils/                    # formatters.js, helpers.js, validators.js (+ colocated *.test.js)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## 3. Environment Configuration

Copy `.env.example` to `.env` before building or deploying:

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Express backend server origin (without `/api`) | `https://api.aiknotsit.com` |
| `VITE_RECAPTCHA_SITE_KEY` | Public Google reCAPTCHA v2 site key | `your-public-recaptcha-site-key` |
| `VITE_SITE_URL` | Canonical production website URL | `https://aiknotsit.com` |

> **Important:** In development mode (`import.meta.env.DEV`), `appConfig.js` falls back to Google's standard test reCAPTCHA site key if `VITE_RECAPTCHA_SITE_KEY` is unset. In production, configure the live public site key matching the backend secret key.

---

## 4. Production Backend & API Integration

Verified against `Server/server.js` and live production HTTP responses on `https://api.aiknotsit.com`:

| Feature | Endpoint | Method | Notes |
|---|---|---|---|
| Blog List | `/api/product` | `GET` | Supports `?page=`, `?limit=`, `?category=` pagination & filtering |
| Blog Categories | `/api/blogcategory` | `GET` | Populates filter pills on `/blog` |
| Blog Detail | `/api/product/:slug` | `GET` | Returns HTML article body, views, likes, and reader comments |
| Blog View / OTP / Like / Comment | `/api/product/:id/view`, `send-otp`, `verify-otp`, `like`, `comment` | `PUT` / `POST` | Integrated via RTK Query & `OtpVerificationModal` |
| AI Technology List / Categories / Detail | `/api/technology/product`, `/api/technology/category`, `/api/technology/product/technology/:slug` | `GET` | Dedicated listing & `/ai-technology/:slug` detail views |
| AI Tech View / OTP / Like / Comment | `/api/technology/product/technology/:slug/view`, `send-otp`, `like`, `comment` | `PUT` / `POST` | Integrated via RTK Query & `OtpVerificationModal` |
| Tech News & Categories | `/tech`, `/api/category` | `GET` | Supports pagination & external source links |
| Recent Work & Categories | `/recentwork`, `/recentworkcategory` | `GET` | Real delivered portfolio items with live project links |
| Gallery | `/api/gallery` | `GET` | Multi-album company photography grid |
| Careers & Job Application | `/jobapply`, `/category/jobapply`, `/jobapplication/apply/:jobId` | `GET` / `POST` | Multipart FormData resume upload (`PDF`/`DOC`/`DOCX`) |
| Contact Inquiry | `/api/contact/create` | `POST` | Sends `{ username, email, phone, subject, message, captcha }` |

All API HTML descriptions rendered via `dangerouslySetInnerHTML` pass through `DOMPurify` (`sanitizeHtml` in `src/utils/helpers.js`).

---

## 5. Decap-CMS-Compatible Static Content Layer

Inspection showed no backend content models for Home, About Us, Services, Service Detail Pages, Legal policies, or Navigation. Instead of hardcoding copy inline inside pages or simulating fake API calls:

- Structured marketing content lives in `src/data/` (`fallbackData.js`, `servicesData.js`, `navigationData.js`).
- Pages read static copy strictly through `src/services/cms/cmsService.js`.
- `public/admin/config.yml` defines matching Decap CMS collections (`home`, `about`, `services`, `legal`) for future editorial workflow adoption.

---

## 6. Routing & Lazy Code Splitting

All routes are declared in `src/routes/AppRoutes.jsx` with `React.lazy()` and `<Suspense>`:

- `/` — Home (WebGL2 interactive hero canvas, rotating headlines, CountUp metrics, client testimonials, FAQ accordion)
- `/about` — About Us (Mission, vision, values, approach, leadership team)
- `/services` — Unified 14-service overview across 3 categories with filter pills
- `/services/ui-ux-design` & `/services/:serviceSlug` — Dedicated UI/UX page and 13 service detail pages rendered via `ServiceDetailTemplate`
- `/recent-work` — Dynamic portfolio showcase from `/recentwork`
- `/ai-technology` & `/ai-technology/:slug` — AI Technology listing & interactive detail views
- `/tech-news` — Paginated Tech News hub
- `/blog` & `/blog/:slug` — Blog listing & full article reader with OTP-gated like & comment discussion
- `/careers` — Company culture + live job listings + resume upload modal
- `/gallery` — Album gallery grid
- `/contact` — Direct office channels, Bhopal Google Map, & live `ContactForm`
- `/privacy-policy`, `/terms-of-service`, `/cookie-policy` — Legal documentation
- `*` — 404 Not Found page

---

## 7. Local Development & Build Commands

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview

# Run the test suite once
npm test

# Run tests in watch mode
npm run test:watch
```
