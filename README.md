<div align="center">

# Mostafa Elsonny — Engineering Portfolio

**Front-End Engineer · React 19, TypeScript & Full-Stack Web Architecture**

[![Live Demo](https://img.shields.io/badge/Live_Portfolio-mostafa--elsonny--portfolio.vercel.app-0F172A?style=for-the-badge&logo=vercel&logoColor=white)](https://mostafa-elsonny-portfolio.vercel.app)
[![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js_WebGL-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP_3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)

</div>

---

## Overview

A production-engineered personal portfolio crafted around **Clean Architecture**, **SOLID principles**, and **60fps motion choreography**. Built to present interactive case studies, architectural trade-offs, certifications, and real-world full-stack engineering work with crisp typography, theme-aware design tokens, and graceful WebGL / reduced-motion fallbacks.

**Live Site:** [https://mostafa-elsonny-portfolio.vercel.app](https://mostafa-elsonny-portfolio.vercel.app)

---

## Key Highlights

- **Clean Architecture & Dependency Inversion** — Strictly layered codebase (`domain` → `application` → `infrastructure` → `presentation`) wired via a lightweight DI container (`src/infrastructure/container.ts`) so UI views never depend directly on concrete data or transport implementations.
- **Procedural 3D Hero Canvas (Three.js / WebGL)** — Lazy-loaded `HeroCanvas` chunk with device-capability detection (`useWebGLCapability`) and reduced-motion gating (`useMotionPolicy`).
- **60fps Motion Choreography** — Smooth Lenis scrolling paired with GSAP 3.15, Motion 15, kinetic typography, clip-path reveals, magnetic controls, hover video previews, and spotlight cards.
- **Deep-Dive Case Studies** — Dedicated routes (`/projects/:slug`) detailing problem framing, system architecture, trade-offs, metrics, deliverables, live demos, and GitHub repositories.
- **Interactive Credentials & Theme System** — Certificate lightbox viewer (Digitera Technical Track & ITIDA Cybersecurity Program), dark/light theme controller, live Cairo clock, and accessible keyboard navigation.

---

## Featured Case Studies

| # | Project | Focus | Live Demo | Repository |
| :-: | :--- | :--- | :---: | :---: |
| **01** | **Sonny Travel** | Enterprise Global Travel & CRS Booking Platform (1,248-LOC Firestore Rules, EN/AR RTL) | [Live](https://sonny-travel.vercel.app) | [Code](https://github.com/mostafaelsonny/global-travel-booking-platform) |
| **02** | **SPYLT Motion** | Awwwards-Inspired GSAP 3.13 ScrollSmoother & SplitText Experience | [Live](https://spylt-landing-page-xi.vercel.app) | [Code](https://github.com/mostafaelsonny/premium-animation-landing-page) |
| **03** | **PharmaCode** | AI Healthcare Platform (Gemini Vision, 4-Role Socket.IO, Stripe) | [Live](https://mediscout-frontend.vercel.app/) | [Code](https://github.com/mostafaelsonny/pharmacode) |
| **04** | **Sonny Store** | Serverless Smartphone E-Commerce (Supabase RLS, Deno Edge Functions, Stripe) | [Live](https://sonny-store-iota.vercel.app/) | [Code](https://github.com/mostafaelsonny/sonny-store) |
| **05** | **Elsonny Automotive** | Zero-Dependency Interactive Car Showroom & Live Paint Configurator | [Live](https://elsonny-automotive-showroom.vercel.app/) | [Code](https://github.com/mostafaelsonny/Elsonny-Automotive-Showroom) |
| **06** | **Triple Gym** | 7-Page Fitness Brand Experience with CSS Modules & Native IO Motion | [Live](https://triple-gym-peak-performance-hub.vercel.app/) | [Code](https://github.com/mostafaelsonny/Triple-Gym-Peak-Performance-Hub) |

---

## Architecture & Project Structure

```text
src/
├── domain/               # Core entities (Profile, Project, Skill), value objects & port interfaces
├── application/          # React context & custom hooks (navigation, theme, motion, WebGL capability)
├── infrastructure/       # DI container, repositories & typed content datasets
│   └── data/             # profile.data.ts, projects.data.ts, skills.data.ts
├── presentation/
│   ├── components/       # Lazy Three.js canvas engine, layout chrome & reusable UI primitives
│   ├── motion/           # Lenis provider, KineticText, ClipReveal, Magnetic, SpotlightCard
│   ├── pages/            # HomePage, CaseStudyPage, NotFoundPage
│   ├── sections/         # Hero, SelectedWorks, Capabilities, About, Contact
│   └── styles/           # Design tokens (tokens.css) & Tailwind v4 globals
└── assets/               # Optimized project previews & verified certificates
```

---

## Tech Stack

- **Core:** React 19, TypeScript 6, Vite 8, React Router v7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), CSS Custom Properties
- **Motion & 3D:** Three.js, GSAP 3.15 (`@gsap/react`), Motion 15, Lenis
- **Icons & Utilities:** Lucide React, `clsx`, `tailwind-merge`
- **Deployment:** Vercel

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/mostafaelsonny/mostafa-portfolio.git
cd mostafa-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Type-check and build for production
npm run build

# 5. Preview the production bundle locally
npm run preview
```

---

## Contact

**Mostafa Amin Ahmed Emam (Mostafa Elsonny)**  
Front-End Engineer · React & TypeScript — Giza / Cairo, Egypt

- **Portfolio:** [mostafa-elsonny-portfolio.vercel.app](https://mostafa-elsonny-portfolio.vercel.app)
- **LinkedIn:** [linkedin.com/in/mostafa-elsonny-4115ba404](https://www.linkedin.com/in/mostafa-elsonny-4115ba404)
- **GitHub:** [@mostafaelsonny](https://github.com/mostafaelsonny)
- **Email:** [elsonnymostafa231@gmail.com](mailto:elsonnymostafa231@gmail.com)

---

## License

This project is licensed under the [MIT License](./LICENSE).
