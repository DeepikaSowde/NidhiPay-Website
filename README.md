# NidhiPay

NidhiPay is the official product website for **NidhiPay**, a subscription-based finance management SaaS platform built for Auto Finance, General Finance, and independent lending businesses by **YAZHSEY TECHNOLOGIES**.

The website showcases NidhiPay's web and mobile capabilities, interactive product tour, lending workflows, walkthrough video, annual pricing, demo booking page, and legal documentation.

---

## Key Features

- **Hero & Curtain Reveal Showcase:** Double-sided GSAP curtain reveal animation unveiling the NidhiPay web and mobile showcase, with smooth-scroll **Watch Walkthrough** and **Book a Free Demo** actions.
- **Spotlight Navigation Bar:** Sticky pill navbar with an orange spotlight indicator for active links (`Product Tour`, `Features`, `Walkthrough`, `How It Works`, `Pricing`), WhatsApp contact CTA, and mobile drawer menu.
- **Product & Workflow Sections:**
  - **Highlights:** Core platform benefits with scroll-triggered entrance animations.
  - **The Transformation:** Before-and-after comparison illustrating the shift from manual paper registers to automated tracking.
  - **About NidhiPay:** Overview card with 3D Y-axis flip animation and role-based access highlights.
  - **Interactive Product Tour:** Tabbed showcase (`Dashboard`, `Customers`, `Loans`, `Collections`, `Ledger`, `Reminders`) with an **English / தமிழ் (Tamil)** screenshot toggle.
  - **Key Features:** 6-card Bento grid covering Mid-way Closure, Foreclosure, Reloan, Automatic Updates, Web & Mobile, and Tamil & English support.
  - **Walkthrough:** Embedded product walkthrough video with curved wave dividers.
  - **How It Works:** Scroll-activated 5-step vertical timeline.
  - **Who It's For:** Target lending segments (two-wheeler, three-wheeler, four-wheeler, and local lenders).
  - **Pricing:** Circular orbit pricing card (`₹12,000/year`) with a direct WhatsApp plan enquiry CTA.
  - **Let's Connect & Footer:** Direct WhatsApp and email CTAs, Quick Links, Information links, YazhSey Technologies branding, and a floating WhatsApp button.
- **Book a Free Demo (`/book-demo`):** Split-screen demo request page using client-side validation (full name, business email, 10-digit Indian `+91` mobile number, company name, non-past date picker, time slot, current operations method, optional business type, referral source, and optional notes) and a centered confirmation modal.
- **Legal Pages (`/terms-and-conditions` & `/policies`):** Dedicated Terms & Conditions and Privacy & Policies pages with a sticky "On This Page" quick-navigation sidebar, `Plus Jakarta Sans` typography, a structured `CompanyInfoCard` (`YazhSey Technologies`), and a floating Scroll-to-Top button.

---

## Preview

| Hero Showcase | Product Tour (Dashboard) |
| :---: | :---: |
| ![NidhiPay Hero Showcase](src/assets/herosection_img.png) | ![NidhiPay Dashboard](src/assets/product%20tour/english/dashboard.png) |

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React `19.3.1` (`react`, `react-dom`) |
| **Build Tool** | Vite `7.3.8` (`@vitejs/plugin-react`) |
| **Styling** | Tailwind CSS `4.3.5` (`@tailwindcss/vite`), component CSS (`ProductTour.css`, `KeyFeatures.css`, `Walkthrough.css`, `HowItWorks.css`), Google Fonts (`Manrope`, `DM Sans`, `Plus Jakarta Sans`) |
| **Animations** | GSAP `3.15.1` (`gsap`, `ScrollTrigger`), CSS transitions/keyframes (`lottie-web` `5.13.0` is also listed in `package.json`) |
| **Icons** | `lucide-react` `1.96.0` |
| **Linting** | ESLint `10.17.0`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |

---

## Project Structure

