# Design & Supply — Customer Frontend

A production-ready furniture marketplace frontend built with Next.js 15, TypeScript, TailwindCSS, and Framer Motion.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗂 Project Structure

```
design-supply/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (Navbar + Footer)
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Global styles
│   ├── not-found.tsx             # Custom 404 page
│   ├── error.tsx                 # Error boundary
│   ├── gallery/
│   │   ├── page.tsx              # Gallery page (SSR metadata)
│   │   └── gallery-client.tsx    # Gallery interactive client
│   ├── how-it-works/
│   │   ├── page.tsx
│   │   └── how-it-works-client.tsx
│   ├── about/
│   │   ├── page.tsx
│   │   └── about-client.tsx
│   ├── get-started/
│   │   ├── page.tsx
│   │   └── get-started-client.tsx  # Contact form with Zod validation
│   └── pay/
│       ├── page.tsx
│       └── pay-client.tsx          # Payment form
│
├── components/
│   ├── index.ts                  # Barrel exports
│   ├── ui/                       # Reusable UI primitives
│   │   ├── button.tsx            # CVA button with variants
│   │   ├── skeleton.tsx          # Loading skeletons
│   │   ├── badge.tsx             # Badge component
│   │   └── section.tsx           # Section wrapper + SectionHeader
│   ├── layout/                   # App-level layout components
│   │   ├── navbar.tsx            # Sticky navbar + mobile menu
│   │   └── footer.tsx            # Full footer
│   └── sections/                 # Page section components
│       ├── hero-section.tsx
│       ├── process-steps-section.tsx
│       ├── services-section.tsx
│       ├── transformations-section.tsx   # Before/After slider
│       ├── video-section.tsx
│       ├── testimonials-section.tsx      # Embla carousel
│       └── cta-faq-section.tsx          # CTA banner + FAQ accordion
│
├── data/                         # Mock data (API-ready structure)
│   ├── index.ts                  # Barrel exports
│   ├── testimonials.ts
│   ├── gallery.ts
│   ├── services.ts
│   ├── faq.ts
│   └── team.ts
│
├── types/
│   └── index.ts                  # All TypeScript interfaces
│
├── hooks/
│   ├── useInView.ts              # Intersection Observer hook
│   └── useMediaQuery.ts          # Responsive breakpoint hook
│
├── lib/
│   ├── utils.ts                  # cn(), formatCurrency(), mockFetch()
│   └── store.ts                  # Zustand quote/cart store
│
├── tailwind.config.ts            # Custom design tokens
├── next.config.ts                # Image domains config
└── tsconfig.json
```

---

## 🎨 Design System

### Color Palette
| Token | Value | Use |
|-------|-------|-----|
| `brand-cream` | `#FAF7F2` | Page backgrounds |
| `brand-warm` | `#F5EFE6` | Section backgrounds |
| `brand-sand` | `#E8DCC8` | Borders, dividers |
| `brand-oak` | `#C4A882` | Subtle accents |
| `brand-walnut` | `#8B6914` | Mid-tone accents |
| `brand-espresso` | `#3D2B1F` | Primary text, dark UI |
| `brand-charcoal` | `#1C1712` | Deepest dark |
| `accent-clay` | `#C4704A` | Primary CTA color |
| `accent-rust` | `#A85432` | CTA hover state |
| `accent-sage` | `#7B9E87` | Success states |
| `accent-gold` | `#D4A853` | Star ratings |

### Typography
- **Display**: Playfair Display (headings, logotype)
- **Body**: DM Sans (paragraphs, UI text)

### Button Variants
```tsx
<Button variant="primary" />   // Dark espresso fill
<Button variant="clay" />      // Accent clay CTA
<Button variant="secondary" /> // Warm fill
<Button variant="outline" />   // Bordered
<Button variant="ghost" />     // No background
<Button variant="link" />      // Underline only
```

---

## 📄 Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Full landing page with 8 sections |
| `/gallery` | Gallery | Masonry grid with category filters + lightbox |
| `/how-it-works` | How It Works | 5-step timeline, pricing, post-installation |
| `/about` | About Us | Story, team, mission, why us |
| `/get-started` | Get Started | Contact form with Zod validation |
| `/pay` | Pay Here | Payment submission form |

---

## 🔌 API Integration Guide

All mock data is in `/data/*.ts` and structured as if coming from an API.

### Replacing mock data with real API calls:

```typescript
// Before (mock)
import { testimonials } from "@/data/testimonials";

// After (real API)
const testimonials = await fetch("/api/testimonials").then(r => r.json());
```

### Using the mockFetch utility:
```typescript
import { mockFetch } from "@/lib/utils";

// Simulates network delay during development
const data = await mockFetch(testimonials, 800);
```

---

## 🧩 Key Components

### Before/After Slider
Interactive drag comparison — no external library, pure React.
Located in `components/sections/transformations-section.tsx`.

### Testimonials Carousel
Uses Embla Carousel with autoplay plugin.
Located in `components/sections/testimonials-section.tsx`.

### Gallery Lightbox
Custom lightbox with keyboard navigation.
Located in `app/gallery/gallery-client.tsx`.

### FAQ Accordion
Framer Motion animated accordion — no Radix UI dependency.
Located in `components/sections/cta-faq-section.tsx`.

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next` 15 | Framework + App Router |
| `framer-motion` | Page & scroll animations |
| `embla-carousel-react` | Testimonials carousel |
| `zustand` | Quote/cart global state |
| `react-hook-form` | Form management |
| `@hookform/resolvers` | Zod integration |
| `zod` | Form schema validation |
| `lucide-react` | Icon system |
| `class-variance-authority` | Button variant system |
| `clsx` + `tailwind-merge` | Class name utilities |

---

## ✅ Production Checklist

- [ ] Replace Unsplash images with real photography
- [ ] Connect form endpoints (`/api/contact`, `/api/payment`)
- [ ] Set up real payment processor (Stripe, Chapa, etc.)
- [ ] Add Google Analytics / Plausible
- [ ] Configure real domain in `next.config.ts`
- [ ] Add sitemap.xml and robots.txt
- [ ] Set up email notifications for form submissions
- [ ] Connect to CMS for gallery/testimonial management
- [ ] Enable ISR for gallery page
- [ ] Add E2E tests with Playwright

---

## 🏗 Admin Dashboard

The admin dashboard is a separate project. This repo contains **only the customer-facing frontend**.

---

Built with ❤️ by Design & Supply Dev Team
