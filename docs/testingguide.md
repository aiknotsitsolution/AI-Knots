# Frontend Testing Guide

Testing guide for the **AI Knots IT Solution Frontend** (React 19 + Vite 6 + Tailwind CSS 4 + Redux Toolkit / RTK Query).

| Companion file | Purpose |
|---|---|
| `Frontend-Testing.xlsx` | Execution tracker: **User Testing** (128 manual cases) + **Automated Tests** (37 checks) - same folder as this guide |
| `testingguide.md` | This guide: setup, commands, scope, checklists, bug reporting and sign-off |

> Project root: `E:\AIknotsit-Office-Work\AI-knots-IT\Frontend`
> All commands below run from that folder unless stated otherwise.

---

## 1. Prerequisites

| Requirement | Version used | Notes |
|---|---|---|
| Node.js | 22.23.1 | `node --version` |
| npm | 10.9.8 | `npm --version` |
| Browser | Chrome/Edge/Firefox latest | Chrome DevTools needed for manual checks |
| Network | Required | Live API, OTP email, reCAPTCHA and Google Maps |

Environment variables (`.env`, never commit it):

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Backend origin, default `https://api.aiknotsit.com` |
| `VITE_RECAPTCHA_SITE_KEY` | Public reCAPTCHA v2 site key for Contact |
| `VITE_SITE_URL` | Canonical origin, default `https://aiknotsit.com` |

If `VITE_RECAPTCHA_SITE_KEY` is missing, the Contact page shows a configuration message instead of the widget. That is expected, not a bug.

---

## 2. Quick Start

```bash
cd E:\AIknotsit-Office-Work\AI-knots-IT\Frontend
npm install
npm run dev          # http://localhost:5173 (or 5174 if 5173 is busy)
```

Production build:

```bash
npm run build        # writes dist/
npm run preview      # serves dist/ locally
```

---

## 3. Automated Tests (Vitest + React Testing Library)

```bash
npm test             # run once
npm run test:watch   # watch mode
```

Current baseline: **5 test files, 29 tests, all passing.**

| File | Tests | Covers |
|---|---|---|
| `src/utils/validators.test.js` | 11 | Email, phone, contact form, resume MIME/extension/size |
| `src/utils/helpers.test.js` | 8 | HTML sanitization + safe `rel`, external URL safety, text helpers |
| `src/utils/formatters.test.js` | 5 | Date and count formatting |
| `src/pages/RecentWork/RecentWork.test.jsx` | 3 | Loading skeleton, project rendering + unsafe-link rejection, error banner |
| `src/pages/TechNews/TechNews.test.jsx` | 2 | Heading + loading skeleton, live item rendering |

Test setup lives in `src/test/setup.js`; configuration is the `test` block in `vite.config.js`.

### Adding a test

1. Co-locate it as `*.test.js(x)` next to the source file.
2. For components, mock the RTK Query hooks from `src/services/api` (see the existing page tests).
3. Wrap router-dependent components in `<MemoryRouter>`.
4. Run `npm test`.

### Not yet automated (documented gap)

- Contact page (reCAPTCHA dependency)
- BlogDetails (OTP/API flow)
- Careers (job API + upload modal)
- Full OTP like/comment flows

These are covered as manual cases in the Excel workbook.

---

## 4. Static Verification

```bash
npm run build
npm audit                 # expected: 0 vulnerabilities
```

Additional checks used during the audit:

| Check | How | Expected |
|---|---|---|
| Sitemap URLs | Inspect `public/sitemap.xml` | 27 URLs, 14 service URLs, no invalid service URL |
| Asset references | Search quoted `/public` paths in `src/` | Every referenced file exists |
| Tracked build artifact | `git status` after a build | `dist/index.html` may show modified; restore it before committing |

---

## 4.1 Decap CMS Local Testing

Files involved:

| File | Purpose |
|---|---|
| `Frontend/public/admin/index.html` | Loads Decap CMS 3.19 |
| `Frontend/public/admin/config.yml` | Collections + `local_backend: true` for local testing |

Start two terminals:

```bash
# Terminal 1 - proxy (repo root, no GitHub login needed)
cd Frontend
npm run cms

# Terminal 2 - frontend
cd Frontend
npm run dev
```

Open `http://localhost:5173/admin/index.html` (Vite dev does not resolve the `/admin/` directory index; on Vercel `/admin/` works).

Current status: the admin UI and local proxy load, but `config.yml` fails Decap validation:

```
'collections[0].files[0]' must have required property 'fields'
'collections[0].files[1]' must have required property 'fields'
'collections[0].files[2]' must have required property 'fields'
```

Why: the collections point at raw `.js` modules. Decap file collections require a `fields` schema and a structured format (Markdown/frontmatter, JSON, YAML, TOML). Adding fields blindly would make the CMS rewrite the JS modules and could corrupt them. Content editing is therefore **blocked** until one of these is approved:

