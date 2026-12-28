import sonnyTravelImg from '@/assets/sonny-travel.png';
import spyltMotionImg from '@/assets/spylt-motion.png';
import pharmaCodeImg from '@/assets/pharam-code.png';
import sonnyStoreImg from '@/assets/sonny-store.png';
import automotiveImg from '@/assets/elsonny automotive.png';
import tripleGymImg from '@/assets/triple gym.png';
import type { Project } from '@/domain';

export const PROJECTS_DATA: readonly Project[] = [
  {
    id: 'sonny-travel',
    slug: 'sonny-travel',
    indexLabel: '01',
    title: 'Sonny Travel',
    subtitle: 'Enterprise Global Travel & CRS Booking Platform',
    tagline: 'Race-safe Central Reservation System with 10-minute atomic seat holds, zero-trust Firestore rules, and bilingual EN/AR RTL.',
    category: 'Enterprise CRS & Travel Platform',
    filterGroup: 'Full-Stack',
    year: '2026',
    featured: true,
    role: 'Sole Developer & Architect — feature-based React 19 SPA, Zustand state layer, CRS domain services, 1,248-line zero-trust Cloud Firestore rules, 5 keyless external APIs, bilingual EN/AR RTL UX, and native Node.js test suite.',
    summary:
      'Enterprise Central Reservation System (CRS) & travel booking platform with per-departure live inventory, 10-minute atomic seat holds, 4-step manifest checkout, QR e-tickets, interactive Leaflet map, admin dispatch center, and full EN/AR RTL support.',
    overview:
      'Sonny Travel goes beyond static travel storefront demos by implementing a complete Central Reservation System (CRS) modeled after Booking.com, GetYourGuide, and FareHarbor. Powered by live Cloud Firestore collections (tours, departures, holds, bookings, promoCodes, reviews, auditLogs, messages, users/travelers) and 5 keyless global APIs, it manages the full reservation lifecycle from temporary seat hold through QR check-in, self-service rescheduling, and policy-driven refunds.',
    problem:
      'Typical travel booking frontends treat tours as flat inventory with static pricing and race-prone client writes. Real travel operations require date-slotted departure capacity, temporary seat locks during checkout to prevent overselling, multi-tier passenger pricing, self-service rescheduling and cancellation calculators, server-enforced financial integrity, and an admin dispatch workflow.',
    solution:
      'Engineered a feature-based React 19 + Vite 8 + Tailwind CSS v4 architecture backed by six Zustand stores and two-phase atomic Firestore transactions. Checkout performs a live server availability pre-check, locks seats via a 10-minute TTL hold, authorizes simulated Stripe PaymentIntents with idempotency locking, commits booking + seat decrements + hold conversion + promo redemption + append-only audit logs atomically, and issues an automatic refund rollback if a race condition occurs.',
    architecture:
      'Feature-sliced SPA (src/core, src/features, src/shared) with six focused Zustand stores, a deduplicated TTL HTTP client (500-entry memory + quota-pruned localStorage cache), Vite 8 manual chunking (firebase, motion, datepicker, icons, vendor), and 1,248 lines of zero-trust Cloud Firestore rules validating RBAC, payment proofs, 12% tax / $29.99 service fee math, promo caps, and atomic getAfter() seat invariants.',
    architectureHighlights: [
      {
        title: 'Zero-Trust Firestore Rules (1,248 LOC)',
        description:
          'Server-enforced RBAC, PII isolation, required paid payment proofs (pi_sim_...), tax & fee arithmetic verification, promo redemption caps, and atomic getAfter() cross-document seat accounting.',
      },
      {
        title: 'Two-Phase Checkout & 10-Min Seat Holds',
        description:
          'Atomic acquireHold/releaseHold transactions reserve departure seats during checkout, auto-compute Open/Limited/Sold Out statuses, and trigger automatic simulated refund rollbacks on post-authorization race conflicts.',
      },
      {
        title: 'Deduplicated HTTP & SmartImage Pipeline',
        description:
          'In-flight GET deduplication with bounded memory & localStorage TTL caching; SmartImage optimizes Wikimedia/Unsplash widths, gates loads via IntersectionObserver, and filters non-landmark media.',
      },
      {
        title: 'Payment-Gated Luxury Documents & RTL',
        description:
          'Dynamically imported jsPDF generates A4 E-Tickets (with hero photo & QR boarding pass) and Tax Invoices strictly gated to confirmed + paid bookings, plus RFC 5545 .ics exports and full English LTR / Arabic RTL.',
      },
    ],
    features: [
      'Per-departure live seat inventory with atomic 10-minute TTL seat holds & expiry recovery',
      '4-step manifest checkout with saved traveler profiles, tiered packages (Standard / Deluxe / Private), age-tier fares (Adults / Children / Infants), add-ons, live promo codes, and automatic refund rollback',
      'Self-service "Manage My Booking" portal with scannable QR boarding pass, atomic departure reschedule, policy-based cancellation refund calculator, payment-gated E-Ticket & Tax Invoice PDFs, and .ics calendar export',
      'Interactive Leaflet + OpenStreetMap price-pill map, side-by-side 3-tour comparison drawer, verified traveler reviews, and live destination intelligence (weather, currency FX, country profiles, POIs)',
      '8-tab Admin Operations & Dispatch Center (Tours + Wikimedia Catalog Sync, Departures Scheduler, UTF-8 CSV/Print Passenger Manifests, QR Check-In Scanner, Bookings, Promos, Immutable Audit Log, Messages)',
      'Dual Mediterranean Editorial theme (Warm Limestone light / Espresso Obsidian dark) with instant English LTR & Arabic RTL switching',
    ],
    deliverables: [
      '79-file feature-based React 19 + Vite 8 CRS application (~25.5k LOC)',
      '1,248-line live-deployed zero-trust Cloud Firestore security ruleset',
      '37 native Node.js unit tests across 10 suites (CRS, payments, pricing, search)',
      '5 keyless global API integrations (REST Countries, Open-Meteo, Frankfurter ECB, Wikimedia, OpenStreetMap)',
      'Production Vercel deployment with hardened HSTS, COOP, and Permissions-Policy headers',
    ],
    challenges: [
      'Enforcing server-grade financial and inventory invariants without a dedicated backend by encoding pricing math, promo caps, and getAfter() cross-document seat verification directly inside Firestore Security Rules.',
      'Coordinating two-phase checkout with in-flight idempotency locks and automatic refund rollbacks so race conditions never produce ghost bookings or unrefunded charges.',
      'Eliminating broken third-party imagery, 301 redirect CORS failures, and API rate-limit bursts across 60+ global landmarks via strict landmark filtering, in-flight GET deduplication, and persistent TTL caching.',
    ],
    learnings: [
      'Designing production-grade Cloud Firestore security rules with cross-document getAfter() atomic accounting and append-only audit trails.',
      'Modeling finite-state reservation lifecycles (held -> confirmed -> rescheduled / checked_in -> completed / cancelled / no_show) with safe rollback semantics.',
      'Balancing rich editorial dual-theme & Arabic RTL UX with strict bundle splitting, lazy jsPDF/Leaflet loading, and monotonic auth session guards.',
    ],
    techStack: [
      'React 19',
      'Vite 8',
      'Tailwind CSS v4',
      'Zustand',
      'Firebase Firestore',
      'Firestore Rules',
      'Framer Motion',
      'Leaflet',
      'jsPDF',
      'QRCode',
      'EN / AR RTL',
      'Node.js Tests',
    ],
    metrics: [
      { label: 'Firestore Rules', value: '1,248 LOC' },
      { label: 'Unit Tests', value: '37 / 37' },
      { label: 'Keyless APIs', value: '5 Live' },
      { label: 'Localization', value: 'EN / AR RTL' },
    ],
    liveUrl: 'https://sonny-travel.vercel.app',
    repoUrl: 'https://github.com/mostafaelsonny/global-travel-booking-platform',
    image: sonnyTravelImg,
    imageAlt: 'Sonny Travel Enterprise Global Travel and CRS Booking Platform interface showing curated destinations and booking search',
  },
  {
    id: 'spylt-motion-experience',
    slug: 'spylt-motion-experience',
    indexLabel: '02',
    title: 'SPYLT Motion Experience',
    subtitle: 'Awwwards-Inspired Cinematic GSAP Landing Page',
    tagline: 'Seven-section React 19 & GSAP 3.13 brand experience with ScrollSmoother physics, SplitText reveals, pinned horizontal galleries, and radial video aperture transitions.',
    category: 'Motion & Scroll Experience',
    filterGroup: 'Interactive UI',
    year: '2026',
    featured: false,
    role: 'Sole Frontend & Motion Engineer — React 19 + Tailwind CSS v4 architecture, multi-stage GSAP 3.13 (ScrollTrigger, ScrollSmoother, SplitText) choreography, pinned horizontal/video stages, and device-tiered media fallbacks.',
    summary:
      'High-fidelity Awwwards-inspired brand showcase engineered with React 19, Tailwind CSS v4, and GSAP 3.13 — uniting ScrollSmoother physics, SplitText kinetic typography, polygon/circle clip-path reveals, a pinned 6-flavor horizontal carousel, a scroll-expanded video iris, and hover-to-play fanned video cards.',
    overview:
      'SPYLT Motion Experience is a 7-section interactive narrative landing page orchestrated around synchronized GSAP 3.13 timelines. Each viewport band shifts pace and composition — from an ambient desktop video hero with receding perspective scroll, through scrubbed word-by-word luminance storytelling and a pinned 6-flavor horizontal slider, to a pinned radial video iris and a 7-card interactive hover-to-play testimonial deck.',
    problem:
      'Standard product landing pages feel static across multi-section brand narratives, while naive scroll choreography breaks down on tablet and mobile viewports or stalls under heavy desktop video backgrounds.',
    solution:
      'Structured seven focused section modules and five reusable motion primitives driven by declarative data arrays and Tailwind CSS v4 @theme tokens. All eight GSAP timelines are scoped inside useGSAP() hooks paired with react-responsive media queries so desktop renders pinned scroll stages and ambient MP4 layers while touch viewports degrade smoothly to vertical layouts and static image assets.',
    architecture:
      'Modular 16-file React 19 + Vite 6 + Tailwind CSS v4 architecture (1,363 LOC) wrapped in a global ScrollSmoother spine (#smooth-wrapper > #smooth-content) coordinating 3 pinned ScrollTrigger stages, reusable polygon ClipPathTitle stamps, 3-plane composited product cards (SVG wave + WebP cutout + WebP garnish), and responsive video/image asset switching.',
    architectureHighlights: [
      {
        title: 'Unified ScrollSmoother & 8 GSAP Timelines',
        description:
          'Global ScrollSmoother coordinates 3 pinned scroll stages (horizontal flavor slider, radial video aperture, and fanned testimonial deck) alongside synchronized SplitText char, word, and line choreography.',
      },
      {
        title: 'Polygon & Radial Clip-Path Geometry',
        description:
          'Reusable center-out polygon ClipPathTitle stamps and a scrubbed circle(6%) -> circle(100%) pinned video iris deliver tactile editorial reveals without layout thrashing.',
      },
      {
        title: '3-Plane Layered Product Showcase',
        description:
          'Six flavor cards composite independent SVG wave backdrops, WebP product cutouts, and floating foreground garnish overlays with alternating editorial tilt and differential 3-layer title parallax.',
      },
      {
        title: 'Device-Tiered Video Fallbacks',
        description:
          'Responsive media queries automatically swap desktop ambient videos (hero-bg.mp4, splash.mp4 with mix-blend-lighten) for lightweight PNG fallbacks and disable desktop-only scroll pinning on touch viewports.',
      },
    ],
    features: [
      'Ambient desktop video hero with delayed SplitText character entrance, center-out ribbon clip-path reveal, and receding perspective scroll exit',
      'Scrubbed word-by-word color-fill storytelling headline and masked rotated-word paragraph choreography',
      'Pinned desktop horizontal 6-flavor showcase with alternating ±8° tilted 3-layer cards and differential multi-speed title parallax',
      'Sequential scroll-scrubbed 4-ribbon benefit stack leading into a pinned circle(6%) -> circle(100%) radial video iris with spinning SVG badge',
      'Opposing multi-speed giant display typography parallax over a pinned 7-card fanned video deck with ref-bound hover-to-play playback',
      'Dark footer featuring additive mix-blend-lighten splash video compositing and responsive tablet/mobile image fallbacks',
    ],
    deliverables: [
      '16-file React 19 + Tailwind CSS v4 + GSAP 3.13 interactive brand showcase (1,363 LOC)',
      '7 full-viewport choreographed sections + 5 reusable motion components',
      '53 bundled visual, video, and typography assets (42 images, 10 MP4s, custom OTF font)',
      'Live production Vercel deployment with responsive desktop/mobile degradation',
    ],
    challenges: [
      'Synchronizing dynamic horizontal scroll travel (scrollWidth - innerWidth) with differential 3-layer title parallax inside a pinned ScrollTrigger viewport.',
      'Choreographing seamless visual continuity between the pinned radial video iris and the overlapping fanned video card deck while preserving smooth mobile scrolling.',
      'Managing heavy video storytelling without degrading touch-device responsiveness by gating ambient videos and pinned timelines behind responsive breakpoints.',
    ],
    learnings: [
      'Sequencing multi-plugin GSAP 3.13 timelines (ScrollTrigger, ScrollSmoother, SplitText) with relative "<" offsets and clean React useGSAP() scoping.',
      'Combining polygon/circle clip-path masks, blend-mode video compositing, and multi-plane SVG/WebP card layering for high-craft brand storytelling.',
      'Identifying production motion guardrails — such as prefers-reduced-motion compliance, lazy video loading, and preserving native sticky positioning.',
    ],
    techStack: [
      'React 19',
      'Tailwind CSS v4',
      'GSAP 3.13',
      'ScrollTrigger',
      'ScrollSmoother',
      'SplitText',
      'Vite 6',
      'React Responsive',
    ],
    metrics: [
      { label: 'Viewport Sections', value: '7 Sections' },
      { label: 'Choreography', value: '8 GSAP Timelines' },
      { label: 'Scroll Stages', value: '3 Pinned Stages' },
      { label: 'Responsive Media', value: '60fps Fallbacks' },
    ],
    liveUrl: 'https://spylt-landing-page-xi.vercel.app',
    repoUrl: 'https://github.com/mostafaelsonny/premium-animation-landing-page',
    image: spyltMotionImg,
    imageAlt: 'SPYLT Motion Experience cinematic GSAP landing page hero with floating cans and bold tilted typography',
    previewVideo: 'https://spylt-landing-page-xi.vercel.app/videos/hero-bg.mp4',
  },
  {
    id: 'pharmacode',
    slug: 'pharmacode',
    indexLabel: '03',
    title: 'PharmaCode',
    subtitle: 'AI-Powered Smart Pharmacy Workflow Platform',
    tagline: 'End-to-end digital pharmacy platform uniting Gemini Vision Arabic prescription extraction, zero-polling 4-role Socket.IO rooms, and eligibility-gated Stripe fulfillment.',
    category: 'AI Healthcare Platform',
    filterGroup: 'Full-Stack',
    year: '2026',
    featured: false,
    role: 'Sole Developer (Aug. 2026 – Sep. 2026) — full-stack architecture, React 19 frontend (Redux Toolkit + TanStack Query v5 + React Hook Form + Zod), Node.js/Express 5 backend, MongoDB/Mongoose schema validation, Google Gemini Vision API, Socket.IO 4-role rooms, and Stripe Checkout.',
    summary:
      'AI-powered smart pharmacy platform (Aug. – Sep. 2026) digitizing handwritten Arabic prescriptions with Google Gemini Vision API, zero-polling 4-role Socket.IO real-time rooms, pharmacist approval, eligibility-gated Stripe Checkout, and doorstep delivery tracking.',
    overview:
      'PharmaCode (originally launched as MediScout, Aug. 2026 – Sep. 2026) is a full-stack healthcare platform that digitizes the pharmacy workflow end-to-end. A patient uploads a photo of a handwritten Arabic or English prescription, Google Gemini Vision API extracts structured JSON validated against Mongoose schemas, the system checks live inventory and proposes substitutes, a pharmacist reviews and approves, the patient completes eligibility-gated Stripe Checkout, and a delivery courier fulfills the order in real time.',
    problem:
      'Traditional pharmacy workflows are manual, slow, and error-prone — particularly when deciphering handwritten Arabic medical prescriptions, communicating out-of-stock substitutes, and synchronizing patients, pharmacists, and couriers without wasteful polling.',
    solution:
      'Built a four-role web platform (Patient, Pharmacist, Delivery, Admin) on React 19, TypeScript, Node.js, Express 5, and MongoDB/Mongoose. Paired structured Google Gemini Vision extraction with zero-polling Socket.IO role rooms (prescription:new, prescription:status updated, delivery:new order) and Stripe Checkout gated strictly to pharmacist-approved medications.',
    architecture:
      'Hybrid client state separating event-driven auth and live Socket.IO rooms (Redux Toolkit) from server-cached API data (TanStack Query v5 with targeted invalidation), backed by React Hook Form + Zod validation, Express 5 REST + Socket.IO server, Mongoose schema enforcement, and role-isolated lazy-loaded route bundles.',
    architectureHighlights: [
      {
        title: 'Gemini Vision Arabic Prescription Pipeline',
        description:
          'Google Gemini Vision API parses handwritten Arabic medical prescriptions into structured JSON line items strictly validated against Mongoose schemas and matched to live pharmacy stock.',
      },
      {
        title: 'Zero-Polling 4-Role Socket.IO Rooms',
        description:
          'Dedicated role-scoped Socket.IO rooms emit prescription:new, prescription:status updated, and delivery:new order events in real time across Patient, Pharmacist, Delivery, and Admin clients with zero polling.',
      },
      {
        title: 'Eligibility-Gated Stripe Checkout',
        description:
          'Server-enforced payment eligibility guarantees Stripe Checkout sessions can only be created after pharmacist clinical approval, paired with role-isolated lazy route bundles.',
      },
    ],
    features: [
      'Google Gemini Vision API structured JSON extraction for handwritten Arabic prescriptions validated against Mongoose schemas',
      'Zero-polling Socket.IO 4-role real-time rooms handling prescription:new, prescription:status updated, and delivery:new order events',
      'Smart drug availability checker with clinically structured alternative suggestions',
      'Role-Based Access Control across 4 roles (Patient, Pharmacist, Delivery, Admin) with Express 5 REST APIs',
      'Stripe Checkout integration strictly eligibility-gated to pharmacist-approved drugs',
      'Type-safe React Hook Form + Zod validation paired with Redux Toolkit and TanStack Query v5',
    ],
    deliverables: [
      'Full-stack React 19 + TypeScript + Node.js/Express 5 + MongoDB/Mongoose platform',
      '4 role-specific dashboards with lazy-loaded route bundles and JWT/RBAC guards',
      'Gemini Vision Arabic prescription parser & zero-polling Socket.IO real-time event server',
    ],
    challenges: [
      'Engineering reliable structured JSON extraction from Google Gemini Vision for messy handwritten Arabic medical prescriptions and validating every field against Mongoose schemas.',
      'Coordinating real-time state transitions across four concurrent roles (prescription:new, prescription:status updated, delivery:new order) with zero polling and zero race conditions.',
    ],
    learnings: [
      'Multimodal prompt engineering and strict Mongoose/Zod schema validation for high-stakes handwritten Arabic prescription parsing.',
      'Designing zero-polling role-aware Socket.IO event rooms synchronized with Redux Toolkit and TanStack Query v5 caches.',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'Socket.IO',
      'Gemini Vision AI',
      'Stripe Checkout',
      'Redux Toolkit',
      'TanStack Query v5',
      'React Hook Form',
      'Zod',
    ],
    metrics: [
      { label: 'User Roles', value: '4 RBAC' },
      { label: 'Vision Engine', value: 'Gemini AI' },
      { label: 'Real-Time', value: 'Zero Polling' },
      { label: 'Payments', value: 'Gated Stripe' },
    ],
    liveUrl: 'https://mediscout-frontend.vercel.app/',
    repoUrl: 'https://github.com/mostafaelsonny/pharam-code',
    image: pharmaCodeImg,
    imageAlt: 'PharmaCode AI-Powered Smart Pharmacy Platform prescription upload and pharmacist verification workflow',
  },
  {
    id: 'sonny-store',
    slug: 'sonny-store',
    indexLabel: '04',
    title: 'Sonny Store',
    subtitle: 'Serverless Smartphone E-Commerce Platform',
    tagline: 'Zero-CLS React 19 storefront backed by Supabase PostgreSQL, Auth, Deno Edge Functions, Row Level Security, and server-side Stripe Checkout with webhooks.',
    category: 'Serverless E-Commerce',
    filterGroup: 'E-Commerce',
    year: '2026',
    featured: false,
    role: 'Sole Developer (Jul. 2026 – Aug. 2026) — React 19, TypeScript, Tailwind CSS v4 & Framer Motion frontend, Supabase PostgreSQL schema & RLS policies, Deno Edge Functions for server-side Stripe Checkout + webhooks, and protected admin KPI panel.',
    summary:
      'Serverless smartphone e-commerce platform (Jul. – Aug. 2026) built with React 19, TypeScript, Tailwind CSS v4, Framer Motion, Supabase PostgreSQL/Auth/Deno Edge Functions, Row Level Security, server-side Stripe Checkout + webhooks, and a protected admin KPI & catalog panel.',
    overview:
      'Sonny Store (Jul. 2026 – Aug. 2026) is a production-grade smartphone e-commerce storefront combining an animated React 19 + TypeScript + Tailwind CSS v4 + Framer Motion interface with a fully serverless Supabase backend (PostgreSQL, Auth, Deno Edge Functions, Row Level Security) and server-side Stripe Checkout with webhook verification.',
    problem:
      'Deliver a fast, zero-CLS e-commerce storefront supporting both Cash on Delivery and tamper-resistant Stripe card checkout with webhook reconciliation and admin catalog controls — without provisioning a traditional Node.js backend server.',
    solution:
      'Architected a serverless stack on Supabase PostgreSQL, Auth, and strict Row Level Security for catalog, orders, and admin roles, while running server-side Stripe Checkout session creation and webhook handling inside Supabase Deno Edge Functions.',
    architecture:
      'Type-safe React Hook Form + Zod validation and Framer Motion transitions on the client, persistent cart/auth context flows, PostgreSQL Row Level Security governing all data boundaries, and Deno Edge Functions handling server-side Stripe Checkout + webhooks.',
    architectureHighlights: [
      {
        title: 'Server-Side Stripe Checkout & Webhooks',
        description:
          'Supabase Deno Edge Functions create authenticated Stripe Checkout sessions and process signed webhooks server-side so secret keys and fulfillment logic never touch client bundles.',
      },
      {
        title: 'PostgreSQL Row Level Security & Auth',
        description:
          'Database-level Supabase RLS policies and Auth claims enforce customer order isolation and protect admin KPI and catalog mutations directly inside Postgres.',
      },
      {
        title: 'Protected Admin KPI & Zero-CLS UI',
        description:
          'Role-guarded admin dashboard for revenue KPIs and catalog CRUD paired with Framer Motion micro-interactions, React Hook Form + Zod validation, and stable zero-CLS layouts.',
      },
    ],
    features: [
      'Zero-CLS responsive layouts with Framer Motion micro-interactions across mobile, tablet, and desktop viewports',
      'Hybrid checkout supporting Cash on Delivery and server-side Stripe Checkout + webhooks via Supabase Deno Edge Functions',
      'End-to-end order lifecycle tracking (pending -> shipped -> delivered) backed by Supabase PostgreSQL & Auth',
      'Protected admin KPI & catalog management panel enforced by PostgreSQL Row Level Security',
      'Type-safe React Hook Form + Zod checkout/admin forms, wishlist, and slide-over persistent cart drawer',
    ],
    deliverables: [
      'React 19 + TypeScript + Tailwind CSS v4 + Framer Motion storefront & protected admin KPI panel',
      'Supabase PostgreSQL schema, Auth setup, and Row Level Security policies',
      'Deno Edge Functions for server-side Stripe Checkout and webhook reconciliation',
    ],
    challenges: [
      'Implementing authenticated, tamper-resistant server-side Stripe Checkout and webhook fulfillment purely inside serverless Deno Edge Functions with strict PostgreSQL RLS enforcement.',
    ],
    learnings: [
      'Building secure serverless commerce workflows with Supabase Auth, Deno Edge Functions, Stripe webhooks, and PostgreSQL Row Level Security.',
      'Combining React Hook Form + Zod validation, Framer Motion polish, and Tailwind CSS v4 zero-CLS responsive architecture.',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Framer Motion',
      'Supabase',
      'PostgreSQL',
      'Deno Edge Functions',
      'Postgres RLS',
      'Stripe Checkout & Webhooks',
      'React Hook Form',
      'Zod',
    ],
    metrics: [
      { label: 'Backend', value: 'Serverless' },
      { label: 'Checkout', value: 'Stripe + Webhooks' },
      { label: 'Validation', value: 'Zod + RHF' },
      { label: 'Security', value: 'Postgres RLS' },
    ],
    liveUrl: 'https://sonny-store-iota.vercel.app/',
    repoUrl: 'https://github.com/mostafaelsonny/sonny-store',
    image: sonnyStoreImg,
    imageAlt: 'Sonny Store serverless smartphone e-commerce storefront with featured hero showcase',
  },
  {
    id: 'elsonny-automotive',
    slug: 'elsonny-automotive',
    indexLabel: '05',
    title: 'Elsonny Automotive',
    subtitle: 'Interactive Live-Paint Car Showroom',
    tagline: 'Zero-dependency React car showroom with dynamic IMAGIN.studio CDN renders, instant live paint switching, and CSS variable theming.',
    category: 'Interactive Showroom',
    filterGroup: 'Interactive UI',
    year: '2025',
    featured: false,
    role: 'Sole developer — architecture, custom interactive carousel & color configurator components, CSS custom property design system, and IMAGIN.studio CDN integration.',
    summary:
      'Premium React automotive showroom with real-time dynamic vehicle renders from IMAGIN.studio CDN, instant paint color switching, custom brand swiper, and persistent cart/wishlist — built with zero extra runtime libraries.',
    overview:
      'Elsonny Automotive is a lightweight, high-craft digital car showroom engineered purely in React and Vite with zero third-party UI or animation dependencies — no Swiper.js, no heavy component kits — paired with dynamic studio-grade car renders via IMAGIN.studio.',
    problem:
      'Deliver a realistic, visually compelling automotive showroom with accurate per-model, per-paint imagery without hosting gigabytes of static photography or managing a custom backend.',
    solution:
      'Constructed a deterministic IMAGIN.studio CDN URL builder supporting brand, model, year, angle, and paint codes, coupled with custom React hooks for localStorage persistence and instant CSS custom property theming.',
    architecture:
      'Lean zero-bloat React 18 + Vite 5 architecture using custom useLocalStorage hooks for cart/wishlist state, data-theme CSS custom properties for instant light/dark switching, and hand-built responsive brand carousel controls.',
    architectureHighlights: [
      {
        title: 'Dynamic IMAGIN.studio URL Engine',
        description:
          'Deterministic CDN query construction swaps vehicle paint finishes and viewing angles smoothly with reliable fallback handling.',
      },
      {
        title: 'Zero Runtime UI Bloat',
        description:
          'Custom-built responsive brand swiper, theme system, and persistent localStorage hooks keep the runtime dependency graph minimal.',
      },
    ],
    features: [
      'Studio-quality vehicle imagery from IMAGIN.studio CDN with accurate brand, model, year, and angle',
      'Live paint color picker updating car renders instantaneously on selection',
      'Custom auto-advancing brand swiper with responsive multi-column layout',
      'Persistent shopping cart and wishlist synchronized via custom localStorage hooks',
      'Responsive mobile-first UI with full dark/light theme toggle',
    ],
    deliverables: [
      'Zero-dependency React 18 + Vite 5 interactive vehicle showroom',
      'Dynamic IMAGIN.studio CDN image configurator & live paint switcher',
      'CSS custom properties dark/light design token system',
    ],
    challenges: [
      'Ensuring IMAGIN.studio renders load reliably with accurately formatted parameters across every brand, model, year, paint, and camera angle combination.',
    ],
    learnings: [
      'Token-driven CSS custom property theming and lightweight localStorage state hooks without heavy runtime dependencies.',
      'Structured image CDN URL construction and resilient visual fallback patterns.',
    ],
    techStack: [
      'React 18',
      'Vite 5',
      'CSS Variables',
      'IMAGIN.studio API',
      'Custom Hooks',
    ],
    metrics: [
      { label: 'Extra UI Deps', value: 'Zero' },
      { label: 'Imagery', value: 'Live CDN' },
      { label: 'Theming', value: 'Dark / Light' },
      { label: 'State', value: 'LocalStorage' },
    ],
    liveUrl: 'https://elsonny-automotive-showroom.vercel.app/',
    repoUrl: 'https://github.com/mostafaelsonny/Elsonny-Automotive-Showroom',
    image: automotiveImg,
    imageAlt: 'Elsonny Automotive interactive car showroom with live paint configurator',
  },
  {
    id: 'triple-gym',
    slug: 'triple-gym',
    indexLabel: '06',
    title: 'Triple Gym',
    subtitle: 'Multi-Page Fitness Brand Experience',
    tagline: 'Seven-page dark & gold fitness brand website engineered with scoped CSS Modules and a custom IntersectionObserver scroll animation engine.',
    category: 'Brand Experience',
    filterGroup: 'Interactive UI',
    year: '2025',
    featured: false,
    role: 'Sole developer — all 7 pages, scoped CSS Modules design system, custom IntersectionObserver scroll reveal hook, SEO metadata, and accessibility polish.',
    summary:
      "Production-ready 7-page React website for Egypt's premier fitness brand featuring a dark/gold design token system, interactive program tabs, Google Maps locations, and zero-library scroll animations.",
    overview:
      'Triple Gym is a production-ready multi-page brand website crafted with a bold dark-and-gold visual language, scoped CSS Modules architecture, accessible interactive components, and lightweight CSS-only scroll choreography.',
    problem:
      'Build a cohesive, high-impact 7-page marketing and franchise web presence for a fitness brand with crisp scroll animations and strong SEO/accessibility while avoiding heavy animation runtime overhead.',
    solution:
      'Structured a global CSS custom property token foundation paired with per-component CSS Modules and a reusable useScrollAnimation hook backed by native IntersectionObserver.',
    architecture:
      'Multi-route React Router SPA with strictly scoped CSS Modules, centralized dark/gold CSS design tokens, custom IntersectionObserver scroll triggers, and semantic ARIA landmarks across all seven pages.',
    architectureHighlights: [
      {
        title: 'Custom IntersectionObserver Choreography',
        description:
          'Reusable useScrollAnimation hook delivers smooth viewport-triggered CSS transitions without bundling an external animation runtime.',
      },
      {
        title: 'Scaled CSS Modules Token System',
        description:
          'Shared dark/gold design tokens enforce visual consistency across 7 distinct page layouts while eliminating selector collisions.',
      },
    ],
    features: [
      '7 fully designed pages (Home, About, Programs, Memberships, Locations, Franchise, Contact)',
      'Scroll-triggered viewport animations powered by a custom IntersectionObserver hook',
      'Interactive program tabs, testimonial carousel, and accessible FAQ accordion',
      'Embedded Google Maps integration on Locations & Contact pages',
      'Comprehensive SEO meta tags and ARIA accessibility attributes throughout',
    ],
    deliverables: [
      '7-page responsive React Router brand website',
      'Dark & gold CSS Modules design token system',
      'Custom IntersectionObserver scroll animation hook',
    ],
    challenges: [
      'Maintaining strict visual and typographic consistency across 7 distinct page templates within a scalable CSS Modules architecture.',
    ],
    learnings: [
      'Architecting maintainable CSS Modules at multi-page scale backed by centralized CSS custom properties.',
      'Building performant, dependency-free scroll reveals with native IntersectionObserver.',
    ],
    techStack: [
      'React 18',
      'React Router',
      'CSS Modules',
      'CSS Variables',
      'Intersection Observer',
    ],
    metrics: [
      { label: 'Pages', value: '7 Full' },
      { label: 'Motion Engine', value: 'Native IO' },
      { label: 'Styling', value: 'CSS Modules' },
      { label: 'A11y / SEO', value: 'ARIA + Meta' },
    ],
    liveUrl: 'https://triple-gym-peak-performance-hub.vercel.app/',
    repoUrl: 'https://github.com/mostafaelsonny/Triple-Gym-Peak-Performance-Hub',
    image: tripleGymImg,
    imageAlt: 'Triple Gym dark and gold fitness brand website showcase',
  },
];
