Page 6 (Desktop Leadership & Onboarding Paths) is the structured learning portal tailored for remote and office-based leaders—Market Directors, Area Operations Managers, and Guest/Owner Relations Leads. Unlike the bite-sized, mobile-first field view on Page 5, this page focuses on multi-week onboarding journeys (Day 1–30–60–90), branching decision-making simulations, and executive briefings.

What It Should Do
Deliver role-based onboarding tracks: Guide new hires and promoted managers through phased learning milestones (e.g., Phase 1: Foundations & STR Economics, Phase 2: Field Ops & SLA Compliance, Phase 3: Market P&L & Owner Relations).

Run interactive scenario simulations: Present branching leadership scenarios (such as a homeowner threatening contract termination over recurring HVAC delays, or a high-stakes guest escalation) where learners choose a response and see operational/financial consequences.

Host executive briefings & playbooks: Provide a clean library of downloadable PDFs, short leadership video briefings, and policy playbooks.

Track leadership progress & onboarding speed: Show completion percentages, active enrollments, and average onboarding speed across markets—connecting directly back to the KPIs on Page 1.

User Flow
Pick a track or filter by role: A leader signs in on desktop and views their assigned onboarding journey (or filters tracks by Market Directors, Area Managers, Guest Ops Leads).

Work through milestones: They step through phased modules in sequence, with progress bars and status tags (Completed, In Progress, Upcoming) updating automatically.

Practice with branching scenarios: Clicking Preview Interactive Module launches a decision-tree simulation where their choices are logged and feedback is shown based on AvantStay's escalation frameworks.

Administer paths (for IDs/Admins): Click + Create Onboarding Path, Manage Curriculum Map, or Edit Branching Logic to adjust milestones, link modules from Page 4 (Course & SOP Library), or refine scenario scripts in Page 3 (AI Studio).

Who It Is Accessible To
Market Directors, Area Operations Managers & Guest/Owner Relations Leads: Primary learners with access to their assigned onboarding tracks, interactive simulations, executive briefings, and personal progress.

Instructional Designer / AI Learning Specialist (Admin): Full access to create/edit learning paths, manage branching scenario logic, inspect learner enrollment rosters, and export progress reports.

Executive Leadership / Regional Directors: Read access to market-level onboarding speed, completion analytics, and executive briefings for their regions.

Frontline Cleaners & Maintenance Techs: Not routed here; they use Page 5 (Mobile-First Field View).

Database Connection (Supabase)
Model phased paths and branching scenarios cleanly in Postgres, pairing with Supabase Storage for downloadable executive playbooks and briefing videos:

Core tables & storage to support Page 6:

learning_paths (id, title, target_role, description, duration_days, status, sme_id, created_at)

path_milestones (id, path_id, phase_label, title, day_range, sort_order)

path_milestone_courses (milestone_id, course_id, is_required, sort_order) (links to courses from Page 4)

path_enrollments (id, path_id, user_id, status, progress_pct, started_at, completed_at)

scenario_simulations & scenario_attempts (id, simulation_id, user_id, chosen_path JSONB, outcome_score, completed_at)

executive_briefings (id, title, format_type, storage_path, target_role, published_at)

Storage bucket (e.g., executive-briefings, private by default with signed URLs) for PDFs, playbooks, and briefing videos.

How the frontend connects:

Fetch learning_paths joined with path_milestones, linked courses, and the current user's path_enrollments in one nested Supabase query.

When a learner finishes a module or scenario choice, write to course_completions or scenario_attempts and trigger a lightweight Postgres function/RPC to recalculate path_enrollments.progress_pct so onboarding speed metrics stay accurate.

Security & RLS:

Enable RLS on all path, enrollment, scenario, and briefing tables (plus storage.objects policies for executive-briefings).

Let IDs/admins manage paths, milestones, and scenarios; allow directors to read aggregated progress for their assigned region/team; and allow learners to read published paths/briefings for their role while only reading and updating their own path_enrollments and scenario_attempts using (select auth.uid()).