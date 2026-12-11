# Portfolio Architecture & 7-Phase Implementation Plan

## 1. Stack Overview
- **Framework**: React 18 + TypeScript + Vite
- **3D Engine**: Three.js + React Three Fiber (`@react-three/fiber`) + Drei (`@react-three/drei`)
- **Motion & Scroll**: GSAP + ScrollTrigger + Lenis (synced with GSAP ticker, reduced-motion aware)
- **Styling**: Tailwind CSS + CSS Custom Properties (`src/styles/tokens.css`, `src/styles/globals.css`)
- **Routing**: React Router DOM v6 (`/` + `/projects/:slug` + `*`)

## 2. Routing Plan
| Route | Page Component | Purpose |
| --- | --- | --- |
| `/` | `HomePage` | Immersive 3D exhibition homepage (Hero, About, Skills, Projects, Experience, Contact) |
| `/projects/:slug` | `ProjectDetailPage` | Dedicated technical breakdown, stack, media gallery, links, next/prev navigation |
| `*` | `NotFoundPage` | Clean architectural 404 fallback returning to `/` |

## 3. Data Flow
1. Central typed data modules live in `src/data/` (`profile.ts`, `skills.ts`, `projects.ts`, `experience.ts`, `contact.ts`) backed by `src/types/portfolio.ts`.
2. Homepage sections and `ProjectDetailPage` consume these data modules directly—no backend, database, or external CMS.
3. Scroll progress (`useScrollProgress`) and device capability (`useDevicePerformance`, `useReducedMotion`, `useWebGLSupport`) drive both HTML GSAP timelines and the persistent `CanvasRoot` 3D scene.

## 4. Asset & Information Checklist
| Item | Status | Phase Required | Notes |
| --- | --- | --- | --- |
| Name, Headline, Positioning | Received | Phase 4 | Aman Kumar Singh — Full-Stack Developer \| AI Application Development \| Generative AI |
| Verified Skills & Proficiencies | Received | Phase 4 | Java, C++, JS, Python, React, Tailwind, GSAP, Three.js, Node, Express, REST, Gemini, OpenAI, RAG, AI Agents |
| Initial 4 Projects (Core Info) | Received | Phase 5 | Pradeshik News Bihar, AI-Powered Task Manager, YouTube Music-Inspired App, Environmental Change Detection |
| Experience (MTC Group, EBluesys, RCCIIT, Education) | Received | Phase 6 | MTC Group PLC Programmer, EBluesys, RCCIIT, Education |
| Leadership & Extracurriculars | Received | Phase 6 | PPGS Media & Sponsorship Head, College Fest Anchor & Media/Distribution Head, Cricket Captain |
| Email, GitHub, LinkedIn, Instagram, WhatsApp | Received | Phase 6 | All direct links verified in `src/data/contact.ts` |
| High-Resolution Portrait Photograph | Received | Phase 4 | Saved to `public/assets/images/portrait.jpg` |
| Project Screenshots, Repo URLs, Live URLs | Pending | Phase 5+ | Optional/Pending per project in `src/data/projects.ts` |
| Current Resume PDF | Pending | Phase 6+ | Place `.pdf` in `public/assets/resume/` and set `resumePath` in `src/data/contact.ts` |
| Optional 3D `.glb` Custom Models | Optional | Phase 3+ | Procedural architectural 3D geometry is active |

## 5. Phase-to-File Implementation Mapping
- **Phase 1 — Complete Project Architecture**: Establish all directories, configs, types, docs, and scaffolded files.
- **Phase 2 — Core Design System, Preloader, Layout & Navigation**: `tokens.css`, `globals.css`, `MonogramLogo.tsx`, `Preloader.tsx`, `MainLayout.tsx`, `Navbar.tsx`, `MobileDrawer.tsx`, `ScrollProgress.tsx`, `Footer.tsx`, `PageMeta.tsx`, `AppRouter.tsx`, `App.tsx`, `main.tsx`.
- **Phase 3 — 3D Exhibition Environment & Camera/Lighting Rig**: `useDevicePerformance.ts`, `useWebGLSupport.ts`, `useReducedMotion.ts`, `WebGLErrorBoundary.tsx`, `CanvasRoot.tsx`, `metallicMaterials.ts`, `LightingRig.tsx`, `CameraRig.tsx`, `HeroSculpture.tsx`, `SpatialStructures.tsx`, `ParticleField.tsx`, `PortfolioScene.tsx`.
- **Phase 4 — Homepage Sections (Hero, About, Skills) & GSAP Choreography**: `gsapConfig.ts`, `lenisSetup.ts`, `scrollTimelines.ts`, `useScrollProgress.ts`, `useMediaQuery.ts`, `profile.ts`, `skills.ts`, `SectionHeader.tsx`, `SplitTextReveal.tsx`, `MagneticButton.tsx`, `HeroSection.tsx`, `AboutSection.tsx`, `SkillsSection.tsx`.
- **Phase 5 — Interactive 3D Projects Showcase & Dedicated Project Pages**: `projects.ts`, `ProjectCard3D.tsx`, `MediaPlaceholder.tsx`, `ProjectShowcase3D.tsx`, `ProjectsSection.tsx`, `ProjectDetailPage.tsx`, `NotFoundPage.tsx`.
- **Phase 6 — Experience Timeline, Contact Experience & Resume Integration**: `experience.ts`, `contact.ts`, `ExperienceSection.tsx`, `ContactSection.tsx`.
- **Phase 7 — Performance, Accessibility, Cross-Device Polish & Production Verification**: Full audit, bundle/DPR/reduced-motion verification, `tsc` + `vite build`, and live browser checks.