1. Move marketing content into JSON/YAML/Markdown files and import them from the JS modules, or
2. Register a custom Decap formatter that safely parses and serializes the JS modules.

What can already be verified:

1. `/admin/index.html` loads the CMS UI (no GitHub login prompt, local backend).
2. The proxy runs from the repo root (`npm run cms` -> `cd .. && npx --yes decap-server`) on port 8081.
3. Config validation errors are shown in the UI.

Caveats:

- `local_backend` only works while the proxy runs on localhost; deployments use the GitHub backend, which needs GitHub OAuth.
- Do not add placeholder `fields` just to make the CMS open - saving would rewrite the JS files.
- Do not commit test content changes made through the CMS.

## 5. Using the Excel Workbook

### Tab 1 - User Testing (128 cases)

Columns:

| Column | Meaning |
|---|---|
| ID | `UT-001` ... stable case id |
| Area | Global, Home, About, Services, Service detail, AI Technology, Tech News, Blog, Careers, Gallery, Contact, Legal, Accessibility, Responsive, Performance, Security, SEO, Deployment |
| Page / Route | URL or component under test |
| Test Case | What is being verified |
| Steps | How to reproduce |
| Expected Result | Pass condition |
| Priority | High / Medium |
| Status | Dropdown: **Not Run, Pass, Fail, Blocked, N/A** |
| Tester / Date / Notes | Fill in when executing |

Status colours are automatic: Fail = red, Pass = green, Blocked = amber, N/A = grey.

### Tab 2 - Automated Tests (37 checks)

Includes the 29 Vitest tests plus build, audit, sitemap, asset-reference, CSP, PII-storage and focus-trap checks. Status values are pre-filled as `Pass` for checks executed in this session and `Not Run` for checks that need the live deployment (`https://ai-knots.vercel.app/`) or a manual OTP flow.

### Priority guidance

| Priority | Meaning |
|---|---|
| High | Blocks release: auth/OTP, forms, routing, broken pages, security |
| Medium | Layout/UX under specific conditions, responsive edge cases |

---

## 6. Test Environments & Matrix

| Environment | URL | Use |
|---|---|---|
| Local dev | `http://localhost:5173` | Automated tests and development checks |
| **Live (Vercel)** | **`https://ai-knots.vercel.app/`** | **Primary manual testing environment** |

Browser matrix: Chrome, Edge, Firefox; Safari/iOS if available.
Viewport matrix: **320, 375, 768, 1024, 1280, 1440** px, in light and dark theme.

### Deployment freshness check (do this first)

The live URL can serve an older deployment. Before executing the workbook:

1. Open `https://ai-knots.vercel.app/`.
2. DevTools -> Network -> reload.
3. Compare the main `/assets/index-*.js` file with a fresh local `npm run build` output.
4. If the hashes differ, redeploy the current `master` commit first - otherwise your results describe old code, not this codebase.

---

## 7. Page-by-Page Scope

The Excel workbook contains the full cases. High-level coverage:

- **Global:** header/nav/mega menu, mobile drawer scrolling, theme persistence, footer links, skip link, 404, hash navigation.
- **Home:** hero rotation, CTAs, stats, 11 why-choose cards, industries, benefits, process, testimonials, FAQ keyboard/semantics, metadata.
- **About:** all sections, leadership cards (single parentheses), metadata, responsive grid.
- **Services:** 14 services / 3 categories, filter counts, hero, hash deep link, card routing.
- **Service detail:** all 13 `/services/:slug` pages, 5-step process, FAQ, showcase placeholders, CTA prefill, canonical.
- **UI/UX:** dedicated `/services/ui-ux-design` page.
- **Recent Work:** API grid, live links, show all/fewer, skeleton/error/empty.
- **AI Technology:** listing, category filter, detail, OTP like/comment, fallback.
- **Tech News:** listing, pagination, detail modal, external links, hidden likes/comments.
- **Blog:** listing, pagination, OTP likes, detail, OTP comments, canonical, invalid slug.
- **Careers:** jobs/fallback, apply modal, resume validation, success/error, keyboard modal.
- **Gallery:** API photos, fallback, skeleton.
- **Contact:** validation, reCAPTCHA (light/dark), submit success/error, map, service prefill.
- **Legal:** three routes, punctuation, canonical.
- **Accessibility, Responsive, Performance, Security, SEO, Deployment:** cross-cutting cases.

---

## 8. Critical Flows

### 8.1 OTP Like / Comment (Blog & AI Technology)

1. Open a live article.
2. Click **Like** without being verified.
3. Enter a real name, email and phone; send the OTP.
4. Retrieve the code from the email inbox and verify.
5. Confirm the like toggles and the count updates.
6. For comments: draft a comment, send OTP, verify and post.

Expected: validation errors for bad input; invalid OTP shows an inline error; a successful action updates the UI and the count.

> These flows require the live backend and a real inbox. Backend source is not in this workspace, so server-side behaviour is verified only through the UI response.

