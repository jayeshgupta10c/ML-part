# HireSense AI — Frontend

Built with **Next.js 14 (App Router) + Tailwind CSS 3 + TypeScript**.

---

## Quick Start

```bash
cd frontend
cp .env.example .env.local      # fill in your API URL
npm install
npm run dev                      # → http://localhost:3000
```

---

## Project Structure

```
frontend/
├── app/                         # Next.js App Router pages
│   ├── (landing)/page.tsx       # Marketing landing page  → /
│   ├── (auth)/
│   │   ├── layout.tsx           # Auth layout (split panel)
│   │   ├── login/page.tsx       # Sign in                 → /login
│   │   └── signup/page.tsx      # Register                → /signup
│   └── (dashboard)/
│       ├── layout.tsx           # Dashboard shell wrapper
│       ├── dashboard/page.tsx   # Overview                → /dashboard
│       ├── upload/page.tsx      # Upload resume           → /upload
│       ├── analysis/page.tsx    # AI analysis results     → /analysis
│       ├── jobs/page.tsx        # Job search + match      → /jobs
│       ├── insights/page.tsx    # Trait analytics         → /insights
│       ├── skills/page.tsx      # Skill gap               → /skills
│       ├── builder/page.tsx     # Resume builder          → /builder
│       └── profile/page.tsx     # XP + achievements       → /profile
│
├── components/
│   ├── ui/index.tsx             # Card, Badge, Input, Button, Avatar, Skeleton…
│   ├── charts/
│   │   ├── ScoreRing.tsx        # SVG circular score rings
│   │   └── index.tsx            # Recharts wrappers (bar, line, radar, keyword)
│   └── layout/
│       ├── Sidebar.tsx          # Collapsible nav sidebar
│       ├── Topbar.tsx           # Page header + notifications
│       └── DashboardLayout.tsx  # Shell that wraps all dashboard pages
│
├── lib/
│   ├── api.ts                   # ← ALL backend API calls live here
│   ├── mock-data.ts             # Dev mock data (mirrors API response shapes)
│   └── utils.ts                 # cn(), formatNumber(), timeAgo(), etc.
│
├── types/index.ts               # All TypeScript types (match your API responses)
├── styles/globals.css           # Tailwind directives + custom CSS components
├── tailwind.config.ts           # Design tokens: colors, fonts, shadows, animations
└── .env.example                 # Environment variable template
```

---

## Backend Integration

### 1. Set the API URL
```bash
# .env.local
NEXT_PUBLIC_API_URL=https://your-api.com/api/v1
```

### 2. All API calls live in one file
Every backend endpoint is mapped in `/lib/api.ts`. Each function has a comment showing the HTTP method and path:

```ts
// POST /auth/login → AuthResponse
authApi.login(email, password)

// POST /resume/upload → Resume
resumeApi.upload(file, onProgress)

// GET /analysis/:resume_id → AnalysisResult
analysisApi.get(resumeId)
```

### 3. Response shapes are typed
All response types are in `/types/index.ts`. Match your API responses to these types.

### 4. Replace mock data
Each page file has a comment showing where to swap mock data for real API calls:
```ts
// TODO: Replace with server-side data fetch
// const stats = await dashboardApi.stats();
const stats = MOCK_STATS; // ← remove this line
```

---

## Design System

| Token | Value |
|-------|-------|
| Primary | `navy-500` = `#1e3a5f` |
| Accent  | `emerald-500` = `#10b981` |
| Background | `cream-100` = `#faf8f4` |
| Body font | Plus Jakarta Sans |
| Display font | Playfair Display |

All design tokens are in `tailwind.config.ts`. Components use utility classes only — no inline styles except for dynamic chart colors.

---

## Key Design Decisions

- **Route groups** `(landing)`, `(auth)`, `(dashboard)` keep layouts isolated without affecting URLs
- **`/lib/api.ts`** is the single source of truth for all HTTP calls — backend devs only need this file
- **Mock data** in `/lib/mock-data.ts` mirrors API response shapes exactly — swap when ready
- **`USE_MOCK`** env flag lets you toggle between mock and real data per page