```text
NidhiPay-subdomain/
├── index.html                          # HTML entry point
├── package.json                        # Project metadata, dependencies, and scripts
├── vite.config.js                      # Vite + React + Tailwind CSS configuration
├── vercel.json                         # SPA rewrite rule for client-side routes
├── eslint.config.js                    # ESLint configuration
└── src/
    ├── main.jsx                        # React root mount
    ├── App.jsx                         # Client-side routing and page composition
    ├── index.css                       # Global styles, font imports, scrollbar, keyframes
    ├── App.css                         # App-level styles
    ├── assets/
    │   ├── herosection_img.png         # Hero product mockup image
    │   ├── Logo.png                    # NidhiPay logo
    │   ├── YazhSeyLogo.png             # YazhSey Technologies logo
    │   ├── T&C.png / policy_icon.png   # Legal page hero illustrations
    │   ├── product tour/               # English & Tamil product screenshots
    │   └── video/                      # Product walkthrough MP4 video
    └── components/
        ├── NavBar.jsx                  # Sticky spotlight navigation bar & mobile menu
        ├── HeroSection.jsx             # Hero CTA & curtain-reveal showcase
        ├── Highlights.jsx              # Highlights section
        ├── ProblemSection.jsx          # Before/After transformation section
        ├── AboutSection.jsx            # About NidhiPay section
        ├── ProductTour.jsx             # Tabbed product tour (EN/TA)
        ├── KeyFeatures.jsx             # 6-card Bento features grid
        ├── Walkthrough.jsx             # Video walkthrough section
        ├── HowItWorks.jsx              # Interactive scroll timeline
        ├── WhoItsFor.jsx               # Target customer segments
        ├── PricingSection.jsx          # Circular orbit pricing card
        ├── LetsConnectSection.jsx      # Connect CTA banner
        ├── Footer.jsx                  # Footer with Quick Links, Information & Contact
        ├── BookDemoPage.jsx            # Dedicated demo request page & modal
        ├── LegalPageLayout.jsx         # Shared layout, sidebar & scroll-to-top for legal pages
        ├── CompanyInfoCard.jsx         # Structured YazhSey Technologies details table
        ├── TermsAndConditionsPage.jsx  # Terms & Conditions content
        └── PoliciesPage.jsx            # Privacy, Subscription & Refund Policies content
```

---

## Installation & Setup

### Prerequisites

- **Node.js** (v18+ recommended for Vite 7 and React 19)
- **npm**

### Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd NidhiPay-subdomain
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (by default `http://localhost:5173`).

---

## Available Commands

| Command | Script | Description |
| --- | --- | --- |
| `npm run dev` | `vite` | Starts the local Vite development server with HMR |
| `npm run build` | `vite build` | Builds the production bundle into `dist/` |
| `npm run preview` | `vite preview` | Locally serves the production build from `dist/` |
| `npm run lint` | `eslint .` | Runs ESLint checks across the project |

---

## Routing & Navigation

Client-side routing is managed in `src/App.jsx` using `window.history.pushState` and `popstate` (with `hashchange` fallback for legacy `#/` links):

- **`/`** — Main NidhiPay landing page.
- **`/book-demo`** — Dedicated **Book Your Free Demo** page.
- **`/terms-and-conditions`** — **Terms & Conditions** legal page.
- **`/policies`** — **Privacy & Policies** legal page.

Homepage section links (`Product Tour`, `Features`, `Walkthrough`, `How It Works`, `Pricing`) in the navbar, hero CTA (`Watch Walkthrough`), and footer Quick Links use `element.scrollIntoView({ behavior: "smooth" })` without appending hash fragments to the browser URL. When clicked from a subpage, the app navigates to `/` first and then scrolls smoothly to the target section.

---

## Responsive Design & Accessibility

- **Responsive Breakpoints:** Built with Tailwind CSS responsive utilities (`min-[375px]`, `min-[380px]`, `sm`, `md`, `lg`, `xl`) and custom media queries (`Walkthrough.css`, `HowItWorks.css`) for mobile, tablet, laptop, and desktop viewports.
- **Reduced Motion:** GSAP timelines, CSS transitions, and scroll-triggered animations across sections check `prefers-reduced-motion: reduce` to minimize or disable motion when requested.
- **Semantic & ARIA Attributes:** Uses `aria-label`, `aria-expanded`, `aria-selected`, `aria-current="location"`, `role="tablist"`, `role="tabpanel"`, `role="dialog"`, and `aria-modal="true"` on interactive controls and modals.

---

## Environment Variables & Integrations

- **Environment Variables:** None required. No `.env` variables or backend API endpoints are called by the frontend.
- **Contact Integrations:** Contact CTAs open direct `https://wa.me/`, `mailto:`, and `tel:` links.
- **Demo Form:** `BookDemoPage.jsx` performs client-side validation and displays a confirmation modal upon submission.

---

## Build & Deployment

1. **Generate a production build:**
   ```bash
   npm run build
   ```
   Static build artifacts are output to `dist/`.

2. **Preview the build locally:**
   ```bash
   npm run preview
   ```

3. **SPA Routing Fallback:**
   `vercel.json` defines a catch-all rewrite (`"/(.*)" -> "/index.html"`) so direct visits and browser refreshes on `/book-demo`, `/terms-and-conditions`, and `/policies` resolve cleanly.

---

## Maintenance & Contribution

- Keep UI components modular inside `src/components/` and static media inside `src/assets/`.
- Run `npm run lint` and `npm run build` before committing changes to verify there are no ESLint errors or bundling issues.

### Development & Contribution

- **Developer:** Oviya E.
- **Role:** Software Engineer Intern
- **Company:** YAZHSEY TECHNOLOGIES
- **Project:** NidhiPay Website
- **Contribution:** Designed and developed the NidhiPay website, focusing on UI/UX implementation, responsive design, website navigation, product showcase sections, and legal information pages (Terms & Conditions and Policies).