### 8.2 Contact Form

Fill all fields, complete reCAPTCHA, submit. Expect the thank-you state and a toast. Block the API to verify the error state keeps the form values.

### 8.3 Careers Resume Upload

Test PDF, DOC, DOCX, EXE (renamed), and an 11 MB file. Expected messages:

- Invalid format: `Resume must be a PDF, DOC, or DOCX file.`
- Too large: `Resume file size must be 10 MB or smaller.`

### 8.4 Theme Persistence

Toggle theme, reload. The choice must survive (`localStorage.aiknots_theme`) and the page must not flash the wrong theme.

---

## 9. Accessibility Testing

| Check | Method |
|---|---|
| Keyboard only | Tab/Shift+Tab through every page; no traps outside dialogs |
| Focus indicators | Header menu, Home FAQ, service FAQ, all form inputs |
| Modal focus trap | Open a modal: Tab and Shift+Tab cycle, Escape closes, focus returns |
| Landmarks | `document.querySelectorAll('main').length === 1` |
| Headings | One `h1`, logical descending order |
| Contrast | ≥ 4.5:1 for normal text (especially `#64748B`-style metadata on `#E9EAEA`) |
| Alt text | Content images meaningful; decorative ones hidden |
| Accessible names | Every icon-only button has `aria-label` |
| Reduced motion | OS setting disables hero/process/reveal animations |
| Live regions | Toast uses `role=status` / `aria-live` |
| Screen reader | NVDA/VoiceOver smoke test of Home, Blog and the OTP modal |

---

## 10. Responsive Testing

For each width (320/375/768/1024/1280/1440):

- No horizontal scrollbar.
- Cards, headings and buttons are not clipped.
- Mobile drawer scrolls internally and is not cut off.
- Modals fit the viewport and remain scrollable.
- Images keep aspect ratio.
- Repeat in dark mode.

---

## 11. Security, CSP & SEO Checks

### Headers (on `https://ai-knots.vercel.app/`)

```bash
curl -I https://ai-knots.vercel.app
```

Expect: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.

### CSP

Open Home, Contact, Blog and an article with DevTools Console visible. There must be **no CSP violations**, and reCAPTCHA, Google Fonts and Google Maps must still load.

### PII

After OTP verification, `localStorage.aiknots_verified_reader` must contain only `email` and `userId` - no name, phone or OTP.

### SEO

For Home, About, a service page, Blog and an article:

- Unique `<title>` and description.
- `og:title`, `og:description`, `og:image`, `og:url`.
- Canonical path matches the route.
- Sitemap entries resolve (27 URLs).

---

## 12. Performance Checks

- DevTools Network: no 404 images; WebP assets load.
- Lighthouse on `https://ai-knots.vercel.app/`: record Performance, Accessibility, Best Practices and SEO.
- Check the largest image and largest JS chunk in the Network tab.
- Deep-link reload (`/blog/<slug>`) must return the SPA, not a 404.

---

## 13. Known Limitations / Blocked Items

| Item | Status |
|---|---|
| Official social media URLs | **Blocked** - currently generic platform home pages; waiting for approved URLs |
| Home hero yellow contrast (`#F5C400` vs `#A87B00`) | **Needs user decision** |
| Careers fallback descriptions | **Needs approved copy** - currently empty |
| Graphic Design showcase boxes | **Needs content/design decision** - 5 grey placeholders remain |
| CSP verification | **Pending** - the current code must be deployed to `https://ai-knots.vercel.app/` first |
| Contact / BlogDetails / Careers automated tests | Deferred - API/OTP/reCAPTCHA mocking |
| ESLint | Not configured (evaluated and deferred) |

---

## 14. Bug Report Template

```md
**ID:** BUG-001
**Title:** Short, specific summary
**Area / Page:** e.g. Blog listing - /blog
**Priority:** High | Medium | Low
**Environment:** Local / Live (https://ai-knots.vercel.app/) - Chrome 1xx - 375px - dark
**Steps to reproduce:**
1.
2.
3.
**Expected result:**
**Actual result:**
**Evidence:** screenshot / console output / network request
**Status:** Fail | Blocked
```

Log the same information in the Excel `Notes` column and change `Status` to `Fail` or `Blocked`.

---

## 15. Release Sign-off Checklist

- [ ] `npm test` - 29/29 passing
- [ ] `npm run build` - success
- [ ] `npm audit` - 0 vulnerabilities
- [ ] All High-priority User Testing cases executed; no open High failures
- [ ] CSP and security headers verified on `https://ai-knots.vercel.app/`
- [ ] Contact, OTP like and OTP comment flows verified against the live API
- [ ] No broken images or links
- [ ] Responsive matrix spot-checked (320 / 375 / 768 / 1280)
- [ ] Dark mode spot-checked
- [ ] Sitemap and canonical metadata verified
- [ ] Known limitations reviewed and accepted by the product owner
