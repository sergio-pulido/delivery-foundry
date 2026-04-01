# Nekotori Master Frontend Design Standards

This document defines the architectural blueprint and best practices for building modern, performant, and maintainable user interfaces in the Nekotori workspace.

---

## 🏗️ The "Clean Frontend" Structure

All new Next.js projects MUST use the `src` directory to separate application logic from configuration.

### 1. Directory Layout
```
src/
├── app/                # Next.js App Router (Routing, Layouts, Server Components)
├── components/         # React Components
│   ├── ui/             # Atomic Primitives (Buttons, Inputs, etc. - shadcn/ui style)
│   ├── layout/         # Shells, Headers, Sidemars
│   └── modules/        # Feature-specific, complex components (e.g., DashboardGraphs)
├── hooks/              # Reusable React Hooks
├── lib/                # Third-party instance configs (api clients, analytics, utils)
├── services/           # Data fetching logic (Client-side fetchers or Server Action wrappers)
├── store/              # Global state management (Zustand stores)
├── types/              # Centralized TypeScript definitions
└── styles/             # Global CSS, Tailwind fonts, and themes
```

---

## 🧩 Component Architecture

### 1. Separation of Concerns
*   **UI Primitives**: These should be pure, presentation-only components. No business logic.
*   **Feature Modules**: These can be connected to stores or perform data mutations.
*   **Route Components**: Components directly inside `app/` should primarily handle layout and data orchestrations.

### 2. Client vs Server Components
*   **Favor Server Components** by default for SEO and performance.
*   **Isolate Client Components**: Use `"use client"` only for components requiring interactivity (`useState`, `useEffect`, Browser APIs).

---

## 🔄 Data & State Management

### 1. Data Fetching
*   **Server-Side**: Use native `fetch` with caching/tags inside Server Components.
*   **Client-Side**: Use **TanStack Query** for complex caching, optimistic updates, and loading states.

### 2. Forms & Mutations
*   **Server Actions**: The primary way to handle data mutations.
*   **React Hook Form + Zod**: Mandatory for form validation and state.
*   **useActionState**: Use for handling action results (success/errors) in the UI.

### 3. Global State
*   Avoid React Context for high-frequency updates. Use **Zustand** for lightweight global state.

---

## 🎨 Styling & Design System

### 1. Tailwind Standard
*   Use `tailwind-merge` and `clsx` to handle dynamic class joining safely.
*   Standardize on a central `tailwind.config.ts` (ideally shared or copied from `best-practices`).

### 2. Animations
*   Use **Framer Motion** for micro-interactions (hover, entrance, exit).
*   Keep animations subtle and performance-conscious (favor CSS transitions where possible).

---

## ⚡ Best Practices Checklist

- [ ] **Accessibility**: Use semantic HTML and ARIA labels. Test with screen readers.
- [ ] **Performance**: Optimize images with `next/image`. Use dynamic imports for large heavy components.
- [ ] **Type Safety**: No `any`. Use strict TypeScript everywhere.
- [ ] **Error Boundaries**: Wrap major UI sections to prevent full page crashes.
- [ ] **Suspense**: Provide meaningful `loading.tsx` and skeletons for better perceived performance.
- [ ] **PWA**: Include a manifest and service worker for mobile-class experiences.
- [ ] **Sanitization**: All user content output MUST be wrapped in `dompurify` or an equivalent.

---

## 🏢 Multi-Tenant Engineering

For SaaS applications supporting multiple organizations or "flavors" (e.g., Nectios, Gencat, Nexos).

### 1. The Tenant Resolve Strategy
Apps MUST use a consistent `resolveTenantConfig` utility that works across:
*   **Client**: Reads from local config hooks.
*   **Server**: Reads from headers injected by the **Middleware**.
*   **DX**: Use `dev-tenant.js` style CLI tools to swap `.env.local` based on tenant examples.

