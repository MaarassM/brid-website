# BRID d.o.o. — Website Design Spec

## Overview

One-page bilingual (HR/EN) website for BRID d.o.o., a construction and services company based in Pula, Istria, Croatia. The site showcases 4 service lines — construction, plumbing, prefab buildings, and accounting — along with a project gallery, client references, contact form, and a separate careers page.

**Client:** BRID d.o.o., Proštinske bune 41, 52100 Pula  
**Contact:** info@brid.hr · 052 545 197  
**Tagline:** "We can build it for you"

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Language | TypeScript |
| Email | Nodemailer via Next.js API Routes |
| Deployment | Vercel |
| i18n | next-intl (URL-based: `/hr`, `/en`) |

---

## Brand Identity

### Colors — strict palette, no deviations

| Name | Hex | Usage |
|---|---|---|
| Dark | `#1A1A1A` | Primary dark backgrounds |
| Anthracite | `#2D2D2D` | Alternate dark sections, cards |
| Turquoise | `#7DD3C0` | Brand accent, CTAs, highlights, links |
| White | `#FFFFFF` | Text on dark, light section backgrounds |
| Light gray | `#F5F5F5` | Light section backgrounds |
| Zinc-700 | `#3F3F46` | Muted text on light backgrounds |

**Forbidden colors:** Purple, gold, green, or any color outside this palette.

### Typography

- **Font family:** Inter (Google Fonts)
- **Weights:** 300 (body/light), 400 (body/regular), 500 (headings), 600 (hero/emphasis)
- **Style:** Thin, clean, minimalistic — shadcn/ui-inspired aesthetic
- **Forbidden fonts:** Arial, Roboto, system fonts

### Design Language

- Clean, minimalistic lines
- Sharp corners (minimal border-radius: 4-6px max)
- Thin borders (1px, `#27272A` on dark, `#E4E4E7` on light)
- Generous whitespace
- Restrained color use — turquoise as selective accent only
- No chunky rounded elements, no visual noise

### Logo

- Monogram "B" inside a circle
- Available in: black on white, black on turquoise, turquoise on dark
- Source: `logo/Brid glavni logo.pdf`
- SVG extraction needed before development

---

## Site Structure

```
brid.hr/
├── /hr/                    ← Croatian (default, / redirects here)
│   ├── #hero               ← Sections on one page (smooth scroll)
│   ├── #o-nama
│   ├── #gradevinski-radovi
│   ├── #vodoinstalacije
│   ├── #montazni-objekti
│   ├── #racunovodstvo
│   ├── #nasi-radovi
│   ├── #reference
│   ├── #kontakt
│   ├── /karijere           ← Separate page
│   └── /privatnost         ← Separate page
├── /en/                    ← English (mirror of all above)
│   ├── /careers
│   └── /privacy
```

**Language detection:** Browser language on first visit → redirect to `/hr` or `/en`. Toggle in navigation: `HR | EN`.

---

## Navigation

- **Position:** Fixed at top, full width
- **Behavior:** Backdrop blur + slight background opacity on scroll
- **Left:** Logo (B monogram) + "BRID" text
- **Center/Right links:** O nama · Usluge ↓ · Naši radovi · Reference · Kontakt
- **"Usluge" dropdown:** Lists 4 services (Građevinski radovi, Vodoinstalacije, Montažni objekti, Računovodstvo) — click scrolls to section
- **CTA button:** "Postani dio tima" — turquoise background, links to /karijere
- **Language toggle:** `HR | EN` pill
- **Mobile:** Hamburger menu → full-screen overlay with same links

---

## Sections

### 1. Hero (100vh, dark)

- **Background:** Full-screen project photo with dark overlay (stock placeholder until real photos arrive)
- **Eyebrow:** "BRID d.o.o. · Pula, Istra"
- **Headline:** "Gradimo. Instaliramo. Ostvarujemo." (last word in turquoise)
- **Subtitle:** "Više od 25 godina iskustva u građevini, vodoinstalacijama i montažnim objektima."
- **CTA button:** "Zatražite ponudu →" → scrolls to contact section
- **4 service cards at bottom:** Grid of 4 cards, each with icon + service name + short description. Click scrolls to that service section.
- **EN version:** "We Build. We Install. We Deliver." (consult client for final translation)

### 2. O nama (light background)

- **Layout:** Split — text left, photo right (founder/team photo placeholder)
- **Heading:** "BRID d.o.o. — Više od 25 godina iskustva"
- **Text:** Company story — founded in Pula, 15+ team members, from small renovations to major infrastructure. Full text from brief.
- **Stats row below (4 columns):**
  - 25+ Godina iskustva
  - 200+ Završenih projekata
  - 50+ Klijenata računovodstva
  - 15+ Članova tima
- **Stats animation:** Counter animates on scroll into view

### 3. Građevinski radovi (dark background)

