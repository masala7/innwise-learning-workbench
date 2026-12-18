# Operations Learning Workbench — Build Audit

Audit date: 2026-12-17

## Summary

The Lovable frontend prototype is substantially built and runnable. The eight documented workbench sections are represented by routes, and core interactions work locally with sample data.

This is now a functional authenticated frontend prototype backed by Supabase. External LMS/PMS webhooks, SMS/WhatsApp, Slack, Google/Microsoft SSO, and paid notification providers remain excluded as requested.

## Built and verified

- Production build succeeds.
- Existing Vitest suite passes: 2 test files and 14 tests.
- Eight application routes are present:
  - `/` — Operations Learning Dashboard
  - `/intake` — SME Intake and Gap Analysis
  - `/studio` — AI Content and Prototyping Studio
  - `/library` — Course and SOP Library
  - `/field` — Mobile Field Learning
  - `/leadership` — Leadership and Onboarding
  - `/sprints` — Agile Sprint Board
  - `/settings` — Settings and Integrations
- Global navigation, search, route metadata, 404 handling, and sample page interactions are implemented.
- Local-preview flows exist for intake creation and editing, library filtering, catalogue export, field checklist progress, photo selection, sprint cards, roleplay choices, and settings toggles.
- The UI explicitly identifies sample data and preview-only behavior where cloud behavior would normally occur.
- Supabase is connected and core application persistence is implemented.
- Authentication is implemented for email/password and magic-link flows.

## Completed items

### Cloud database and persistence

- Core Supabase tables are created for profiles, SME intakes, gap analyses, objectives, courses, prototypes, assets, prompts, sprints, field submissions, KPIs, alerts, settings, integrations, and logs.
- Row Level Security is enabled on the core tables.
- The initial prototype data is seeded in Supabase.
- The SME intake page loads, creates, and updates records in Supabase.
- The Course and SOP Library loads the course catalog from Supabase.
- The Sprint Board loads, creates, moves, and refreshes records in Supabase.
- Browser validation confirmed persisted records remain available after page reload.
- Anonymous prototype policies were removed; authenticated-only application policies are active until role and region policies are refined.

### Authentication and login

- Public `/login` page created.
- Email/password sign-in implemented.
- Magic-link sign-in implemented.
- Forgot-password and password-update flow implemented.
- Inactive-account handling implemented.
- Automatic role-based routing implemented for admin, SME, director, and field roles.
- Unauthenticated route access redirects to `/login`.
- Already signed-in users are redirected away from `/login`.
- Public sign-up disabled in Supabase Auth.
- Basic navigation scope implemented by role.
- Google and Microsoft SSO left unimplemented as requested.
- Profile records are created automatically from invited Auth users.
- Temporary anonymous RLS policies replaced with authenticated policies.

### AI and content generation

- Server-only Gemini generation endpoint added for structured outlines, scripts, quizzes, translations, and branching scenarios.
- Gemini credentials remain in server environment variables and are never exposed to browser code.
- Studio generation requires an authenticated Supabase session.
- Generated prototypes persist in `course_prototypes`.
- Generated outline, script, quiz, and scenario sections persist in `prototype_sections`.
- Initial AI prompt records are seeded in Supabase.
- Generated script content is displayed in the Studio draft view.
- Playwright verified live Gemini generation with a confirmed prototype and four persisted sections.

### File storage and uploads

- Private `sme-intake-files`, `field-photo-proofs`, and `course-assets` buckets created in Supabase Storage.
- Bucket MIME types and file-size limits configured.
- Authenticated Storage RLS policies created for upload, download, and ownership.
- SME intake attachments upload into the user's private folder.
- Intake attachment paths are stored in `sme_intakes.attachment_paths`.
- Field photos upload into the private field-photo bucket.
- Field photo submission rows store storage paths.
- Signed download URL helper added for private assets.
- Playwright verified authenticated SME document and field photo uploads.

### Field experience

- Persistent field checklist rows added to Supabase.
- Field task submissions persist progress and completed status.
- Checklist progress loads from Supabase after sign-in.
- Checklist completion can save or queue offline in local browser storage.
- Field region and language controls added.
- Field search and module selection remain active in the mobile preview.
- PWA manifest and icon added.
- Service worker added for app-shell caching and offline fallback.
- Mobile Playwright verification passed at 390 × 844 with persisted checklist completion.
- Remaining: backend field-lead and safety escalation, IndexedDB photo queueing, role/region assignment records, and low-bandwidth media variants.

### Leadership and onboarding

- Learning paths, milestones, enrollments, milestone progress, scenario attempts, course completions, and executive briefings tables created.
- Market Director 90-Day Journey seeded with four milestone stages.
- Leadership milestone completion persists in Supabase.
- Path enrollment progress recalculates as milestones are completed.
- Scenario choices and feedback persist in `scenario_attempts`.
- Executive briefing records load from Supabase.
- Private `executive-briefings` Storage bucket and authenticated policies created.
- Director Playwright verification passed for enrollment, milestone progress, scenario attempts, and briefing loading.
- Remaining: detailed regional assignment filtering, curriculum editing controls, downloadable briefing files, and deeper course-completion integration.

### Sprint board

