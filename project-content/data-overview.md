To keep your Operations Learning OS running without anyone having to manually copy-paste spreadsheets all day, data flows into Supabase from four main sources: automated operational systems, SMEs, you (the Admin/ID), and the learners themselves.

Here is exactly how data is fed and who feeds it.

1. Operational Systems (Automated Feeds — No Human Effort)
Instead of you typing in guest review scores or maintenance delays by hand, external tools push snapshots into Supabase automatically using webhooks, scheduled API syncs (Supabase Edge Functions / cron jobs).

Property Management System (PMS) / Work Orders → Feeds kpi_snapshots and friction_alerts on Page 1 (e.g., Guest Review Scores, Turnover Times, SLA Compliance, Maintenance Reopen Rates).

Enterprise LMS / LXP (if already in use) → Syncs existing completion logs and historical learner records into course_enrollments / courses via Page 8.

Authentication & HR Roster → Provisions new hires and deactivates departed staff in profiles via Supabase Auth (SSO/Google Workspace) or Admin invites.

2. Subject Matter Experts (SMEs — Semi-Structured Human Input)
Busy Regional Directors, Area Managers, Maintenance Leads, and Guest/Owner Relations Leads shouldn't be asked to write courses. They feed raw operational reality into the system in low-friction ways:

On Page 2 (SME Intake & Gap Analysis): They submit quick forms, upload rough SOP docs, paste Zoom transcripts, or drop voice memos directly into Supabase Storage (sme-intake-files), creating rows in sme_intakes.

On Page 3 (AI Studio) & Page 7 (Agile Sprint Board): They leave review comments and click Approve / Request Changes, updating sme_signoffs and moving cards along the pipeline.

3. Admin / Instructional Designer & AI Specialist (You — Curated & AI-Assisted Input)
You are the engine turning raw inputs into structured, published learning:

On Page 2: You write/refine the Gap Analysis (Current State vs. Desired State), root cause, and learning objectives (gap_analyses, learning_objectives).

On Page 3: You (with AI APIs via server-side Edge Functions) generate course outlines, scripts, quizzes, branching scenarios, and multi-modal assets (course_prototypes, prototype_sections, learning_assets, ai_prompts) and save generated media to course-assets in Storage.

On Page 4 & Page 6: You publish finished modules to the Course & SOP Library (courses), build Day 1–30–60–90 onboarding paths (learning_paths, path_milestones), and upload executive briefings (executive-briefings).

On Page 7 & Page 8: You create sprints, assign SMEs, send nudges, configure localization/languages, manage user roles, and toggle integrations (sprints, sprint_items, platform_settings, integration_configs).

4. Learners (Frontline Staff & Leadership — Usage & Proof Data)
Every time someone trains or verifies a task on the ground, they automatically generate the analytics that power Pages 1, 5, and 6:

Frontline Cleaners & Maintenance Techs (Page 5): Check off mobile SOP steps, mark microlearning complete, and upload photo proof directly into field-photo-proofs in Supabase Storage—feeding field_task_submissions.

Market Directors & Area Managers (Page 6): Complete onboarding modules and make choices in branching scenario simulations—feeding path_enrollments and scenario_attempts.
Data Source / Role,Primary Pages Fed,Supabase Tables / Buckets Updated,Method
"External Systems (PMS, LMS, Messaging)","Page 1, Page 8","kpi_snapshots, friction_alerts, integration_logs",Automated webhooks / Edge Functions (cron)
"SMEs (Ops, Maint., Guest Leads)","Page 2, Page 3, Page 7","sme_intakes, sme_signoffs, sme-intake-files bucket","Async forms, voice/doc uploads, review clicks"
Admin (You — ID & AI Specialist),Pages 2–8,"gap_analyses, course_prototypes, courses, learning_paths, sprints, platform_settings",Direct workbench UI + AI API Edge Functions
"Frontline Learners (Cleaners, Techs)",Page 5 (feeds Page 1),"field_task_submissions, field-photo-proofs bucket",Mobile checklist taps & photo uploads
"Leadership Learners (Directors, Managers)",Page 6 (feeds Page 1),"path_enrollments, scenario_attempts, course_completions",Completing modules & branching simulations

Practical MVP tip: For version 1, you don't need live PMS webhooks on day one. You can seed kpi_snapshots and friction_alerts with a CSV upload or manual Edge Function/SQL script while you get Pages 1–5 working end-to-end, then plug in live API webhooks later in Page 8.