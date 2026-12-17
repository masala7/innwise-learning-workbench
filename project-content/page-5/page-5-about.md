Page 5 (Mobile-First Field View) is the frontline learner portal—and design/preview workspace—built for cleaners, turnover staff, maintenance technicians, and field coordinators working on-site at properties. Because field work happens on phones, often between properties or in low-signal/low-bandwidth spots, it prioritizes speed, clear checklists, offline readiness, and multilingual support.

What It Should Do
Deliver just-in-time field training: Surface short microlearning videos, step-by-step SOP checklists, and urgent troubleshooting guides (such as lockouts, smart locks, or HVAC/pool equipment resets) tailored to the worker's role and location.

Support mobile-first & low-bandwidth realities: Provide an interface built for small screens with offline access, compressed video/audio fallback options, and large, fast search.

Verify task completion: Let workers check off steps, attach photo proof when required, and track progress without getting bogged down in heavy desktop LMS menus.

Enable fast outreach & previewing: Allow IDs/admins to preview the mobile experience, switch languages/regions, trigger quick WhatsApp/SMS links or push nudges to field staff, and monitor completion/photo-verification metrics.

User Flow
Open & scope to the field worker: A cleaner or maintenance tech signs in on mobile and sees a personalized greeting, role/region context, a prominent search bar, urgent quick-actions, and today's assigned SOPs/microlearning.

Execute a checklist or micro-lesson: The worker taps an item (e.g., Property Deep-Reset or Smart Lock Offline Fix), watches a short video/audio guide or steps through a checklist, captures photo verification if required, and marks it complete.

Search under pressure: If a tech is standing in front of an issue, they type a symptom or device name into search to pull up the relevant quick aid immediately.

Admin preview & dispatch (from desktop): An ID/admin opens the page to preview how the portal renders, toggle language/region settings, inspect completion and photo-verification stats, or send a direct link/notification to a field team.

Who It Is Accessible To
Frontline Cleaners, Turnover Staff, Maintenance Techs & Field Coordinators: Primary end users with mobile access to assigned modules, checklists, offline sync, and photo-verification submissions.

Instructional Designer / AI Learning Specialist (Admin): Full access to preview the mobile view, configure field settings/languages/notifications, inspect field engagement analytics, and test content.

Market / Area Directors & SMEs: Read/monitoring visibility into completion and verification progress for their field teams and domains, as permitted by role/region.

Database Connection (Supabase)
Combine Supabase Postgres, Supabase Storage (for photo proof uploads, checklist attachments, and short field media), and Supabase Edge Functions or backend routes (for sending SMS/WhatsApp/push nudges via external providers):

Core tables & storage to support Page 5:

profiles (id, full_name, role, region, preferred_language, phone_or_handle)

courses & course_modules (id, title, domain, target_role, language_code, is_field_ready, requires_photo_proof, duration_sec)

field_checklist_items (id, module_id, step_order, instruction, requires_photo, guidance_note)

field_task_submissions (id, user_id, module_id, status, progress_pct, photo_storage_path, completed_at, region)

Storage bucket(s) (such as field-photo-proofs and course-assets, private by default) to store uploaded verification photos and media files.

How the frontend connects:

Fetch role- and language-filtered modules, checklist steps, and user progress via the Supabase client, and persist step completions and uploaded photo paths in field_task_submissions (using local caching/queueing on the client if you support offline retries, syncing back to Supabase when connectivity returns).

Trigger external SMS/WhatsApp/push notifications through a server route or Supabase Edge Function so messaging API credentials stay off the client.

Security & RLS:

Enable RLS on field_task_submissions, field_checklist_items, and related tables, plus Storage policies on storage.objects for field-photo-proofs.

Allow learners to read published modules/checklists for their scope and insert/update only their own field_task_submissions rows (and own uploaded proof files), while granting IDs/admins broader read/management access and scoping directors/SMEs by role and region using (select auth.uid()).