- **Heading:** "Građevinski radovi"
- **Intro text:** From brief
- **Service list** (items with turquoise dot bullets):
  - Iskopi i zemljani radovi
  - Adaptacije i rekonstrukcije
  - Ventilirane fasade
  - Izgradnja objekata ključ u ruke
  - Knauf pregradni zidovi i spušteni stropovi
  - Gletanje i priprema površina
  - Bojanje
  - Aluminijska stolarija
  - Ostali građevinski radovi
- **"Zašto BRID" box:** Turquoise-tinted card with trust-building text from brief
- **CTA:** "Zatražite ponudu →" → contact section

### 4. Vodoinstalacije (light background)

- Same layout pattern as section 3, light variant
- **Service list:**
  - Kućne vodoinstalacije — vodovod, kanalizacija, kupaonica, WC, kuhinja
  - Podno grijanje — postavljanje toplinske izolacije i montaža cijevi
  - Vodoopskrbna mreža — magistralni vodovi, armaturni ormari, vodomjerna okna
  - Sanacija i rekonstrukcija postojećih instalacija
  - Priključci na javnu mrežu
- **"Zašto BRID" box** + CTA

### 5. Montažni objekti (dark background)

- Same layout pattern + **tabs for 2 subcategories:**
  - Tab 1: SIP panel construction
  - Tab 2: Custom modular buildings
- **Service list:**
  - Montažni ugostiteljski objekti — barovi, fast food, restorani
  - Montažni uredi i poslovni prostori
  - Montažni sanitarni čvorovi
  - Montažne praone rublja
  - Prilagodba svakoj lokaciji i namjeni — uključujući teško pristupačne lokacije
- **"Zašto BRID" box** + CTA

### 6. Računovodstvo (light background)

- Visually distinct — cleaner, office feel
- **Heading:** "Računovodstvo"
- **Service list:**
  - Vođenje poslovnih knjiga
  - Obračun plaća i doprinosa
  - Porezne prijave i savjetovanje
  - Financijska izvješća
  - Godišnji obračun
- **"Zašto BRID" box** + CTA: "Dogovorite konzultacije →" (not "Zatražite ponudu")

### 7. Naši radovi — Gallery (dark background)

- **Filter pills:** Sve (default) · Građevinski radovi · Vodoinstalacije · Montažni objekti · Naše investicije
- **Layout:** Uniform 3-column grid, all items same aspect ratio (4:3)
- **Interaction:** Click opens fullscreen lightbox with arrow navigation
- **Filter animation:** Items fade in/out on filter change
- **Featured "Naše investicije" cards (3):** Larger (2x grid span), with gradient overlay showing:
  - Beach Bar Zeppelin, Pula — vlastita investicija
  - Monvi Entertainment Centar, Rovinj — vlastita investicija (2003-2012)
  - MTV Summercamp organizacija — vlastita investicija
- **Minimum 5-6 photos per category** (stock placeholders initially)

### 8. Reference (dark background)

- **Three categories with items:**
  - **Javni sektor i institucije:** Grad Pula (Hidrobaza, Gradski bazen), Grad Rovinj (Nova godina 6 years), NP Brijuni, Aglomeracija Pula sjever
  - **Ugostiteljstvo i turizam:** Beach Bar Pleme, PCM restoran (Pula City Mall), Beach Bar Zeppelin, Monvi Entertainment Centar
  - **Poslovni prostori i infrastruktura:** Studentski centar Pula, Conti Plus, Kinema Pub, Pekaboo, 10 poslovnih prostora Šijana, centralno grijanje Umag
- **Display:** Each reference as a row with logo/initials + name + project description
- **Client logos available** from reference folder: Grad Pula, NP Brijuni, Beach Bar Pleme, PCM, Kinema Pub, Pekaboo, Conti Plus, Studentski centar Pula, Plin Projekt, Aglomeracija

### 9. Kontakt (light background)

- **Layout:** Split — left (info + map), right (form)
- **Left side:**
  - Heading: "Kontakt"
  - Intro: "Imate projekt na umu? Javite nam se — odgovaramo brzo."
  - Address: Proštinske bune 41, 52100 Pula
  - Phone: 052 545 197
  - Email: info@brid.hr
  - Google Maps embed showing office location
- **Right side — form fields:**
  - Ime i prezime (required)
  - Email (required)
  - Telefon
  - Usluga koja vas zanima — dropdown: Građevinski radovi / Vodoinstalacije / Montažni objekti / Računovodstvo / Ostalo
  - Poruka (required, textarea)
  - GDPR checkbox: "Slanjem ovog obrasca pristajete na obradu osobnih podataka."
  - Submit: "Pošalji upit →"
- **Validation:** Client-side required field validation + honeypot field for spam

### 10. Footer (dark, all pages)

- **3 columns:**
  - Column 1: BRID brand + tagline + address + phone + email
  - Column 2: Usluge links (4 services → scroll to sections)
  - Column 3: Tvrtka links (O nama, Naši radovi, Reference, Postani dio tima, Kontakt)
- **Copyright bar:** "© 2026 BRID d.o.o. Sva prava pridržana." | "Politika privatnosti"

---

## Separate Pages

### Careers — /karijere (/en/careers)

