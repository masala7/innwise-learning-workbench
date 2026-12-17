Here is the complete technical architecture for your Operations Learning OS—designed around Supabase, a modern React/Next.js frontend, and server-side AI/automation pipelines so everything stays fast, secure, and mobile-ready.

1. High-Level System Architecture
┌───────────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER (Frontend)                           │
│   Next.js (App Router) + TypeScript + Tailwind CSS (Apple-style Light UI) │
│   • Desktop App (Pages 1–4, 6–8)   • Mobile PWA (Page 5 + Offline Sync)   │
└────────────────────────────────────┬──────────────────────────────────────┘
                                     │ HTTPS / Auth JWT / Realtime WS
                                     ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                   SERVER / API LAYER (Edge & Middleware)                  │
│   • Next.js Middleware (Role-based route protection + /login redirect)    │
│   • Supabase Edge Functions / Next.js Route Handlers (API keys live here) │
│     - AI Drafting & Translation (OpenAI / Claude / ElevenLabs / etc.)     │
│     - Webhooks & Cron Sync (PMS / LMS → KPI snapshots & alerts)           │
│     - Outbound Nudges (WhatsApp / SMS / Slack via Twilio or webhooks)     │
└────────────────────────────────────┬──────────────────────────────────────┘
                                     │ Service Role (server-only) / User JWT
                                     ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                     DATA & PLATFORM LAYER (Supabase)                      │
│   ┌──────────────┐  ┌─────────────────┐  ┌──────────────┐  ┌───────────┐  │
│   │ Supabase Auth│  │ Postgres DB     │  │ Storage      │  │ Realtime  │  │
│   │ (Invite-only,│  │ (RLS on every  │  │ (Private     │  │ (Sprint   │  │
│   │  SSO, Magic  │  │  table + Views  │  │  buckets +   │  │  board &  │  │
│   │  Links)      │  │  & RPCs)        │  │  Signed URLs)│  │  alerts)  │  │
│   └──────────────┘  └─────────────────┘  └──────────────┘  └───────────┘  │
└───────────────────────────────────────────────────────────────────────────┘
2. Core Tech Stack
Layer,Technology,Why It Fits This App
Frontend Framework,Next.js (App Router) + TypeScript,"Handles server-side auth checks, fast page routing across all 8 pages, and built-in API routes."
Styling & UI,Tailwind CSS + shadcn/ui (Radix),"Ideal for a clean, light, Apple-inspired UI with rounded cards, subtle borders, and zero bloat."
Mobile Field Experience,Progressive Web App (PWA) + IndexedDB,"Lets cleaners/techs on Page 5 install it on their phones, cache checklists offline, and sync photo proofs when signal returns."
State & Data Fetching,TanStack Query (React Query),"Keeps dashboard KPIs, sprint boards, and filters snappy with caching and optimistic drag-and-drop updates."
Drag & Drop (Page 7),dnd-kit,"Lightweight, touch-friendly Kanban board for the Agile Sprint Board."
Charts (Pages 1 & 6),Recharts,"Clean, minimal line/bar charts matching the Apple UI aesthetic."
Backend & Database,"Supabase (Auth, Postgres, Storage, Realtime, Edge Functions)","Single unified backend with built-in Row Level Security (RLS), private file storage, and SQL RPCs."
AI & Media Integrations,"Server-side SDKs (OpenAI, Anthropic, ElevenLabs, etc.)",Strictly called from Edge Functions / Route Handlers—never from the browser.
Notifications,Twilio (WhatsApp/SMS) + Slack Webhooks + Resend (Email),Powers Nudge SME (Page 7) and Send to Field Team (Page 5).
Hosting,Vercel (Frontend/API) + Supabase Cloud,"Zero-devops deployments, preview URLs, and environment variable management."

3. Security & Access Control Architecture
Invite-Only Auth: Public sign-ups are disabled in Supabase Auth. Admins invite users via Page 8 (using a server-side admin endpoint), which triggers an automatic row in public.profiles.

Three Layers of Protection:

Next.js Middleware checks the session and profiles.role before rendering any page (e.g., a field_learner requesting /settings is redirected straight to /field).

Postgres Row Level Security (RLS) enforces data isolation on every table—so even if someone inspects network traffic, they can only query rows their role and region allow.

Private Storage Buckets (sme-intake-files, course-assets, field-photo-proofs, executive-briefings) use short-lived signed URLs rather than public links.

Secrets Management: All third-party API keys (OpenAI, Claude, ElevenLabs, Twilio, PMS webhooks) live exclusively in Vercel / Supabase Edge Function environment variables, never in integration_configs or browser code.

4. Asynchronous & AI Workflows
Instead of making the browser wait or exposing keys, heavy work runs through server endpoints / Edge Functions:

AI Prototype Generation (Page 3): Client sends { intake_id, format, language, tone } → Edge Function reads the linked gap_analyses + learning_objectives + ai_prompts → calls LLM API → writes structured rows into course_prototypes and prototype_sections → returns draft to UI.

PMS KPI Sync (Page 1 & Page 8): Scheduled Supabase Cron (pg_cron) triggers an Edge Function hourly/daily → pulls metrics from PMS/work orders → writes to kpi_snapshots, auto-creates friction_alerts if thresholds dip, and logs status in integration_logs.

Offline Field Sync (Page 5): When a cleaner checks off a step or snaps a photo offline, it queues locally in the browser (IndexedDB) → once online, uploads photo to field-photo-proofs and writes completion to field_task_submissions.

5. Suggested Folder Structure (Next.js App Router)
src/
├── app/
│   ├── (auth)/login/page.tsx               # Log In page (public)
│   ├── (app)/
│   │   ├── layout.tsx                      # Shared top nav + role guard
│   │   ├── dashboard/page.tsx              # Page 1: Operations Learning Dashboard
│   │   ├── sme-intake/page.tsx             # Page 2: SME Intake & Gap Analysis
│   │   ├── ai-studio/page.tsx              # Page 3: AI Content & Prototyping Studio
│   │   ├── course-library/page.tsx         # Page 4: Course & SOP Library
│   │   ├── leadership/page.tsx             # Page 6: Desktop Leadership & Onboarding
│   │   ├── sprint-board/page.tsx           # Page 7: Agile Sprint Board
│   │   └── settings/page.tsx               # Page 8: Settings & Integrations (Admin)
│   ├── field/page.tsx                      # Page 5: Mobile-First Field View (PWA)
│   └── api/                                # Server-only routes (AI, webhooks, nudges)
├── components/                             # Shared Apple-UI cards, nav, tables, charts
├── lib/
│   ├── supabase/                           # browser.ts, server.ts, middleware.ts
│   └── auth/                               # Role routing helpers & guards
└── types/                                  # Generated Supabase TypeScript types