Page 4 (Course & SOP Library) serves as the central, organized catalog for published and in-flight training modules, field SOPs, checklists, and onboarding paths across short-term rental operations and markets. While Page 3 is where you prototype and generate drafts, Page 4 is where everything is indexed, filtered by role/domain/language/status, and launched into learner views or sent back for revision.

What It Should Do
Centralize courses, SOPs, and job aids: Bring microlearning videos, mobile SOP checklists, branching simulations, and onboarding paths together in one searchable catalog.

Filter by role, domain, language, and format: Let users slice materials by audience role (field cleaners/ops, maintenance technicians, guest/owner relations, market/area directors), operational domain, language (such as English, Spanish, Portuguese), and content format.

Manage lifecycle & freshness: Track statuses (Published & Active, Under SME Review, Draft, Archived), SME owners, last-updated timestamps, and completion/rating metrics so outdated SOPs don't stay in circulation.

Provide quick actions: Let IDs/admins view a module, jump straight back into Page 3 (AI Studio) to edit, copy/share links, add new courses, or export catalog summaries.

User Flow
Browse or search: A user opens the library, types a keyword in the catalog search bar (e.g., "Smart Lock" or "Deep-Reset"), and narrows results using left-hand role/domain/language/format filters or top status tabs.

Inspect or launch:

Clicking View Module opens the learner experience (routing field-focused items to Page 5: Mobile-First Field View or leadership/onboarding items to Page 6: Desktop Leadership & Onboarding Paths or a module viewer).

Clicking Edit in AI Studio loads the linked course/prototype in Page 3 for iteration.

Clicking Share Link copies a direct deep link (or pushes/assigns it) for a team or SME.

Create or maintain: Clicking + Add New Course creates a catalog entry (or starts a prototype), while status filters help spot items stuck in Under SME Review or Draft.

Who It Is Accessible To
Instructional Designer / AI Learning Specialist (Admin): Full access to create, edit, filter, publish/unpublish, archive, and export all courses and SOPs across every role, domain, and language.

SMEs (Regional Ops, Maintenance, Guest/Owner Relations Leads): Can browse published materials and inspect/review drafts or SOPs assigned to their domain/team.

Market / Area Directors & Ops Leadership: Can browse courses, SOPs, and completion/rating rollups relevant to their markets and teams.

Frontline Cleaners & Maintenance Techs: May have scoped read access to active modules/SOPs assigned to their role and language, though most day-to-day field usage happens through Page 5 (Mobile-First Field View).

Database Connection (Supabase)
Store the catalog metadata and linked learning assets in Supabase Postgres, paired with Supabase Storage for downloadable/playable media or SOP attachments and Supabase Auth for role- and scope-aware access:

Core tables & storage to support Page 4:

courses (id, title, summary, domain, target_role, format_type, language_code, status, sme_id, thumbnail_path, completion_rate, avg_rating, updated_at)

course_modules or learning_assets (id, course_id, title, asset_type, storage_path, duration_sec, sort_order)

course_enrollments or course_completions (id, course_id, user_id, status, progress_pct, completed_at) (used to aggregate completion counts/rates)

Storage bucket(s) (such as course-assets or sop-resources) for thumbnails, SOP PDFs, and media files, accessed via authenticated or signed URLs as appropriate.

How the frontend connects:

Query courses with filter parameters (domain, target_role, language_code, format_type, status) and text search via the Supabase client, joining profiles for SME names and aggregating completion/rating metrics via a Postgres view or RPC.

Keep mutations (+ Add New Course, status transitions, catalog exports) gated behind authenticated sessions and server/RPC checks where multi-table updates occur.

Security & RLS:

Enable RLS on courses, course_modules / learning_assets, and completion tables (and configure storage.objects policies on any backing buckets).

Allow IDs/admins to create, update, and delete/archive all catalog records; allow SMEs/directors to read records in their scope (and update review notes/status only where permitted); and allow learners to read Published & Active items matching their role/language while only updating their own progress rows.