- **Heading:** "Postani dio tima"
- **Intro text:** From brief
- **4 position cards (2x2 grid):**
  1. Građevinski radnik — construction experience, B license preferred
  2. Vodoinstalater — residential and industrial plumbing
  3. Monter montažnih objekata — SIP panel assembly, fieldwork
  4. Računovodstveni referent — bookkeeping, payroll, tax
- **Interaction:** Click "Prijavi se →" opens a modal form for that position
- **Form fields:** Ime i prezime, Email, Telefon, Poruka, CV upload (file), GDPR checkbox
- **Backend:** Same Nodemailer setup, CV attached to email sent to info@brid.hr

### Privacy Policy — /privatnost (/en/privacy)

- Standard GDPR privacy policy page
- Linked from footer and GDPR checkboxes

---

## Animations

**Approach: Subtle and professional only.**

Allowed:
- Fade-in + slight slide-up on scroll (sections, cards, list items)
- Smooth hover states on buttons, cards, gallery items
- Counter animation on stats (numbers count up when scrolled into view)
- Smooth scroll between navigation sections
- Navbar background transition on scroll (transparent → blurred dark)
- Gallery filter transition (items fade in/out)

**Not allowed:**
- Parallax scrolling
- Staggered reveals from sides
- Text typing/character reveal effects
- 3D transforms, card tilts
- Custom cursor effects
- Horizontal scroll sections
- Globe, world map, or any telesystems.hr-style cinematic animations

**Performance:** All animations use `transform` and `opacity` only (GPU-accelerated). Respect `prefers-reduced-motion` media query.

---

## Form Handling — Nodemailer Setup

### How it works

1. User fills form on the website and clicks submit
2. Next.js API route (`/api/contact` or `/api/careers`) receives the form data
3. Server-side: Nodemailer connects to an SMTP server and sends a formatted email to info@brid.hr
4. User sees a success/error message on the frontend

### What the client needs to provide

- **SMTP credentials** for their email provider (the service that hosts info@brid.hr)
  - SMTP host (e.g., `mail.brid.hr` or their provider's server)
  - SMTP port (typically 587 or 465)
  - Username (usually `info@brid.hr`)
  - Password
- These are stored as environment variables on Vercel, never in code

### Career form specifics

- CV file uploaded to the API route as `multipart/form-data`
- File attached to the email as an attachment
- Max file size: 5MB
- Accepted formats: .pdf, .doc, .docx

---

## i18n Strategy

- **Library:** next-intl
- **Routing:** `/hr/...` (Croatian, default), `/en/...` (English)
- **Default redirect:** `/` → `/hr`
- **Detection:** Browser `Accept-Language` header on first visit
- **Translation files:** `messages/hr.json` and `messages/en.json`
- **Content:** All section text, navigation labels, form labels, error messages, CTA buttons, footer text
- **Note from brief:** Professional translator recommended for final English content. Initial build uses translated text from the brief.

---

## Images

- **All photos are placeholders initially** — high-quality stock from Unsplash/Pexels matching each section's context
- **Next.js Image component** for automatic optimization, lazy loading, responsive srcset
- **Format:** WebP with JPEG fallback
- **Hero background:** Construction/building stock photo with dark overlay
- **About:** Professional team/workplace stock photo
- **Services:** Relevant stock per service category
- **Gallery:** 5-6 stock photos per category minimum
- **When real photos arrive:** Replace stock images by updating the image files — no code changes needed

---

## Responsive Breakpoints

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile | < 768px | Single column, hamburger nav, stacked sections |
| Tablet | 768-1024px | Two columns where applicable, hamburger or compact nav |
| Desktop | > 1024px | Full layout as designed |

---

## SEO & Performance

- **Meta tags:** Unique title and description per language
- **Open Graph:** Image, title, description for social sharing
- **Sitemap:** Auto-generated, submitted to Google Search Console
- **Favicon:** Logo in small version
- **Lighthouse target:** 90+ on all metrics
- **Image optimization:** Next.js Image component, WebP, lazy loading
- **Font optimization:** next/font for Inter, font-display: swap

---

## Pre-launch Checklist

### Technical
- [ ] SSL certificate active (https)
- [ ] Google Analytics integrated
- [ ] Google Maps embed on contact section
- [ ] All contact forms send email to info@brid.hr
- [ ] GDPR checkbox on all forms
- [ ] Privacy policy page created and linked in footer
- [ ] Tested on mobile, tablet, desktop
- [ ] Page speed tested (Google PageSpeed Insights)
- [ ] Favicon uploaded

### Content
- [ ] Logo SVG extracted and uploaded
- [ ] All photos optimized and uploaded (or stock placeholders)
- [ ] HR and EN versions complete
- [ ] "Usluge" dropdown navigation works
- [ ] Gallery filter buttons work
- [ ] Lightbox on gallery photos
- [ ] Smooth scroll on nav links
- [ ] All CTA buttons link to correct sections
- [ ] Career forms (all 4 types) work correctly
- [ ] Footer links functional

### Post-launch
- [ ] Google Search Console setup
- [ ] Sitemap submitted
- [ ] Form submission tested end-to-end
- [ ] Social media links added when active