- Due dates, sign-off records, stage activity, and in-app nudge records added to Supabase.
- Sprint item creation persists due dates.
- Stage moves persist and create move-history activity.
- Moving into SME Review creates or loads a sign-off record.
- Sign-off tracker supports approve and request-changes actions.
- In-app nudges persist as sprint nudge records.
- Board refresh reloads cards and sign-offs from Supabase.
- Desktop drag-and-drop and touch-friendly “Move to next stage” controls added.
- Domain filtering remains available.
- Playwright verified create, move, due-date, sign-off refresh, and reload persistence.

### Quality and validation

- Prettier formatting applied across application source and PWA assets.
- ESLint passes with zero errors; six existing Fast Refresh warnings remain in shared UI components.
- Unit tests expanded to 14 passing tests.
- Route coverage tests now include login and all eight application routes.
- Sprint stage transition tests cover normal progression and the terminal stage.
- Production build passes.
- Desktop and 390 × 844 mobile login layouts visually verified.
- All protected routes verified to redirect to `/login` when unauthenticated.
- Login headings, email fields, and password fields verified for desktop and mobile accessibility smoke coverage.
- Navbar profile chip verified for all four test roles.
- `/profile` page verifies role, region, status, full name, email, language, save, reload persistence, and sign-out.

### Multi-role test accounts

Admin: Admin-2026-Test
SME: SME-2026-Test
Director: Director-2026-Test
Field learner: Field-2026-Test

- Admin test account: `test-admin@innwise.local`
- SME test account: `test-sme@innwise.local`
- Director test account: `test-director@innwise.local`
- Field learner test account: `test-field@innwise.local`
- Each test profile is active and assigned region `Mexico`.
- Playwright verified each account's landing route and allowed/hidden page access.
- Admin: full access to all eight pages.
- SME: Dashboard, Intake, AI Studio, Library, and Sprint Board; hidden from Field, Leadership, and Settings.
- Director: Dashboard, Intake, Library, Leadership, and Sprint Board; hidden from AI Studio, Field, and Settings.
- Field learner: Field and Library only; Library is limited to Published resources.
- Director intake fields and save action are read-only.
- Director and SME Sprint controls are scoped; admin retains create/move controls.
- SME AI Studio generation is disabled.

### Integrations and settings

- Platform settings persist in Supabase.
- Localization defaults, supported regions, and offline/translation preferences persist.
- Integration status records load for Supabase, Gemini, CSV import, LMS, PMS, Slack, and SMS/WhatsApp.
- Workspace profile roles and active status can be reviewed and updated by admins.
- Integration activity logs persist and display recent settings/import events.
- Free CSV KPI import creates `kpi_snapshots` records and integration log entries.
- Google/Microsoft SSO remains excluded.
- Twilio SMS/WhatsApp and Slack notifications remain excluded or not enabled.
- LMS/LXP and PMS/API webhooks remain excluded; CSV/JSON import is the available free alternative.
- No provider secrets are stored in browser-visible configuration.

### Analytics and measurement

- Dashboard KPI cards load latest Supabase `kpi_snapshots`.
- KPI CSV export includes metric, value, change, region, and timestamp.
- Open friction alerts load from Supabase and render on the dashboard.
- Free friction-alert CSV import writes `friction_alerts` and integration logs.
- Course, field, and leadership completion averages load from Supabase.
- Active sprint and SME-review counts load from `sprint_items`.
- Baseline KPI and friction data are seeded only when the analytics tables are empty.
- Playwright verified live KPI values, friction alerts, and KPI CSV download.
- Remaining: scheduled PMS/LMS feeds, time-series SLA charts, role/region/domain aggregation, source refresh metadata, and long-term trend calculations.

## Playwright browser verification

A desktop browser pass at 1440 × 1000 and a mobile browser pass at 390 × 844 completed successfully:

- All eight primary routes load and render their page headings.
- Dashboard KPI export opens and displays the expected preview confirmation.
- SME intake creation and gap-analysis save confirmations work.
- AI Studio prototype generation, quiz-tab navigation, and related controls work.
- Library search, empty-search handling, module preview, and preview close work.
- Field checklist interactions progress correctly and enable completion at 100%.
- Leadership scenario selection displays the expected feedback.
- Sprint item creation and settings navigation work.
- Global search returns matching navigation results.
- The mobile field view renders without page or console errors and remains usable at 390 × 844.
- No browser console errors or uncaught page errors were detected during the tested flows.
- Authentication browser checks passed for unauthenticated redirects, password sign-in, role routing, `/login` session redirect, sign-out, and protected-route redirects.
- Gemini browser generation passed with an authenticated session and persisted one prototype with four sections.

The Playwright passes verified the frontend preview, Supabase persistence, authentication, Gemini generation, Storage uploads, field PWA behavior, leadership progress, sprint workflows, settings, and analytics.

## Remaining future enhancements

- Google/Microsoft SSO
- LMS/LXP and PMS API webhooks
- Twilio SMS/WhatsApp and Slack notification providers
- Scheduled KPI synchronization and time-series SLA charts
- Full regional/domain report scoping
- IndexedDB photo queueing and low-bandwidth media variants
- Deeper role and region assignment management
