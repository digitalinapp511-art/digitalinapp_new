# Digital In App — Premium 3D Corporate Website & CMS/CRM

**Tagline:** *We Build Digital Future.*  
**Headquarters:** Dehradun, Uttarakhand, India — Serving Global Enterprises.

## Stack
- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **3D & Motion:** Three.js (`@react-three/fiber`, `@react-three/drei`), GSAP + ScrollTrigger, Framer Motion
- **Backend & Database:** Next.js Node.js API Route Handlers, Mongoose (MongoDB), automatic Local JSON persistence fallback (`data/digitalinapp-db.json`) when `MONGODB_URI` is not configured
- **Security & Integrations:** JWT (`jose`) HTTP-only cookie auth, `bcryptjs` password hashing, Zod validation, IP sliding-window rate limiting, honeypot anti-spam, Nodemailer SMTP lead notifications, WhatsApp concierge integration, dynamic per-page SEO, Google Analytics 4, Google Search Console verification, dynamic `sitemap.xml` & `robots.txt`.

## Pages
1. `/` — Home (3D Hero with floating laptop & smartphone, company intro, dynamic services, why choose us, dynamic portfolio, interactive tech stack + 3D core, testimonials, GSAP stats, contact CTA)
2. `/about` — About Us
3. `/services` — Services Hub
4. `/website-development` — Website Development
5. `/mobile-app-development` — Mobile App Development
6. `/ai-development` — AI Development
7. `/erp-crm-development` — ERP & CRM Development
8. `/digital-marketing` — Digital Marketing
9. `/portfolio` — Interactive Filterable Portfolio & Case Study Modals
10. `/contact` — Contact Us & Project Brief Form
- Plus `/services/[slug]` for any dynamic service created via Admin Dashboard
- Plus `/admin` & `/admin/login` — Protected Admin Dashboard (Lead CRM + CSV export, Dynamic Portfolio CRUD, Dynamic Services CRUD, SEO Manager, Global Analytics/WhatsApp Settings)

## Quick Start
1. Copy `.env.example` to `.env.local` and configure `MONGODB_URI`, `JWT_SECRET`, and optional SMTP / GA4 / Search Console keys.
2. Install & run:
```bash
npm install
npm run dev
```
3. Open `http://localhost:3000` (and `http://localhost:3000/admin` for the Admin Dashboard).
   - Default seeded admin email: `admin@digitalinapp.com`
   - Default seeded admin password: `DigitalInApp@2026!` (override with `ADMIN_DEFAULT_PASSWORD` before first boot)
