# Portfolio Build Journal

> A documented journey of building my Senior Frontend Engineer portfolio.  
> Each entry captures decisions, commands, and reasoning for future reference.

---

## Project Overview

**Goal:** Create a portfolio website that establishes my position as a Senior Frontend Engineer and UI Platform Architect with 9+ years of experience.

**Tech Stack Decision:**
- **Next.js 14+** - Demonstrates SSR/SSG expertise (mentioned in resume)
- **TypeScript** - Type-safe development (core skill)
- **Tailwind CSS** - Rapid UI development, shows modern CSS practices
- **App Router** - Latest Next.js patterns

---

## Build Log

### Day 1 - Project Initialization
**Date:** 2026-06-22

#### Step 1: Create Next.js Project
**Status:** ✅ COMPLETED | **Completed On:** 2026-06-22

**Command Executed:**
```bash
cd /Users/mrenus681@apac.comcast.com/Documents/learning/portfolio
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

**Flags Explained:**
| Flag | Purpose |
|------|---------|
| `--typescript` | Type safety, industry standard |
| `--tailwind` | Utility-first CSS framework |
| `--eslint` | Code quality enforcement |
| `--app` | Next.js App Router (latest pattern) |
| `--src-dir` | Clean separation: `src/` for code |
| `--import-alias "@/*"` | Clean imports like `@/components/Button` |

**Why This Setup:**
- Mirrors enterprise-grade project structure I've built at Comcast
- Showcases knowledge of modern React patterns
- Easy to extend with Micro-Frontend architecture if needed

**Generated Structure:**
```
portfolio/
├── src/
│   └── app/          # App Router pages
├── public/           # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── eslint.config.mjs
```

---

#### Step 2: Install Additional Dependencies
**Status:** ✅ COMPLETED | **Completed On:** 2026-06-22

**Command Executed:**
```bash
npm install framer-motion lucide-react
```

**Packages:**
| Package | Purpose |
|---------|---------|
| `framer-motion` | Smooth animations, page transitions, scroll effects |
| `lucide-react` | Modern, lightweight icon library |

**Why These:**
- Professional portfolios need micro-interactions for engagement
- Icons enhance visual communication without custom SVGs
- Both are tree-shakable (only imports what you use)
- Standard in enterprise Design Systems

---

#### Step 3: Project Structure & Components
**Status:** ⏳ PENDING

**Planned Structure:**
```
src/
├── app/
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Landing page
│   └── globals.css       # Tailwind + custom styles
├── components/
│   ├── ui/               # Reusable UI primitives
│   ├── sections/         # Page sections (Hero, Skills, etc.)
│   └── layout/           # Header, Footer, Navigation
├── lib/
│   └── data.ts           # Resume data as typed constants
└── types/
    └── index.ts          # TypeScript interfaces
```

---

## Architecture Decisions

### Portfolio Section Weightage

Based on resume analysis, content will be prioritized:

| Section | Priority | Reasoning |
|---------|----------|-----------|
| Hero | Critical | First impression - "9+ years, 14 engineers, Architecture" |
| Experience Timeline | High | Comcast tenure with quantified achievements |
| Technical Skills | High | Full-stack mastery visualization |
| AI/ML Projects | High | Differentiator - RAG, MCP, Voice search |
| Performance Metrics | Medium | 35% bundle reduction, 23% faster loads |
| Design Systems | Medium | Atomic Design, Storybook expertise |
| Contact/CTA | Medium | Clear path to connect |

---

### Day 2 - Dark Mode & Polish
**Date:** 2026-06-28

#### Step 4: Dark Mode Implementation
**Status:** ✅ COMPLETED | **Completed On:** 2026-06-28

**Architecture Pattern: `useSyncExternalStore`**

Chose React 18's `useSyncExternalStore` over useState + useEffect for external state:

| Approach | Problem |
|----------|---------|
| `useState` + `useEffect` | Hydration mismatch, cascading renders |
| `useSyncExternalStore` | SSR-safe, single source of truth |

**Files Created:**
```
src/components/providers/ThemeProvider.tsx  # Context + useSyncExternalStore
src/components/ui/ThemeToggle.tsx           # Sun/Moon toggle button
```

**Key Implementation Details:**
- Two external stores: localStorage + system preference (media query)
- Custom event dispatch for same-tab updates (storage event is cross-tab only)
- Inline `<script>` in layout.tsx prevents flash of wrong theme
- `suppressHydrationWarning` on `<html>` for class mismatch
- `resolvedTheme` export tells UI actual dark/light state when set to "system"

**Pattern Learned:**
```tsx
// useSyncExternalStore replaces useState for external data
const theme = useSyncExternalStore(
  subscribeToStorage,    // Subscribe function
  getStoredTheme,        // Client snapshot
  getServerTheme         // Server snapshot (SSR)
);
```

---

#### Step 5: Smooth Scroll
**Status:** ✅ COMPLETED | **Completed On:** 2026-06-28

**CSS Addition:**
```css
html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

**Why CSS over JS:**
- Zero JavaScript overhead
- Respects user accessibility preferences
- Works with all anchor links automatically

---

#### Step 6: Resume Download
**Status:** ✅ COMPLETED | **Completed On:** 2026-06-28

**Placement:** Hero section CTA button

**Implementation:**
- PDF stored in `/public/resume.pdf`
- Download attribute forces browser download vs preview
- Secondary CTA alongside "Get in Touch"

---

## Notes & Learnings

### React Compiler Strictness (2026-06-28)
The React Compiler enforces stricter rules than traditional React:
- No `setState` directly inside `useEffect` body
- Must use `useSyncExternalStore` for external state
- Cascading render warnings help identify performance issues

### Theme Flash Prevention
Order matters:
1. Inline script in `<head>` applies class immediately
2. React hydrates and `useSyncExternalStore` reads same state
3. `useRef` tracks if theme already applied to avoid redundant DOM update

---

## Future Enhancements

- [ ] Add Storybook for component documentation
- [x] ~~Implement dark/light theme toggle~~
- [ ] Add blog section for technical writing
- [ ] Set up CI/CD with GitHub Actions
- [ ] Configure analytics (privacy-focused)

---

*Last updated: 2026-06-28*
