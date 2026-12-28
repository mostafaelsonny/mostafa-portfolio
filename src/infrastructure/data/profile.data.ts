import certCybersecurityImg from '@/assets/cert-cybersecurity.jpg';
import certDigiteraImg from '@/assets/cert-digitera.png';
import type { Profile } from '@/domain';

export const PROFILE_DATA: Profile = {
  fullName: 'Mostafa Amin Ahmed Emam',
  firstName: 'Mostafa',
  lastName: 'Elsonny',
  displayName: 'Mostafa Elsonny',
  monogram: 'ME',
  role: 'Front-End Engineer · React & TypeScript',
  eyebrow: 'Open to Front-End & Full-Stack Opportunities',
  heroHeadline: ['Engineering', 'Interfaces.'],
  heroSummary:
    'Front-End Engineer specializing in React & TypeScript with hands-on freelance experience architecting and shipping full-stack production web applications — Clean Architecture, SOLID principles, real-time Socket.IO & transactional Firebase/Supabase backends, AI & Stripe integrations, and 60fps motion engineering.',
  aboutHeadline: ['Designing clarity.', 'Engineering at scale.'],
  bio: 'I am Mostafa Amin Ahmed Emam (Mostafa Elsonny), a Front-End Engineer specializing in React & TypeScript based in Giza / Cairo, Egypt. Through hands-on freelance product delivery, I architect and ship full-stack production web applications grounded in Clean Architecture and SOLID principles — combining real-time Socket.IO and transactional Firebase/Supabase backends, Google Gemini Vision AI & Stripe payment workflows, and 60fps GSAP, Lenis, and WebGL motion engineering.',
  quote:
    'A great frontend is more than surface polish — it is resilient state modeling, zero-trust data integrity, fluid motion, and architecture that stays effortless to evolve.',
  quoteCaption:
    'Balancing pixel-level visual craft with Clean Architecture, strict TypeScript contracts, and verifiable engineering rigor.',
  cvUrl: '/cv.pdf',
  contact: {
    email: 'elsonnymostafa231@gmail.com',
    phone: '+201117024184',
    location: 'Giza / Cairo, Egypt',
    coordinates: '30.04° N, 31.24° E',
    timezone: 'Africa/Cairo',
    availabilityLabel: 'Available for Front-End & Full-Stack Roles',
    isAvailable: true,
  },
  proofPoints: [
    {
      value: 'React 19',
      label: 'TypeScript Core',
      detail: 'Clean Architecture & SOLID',
    },
    {
      value: 'Real-Time',
      label: 'Full-Stack Systems',
      detail: 'CRS, Socket.IO, RBAC & AI',
    },
    {
      value: '60fps UI',
      label: 'Motion & WebGL',
      detail: 'GSAP, Lenis & Custom GLSL',
    },
    {
      value: 'Certified',
      label: 'Digitera · ITIDA',
      detail: 'Frontend & Cybersecurity',
    },
  ],
  processSteps: [
    {
      index: '01',
      title: 'Frame & Model',
      summary:
        'Map real user workflows, domain invariants, edge cases, and failure modes before writing UI code.',
    },
    {
      index: '02',
      title: 'Architect Systems',
      summary:
        'Separate domain contracts, data repositories, and state flows so features stay testable and easy to extend.',
    },
    {
      index: '03',
      title: 'Craft & Choreograph',
      summary:
        'Build deliberate typography, tactile micro-interactions, responsive layouts, and accessible keyboard & RTL support.',
    },
    {
      index: '04',
      title: 'Harden & Ship',
      summary:
        'Enforce zero-trust rules, unit tests, bundle splitting, and production security headers before deployment.',
    },
  ],
  principles: [
    {
      index: '01',
      title: 'Clean Architecture',
      description:
        'UI components stay thin and declarative while domain models, repositories, and transport logic live behind explicit interfaces.',
    },
    {
      index: '02',
      title: 'SOLID Modularity',
      description:
        'Single-responsibility modules and dependency inversion allow adding new projects, APIs, or storage adapters without rewriting views.',
    },
    {
      index: '03',
      title: 'Performance-First Craft',
      description:
        'Lazy-loaded heavy chunks, GPU-only motion, deduplicated caching, and strict respect for reduced motion on every device.',
    },
    {
      index: '04',
      title: 'Production Reliability',
      description:
        'Race-safe atomic transactions, zero-trust security rules, error boundaries, and graceful fallbacks treated as first-class requirements.',
    },
  ],
  education: [
    {
      institution: 'Helwan University',
      degree: 'Computer Science & Software Engineering Foundations',
      location: 'Cairo, Egypt',
      coursework: [
        'OOP',
        'Data Structures',
        'Algorithms',
        'Operating Systems',
        'System Analysis',
        'SDLC',
        'Computer Networks',
        'SOLID Principles',
      ],
    },
  ],
  experience: [
    {
      role: 'Freelance Front-End Engineer',
      organization: 'End-to-End Web Architecture & Product Delivery',
      context: 'End-to-End Web Architecture & Product Delivery',
      period: 'Freelance · Production Delivery',
      summary:
        'Architecting, building, and shipping full-stack production web applications spanning travel CRS booking, real-time healthcare logistics, serverless commerce, interactive brand experiences, and high-conversion web platforms.',
      highlights: [
        'Clean Architecture & SOLID Engineering: Designing modular, strict TypeScript (React 18/19, Vite 8) frontends with clear separation between domain contracts, state orchestration (Redux Toolkit, TanStack Query v5, Zustand), and presentation layers.',
        'Transactional & Real-Time Systems: Implementing atomic Firestore transactions with TTL seat holds, zero-polling Socket.IO multi-role rooms, JWT/RBAC authorization middleware, and zero-trust database security rules (Firestore Rules & Supabase RLS).',
        'AI, Serverless Payments & Global UX: Building Google Gemini Vision structured extraction pipelines with schema validation, server-side Stripe Checkout & webhook flows via Deno Edge Functions, bilingual EN/AR RTL localization, and automated unit test suites.',
        'Creative Motion & Core Web Vitals: Crafting 60fps GSAP ScrollTrigger / Lenis choreography, procedural Three.js / GLSL visuals, and accessible mobile-first interfaces engineered for fast LCP and zero layout shift.',
      ],
    },
  ],
  certifications: [
    {
      title: 'Digitera Program — Technical Track',
      issuer: 'iCareer × Plan International Egypt · Ready for Tomorrow',
      year: 'September 2026',
      image: certDigiteraImg,
      imageAlt:
        'Digitera Program Technical Track Certificate of Completion presented to Mostafa Amin Ahmed Emam',
      summary:
        'Structured team-based software engineering track covering the full delivery lifecycle, Agile collaboration, and modern AI-assisted frontend workflows.',
      highlights: [
        'BRD & PRD',
        'Agile / Scrum',
        'Jira',
        'QA Collaboration',
        'Cursor',
        'Figma MCP',
      ],
    },
    {
      title: 'Cybersecurity Program (25-Hour Intensive)',
      issuer: 'ITIDA · EME · Creativa · Pixels · Origin Integrated Systems',
      year: 'Jan – Feb 2026',
      image: certCybersecurityImg,
      imageAlt:
        'Certificate of Achievement in Cybersecurity presented to Mostafa Amin Ahmed Emam by ITIDA, Creativa, Pixels, and Origin Integrated Systems',
      summary:
        '25-hour intensive offline program strengthening security-first engineering across authentication, network defense, and zero-trust web architecture.',
      highlights: [
        'Cybersecurity Fundamentals',
        'Network Security',
        'Auth & Access Control',
        'Zero-Trust Mindset',
      ],
    },
  ],
  leadership: [
    {
      title: 'Technical Leadership & Agile Collaboration',
      description:
        'Experienced leading multi-member engineering teams through architecture planning, Git workflows, sprint coordination, and collaborative QA delivery.',
    },
  ],
  socials: [
    {
      platform: 'github',
      label: 'GitHub',
      href: 'https://github.com/mostafaelsonny',
      handle: '@mostafaelsonny',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mostafa-elsonny-4115ba404',
      handle: 'mostafa-elsonny',
    },
    {
      platform: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/201117024184',
      handle: '+20 111 702 4184',
    },
    {
      platform: 'email',
      label: 'Email',
      href: 'mailto:elsonnymostafa231@gmail.com',
      handle: 'elsonnymostafa231@gmail.com',
    },
  ],
};