### 2. Tenant-Aware Context
Use a `TenantProvider` and `useTenant()` hook to centralize:
*   **Branding**: Logos (mobile vs. desktop), primary/secondary colors.
*   **Feature Flags**: Toggle chat, billing, or experimental modules per tenant.
*   **Navigation**: Dynamic Sidenav items based on the active flavor.

---

## 🚫 Specialized Error Experiences

Standardize on explicit UX for common HTTP failures beyond 404.

*   **403 Forbidden (`PermissionDeniedPage`)**:
    *   Informative locking icon.
    *   Clear Catalan/English messaging about restricted access.
    *   "Request Access" action if applicable.
    *   *Rule*: Never redirect a 403 to the Login page if the user is already authenticated. Show the restricted state.

---

## ⚙️ Advanced Next.js Configuration

Standard `next.config.ts` must include:
*   **Standalone Output**: `output: 'standalone'` for ultra-slim Docker images.
*   **Strict Headers**: `X-Frame-Options: DENY`, `Referrer-Policy: origin-when-cross-origin`.
*   **Image Security**: Strictly defined `remotePatterns` and `minimumCacheTTL`.
*   **Performance**: Use `optimizePackageImports` for heavy component libraries.

---

## 🏛️ The Architecture of Excellence

We build for **Performance First** using the latest Next.js 16 patterns.

### 1. React Server Components (RSC) & Streaming
*   **Server by Default**: All components MUST be Server Components unless client-side interactivity (state, effects, browser APIs) is strictly required.
*   **Suspense-Driven Streaming**: Use React `Suspense` to stream slow data-fetching parts of the UI, allowing the user to see the static shell (PPR) immediately.
*   **Data Fetching**: Use the new Next.js 16 `use cache` directive for granular, high-performance server-side caching.

### 2. Partial Prerendering (PPR) & Cache Components
*   **Instant Shells**: Every page MUST have a static shell (navigation, sidebars, headers) that loads in <200ms using PPR.
*   **Dynamic Holes**: Personalized content or real-time data MUST be encapsulated in `Cache Components` to optimize revalidation.

### 3. Advanced Routing for UX Excellence
*   **Intercepting Routes**: Use `(.)photo/[id]` style intercepting routes for "Context-Preserving Modals" (e.g., viewing a gallery item or a login form without leaving the current list).
*   **Parallel Routes**: Use `@slots` to build complex dashboards where different sections can load, error, or stream independently.

---

## 🏛️ The Nekotori App Anatomy

Every product ecosystem MUST be divided into three distinct functional areas to optimize for purpose and SEO.

### 1. The Marketing Site (`/`)
*   **Landing Page**: High-fidelity value proposition, hero section, and lead capture.
*   **Pricing Page**: Transparent tiered plans or contact-for-quote options.
*   **Contact Page**: Lead generation form with department routing.
*   **FAQ / Learn**: Knowledge base or marketing hub for inbound traffic.

### 2. The Auth Flow (`/auth/*`)
*   **Layout**: Minimalist, distraction-free. Unified branding across all apps.
*   **Pages**: Login, Registration, Forgot Password, Reset Password, MFA Challenge.
*   **Requirement**: Must support secondary "Security Check" (MFA/Passkey) seamlessly.

### 3. The Platform (`/dashboard`, `/account`, `/admin`)
*   **Home/Dashboard**: The primary operational cockpit.
*   **Account Settings**: User profile, security (password/MFA), billing, and sessions.
*   **Admin Section**: User management, system health, and audit logs.
*   **Legal Section**: Terms, Privacy, and Cookie Policy (can be shared with Marketing).

---

## ✨ The "UX of Excellence" DNA

### 1. Accessibility (a11y) First
*   **Semantic HTML**: NO `div` soup. Use `<header>`, `<main>`, `<nav>`, and `<button>`.
*   **Keyboard Mastery**: Every interactive element MUST be focusable and operable via keyboard (`tab + space/enter`).
*   **ARIA Labels**: Use `aria-label` and `aria-live` for dynamic updates (notifications/errors).
*   **Contrast**: Every UI state MUST pass WCAG AA (4.5:1) minimum contrast.

### 2. Micro-Interactions & Motion
*   **Layout Transitions**: Use Framer Motion or View Transitions API for "shared element" transitions between pages.
*   **Optimistic UI**: Every mutation MUST reflect change immediately on the UI (optimistic update) while the server processes (using `useOptimistic`).
*   **Skeleton States**: Never show a blank screen. Use Shimmer skeletons that match the final content structure exactly.

### 3. Layout Perfection
*   **Navigation**: Topnav (Logo + User Dropdown) + Sidenav (Navigation + Mobile Hamburger).
*   **Responsive Breakpoints**: Design Desktop-First for B2B, but enforce Mobile-Perfect for B2C.
*   **Feedback Loops**: Success/Error Sonner toasts for EVERY mutation action.

---

## 🚀 The "WOW Factor": 3D & Gaming Excellence

For projects that require peak immersion and state-of-the-art visuals.

### 1. 3D & Immersive (The "Jesiland" Standard)
*   **Core Engine**: **Three.js** via **React Three Fiber (R3F)**.
*   **Optimization**: Always use GLTF/GLB models with DRACO compression.
*   **Interactions**: Implement Raycasting for 3D item selection and environmental triggers.
*   **Performance**: Use `react-three/drei` for optimized helper components (Environment, Sky, HTML-in-3D).

### 2. Games Area (The "Aliasawake" Standard)
*   **Game Engines**: Utilize **Phaser** or **PixiJS** for 2D, and **R3F** for 3D gaming.
*   **Architecture**: Follow **ECS (Entity Component System)** patterns for complex game state to maintain performance at scale.
*   **Synchronization**: For multiplayer, use **Socket.io** or **Colyseus** with authoritative server logic.

### 3. Extras & "Crazy Amazing" Things
*   **Canvas Effects**: Use custom Shaders (GLSL) for background distorts and "liquid" UI effects.
*   **Scroll Excellence**: Implement **Lenis** or **Locomotive Scroll** for smooth, curated scrolling experiences.
*   **Micro-Storytelling**: Use **Lottie** or **Rive** for interactive, vector-based character animations.
*   **Audio UX**: Subtle SFX for hover/click using **Howler.js** to add a tactile dimension to the digital experience.

Our apps follow a strict "Context-Aware Shell" pattern to maximize navigation clarity.

### 1. The Global Topnav
*   **Left (TL)**: Interactive Logo + App Name (Links to `/`).
*   **Center (M)**: Global Search (Command-K style) or secondary navigation links.
*   **Right (TR)**:
    *   Notifications Bell (with badge/dropdown).
    *   **User Avatar Dropdown**:
        *   Profile: Name, Email.
        *   Links: **Account**, **Admin** (if authorized), **Legal**, and **Logout** (red).

### 2. Navigation & Shell
*   **Desktop Sidenav**: Permanent or collapsible vertical menu.
    *   *Sidenav is Contextual*: Switching from "Workspace" to "Account" swaps the sidebar menu entirely.
*   **Mobile Experience**:
    *   **Hamburger Button (TL)**: Opens a drawer with the current contextual sidenav.
    *   **Context Indicator**: The Topnav clearly states where the user is (e.g., "Account Settings").
*   **Bottom Navbar**: Mandatory for mobile-focused dashboards to provide thumb-friendly primary actions.

### 3. Footers & Banners
*   **Marketing Footer**: Rich directory of links, social icons, and newsletter signup.
*   **Platform Footer**: Minimalist Copyright + Legal links.
*   **Cookies Banner**: Non-intrusive bottom banner with "Accept All" and "Preferences" (using local storage state).

---

## 📜 Standard Navigation Flow
```mermaid
graph TD
    M[Marketing Site] -->|Login| A[Auth Pages]
    A -->|Success| P[Platform Dashboard]
    P -->|Switch| AC[Account Section]
    P -->|Switch| AD[Admin Section]
    AC -->|Link| L[Legal Pages]
    M -->|Link| L
```
