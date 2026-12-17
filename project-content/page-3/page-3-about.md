Page 3 (AI Content & Prototyping Studio) is your production workbench for turning approved SME intakes and learning objectives into fast, multi-modal course drafts, scenario simulations, field job aids, and localized variants—without starting from a blank page.

What It Should Do
Generate structured prototypes quickly: Take a linked SME intake and learning objectives and draft course outlines, lesson/microlearning scripts, knowledge checks, and branching roleplay scenarios.

Adapt tone, reading level, and language: Tailor copy for frontline field cleaners/techs (clear, action-oriented, mobile/low-reading-load) vs. market/area leaders, and generate versions across supported languages/markets (such as English, Spanish, and Portuguese).

Coordinate multi-modal assets: Track and preview generated/linked assets across formats—video avatar scripts/voiceovers (e.g., Synthesia, ElevenLabs), contextual imagery (e.g., Midjourney, Articulate), and quick-reference field checklists.

Reuse & standardize prompts: Maintain a searchable AI prompt library so outputs stay consistent across domains and sprints, then send drafts to SME review or publish to the Course Library.

User Flow
Load source & parameters: Pick a linked SME intake/gap analysis (or start fresh), confirm learning objectives, select target audience/language, pick output format (Microlearning Module & Video Script, Quick Checklist, Branching Roleplay, Audio Briefing), and set tone/reading level.

Generate & iterate draft: Click Generate Course Prototype (or Regenerate Section on a specific lesson/scenario) to inspect and edit the outline, script, or decision branches inline.

Assemble multi-modal assets: Attach/generate visual prompts, audio/video tracks, or quick-reference checklists and keep versions organized (v1.0, v1.2, etc.).

Hand off: Click Approve & Send to SME to move the item into review/sign-off (and sync with Page 7: Agile Sprint Board), or Export to LMS / publish into Page 4: Course & SOP Library.

Who It Is Accessible To
Instructional Designer / AI Learning Specialist (Admin): Full access to generate/edit prototypes, manage the AI prompt library, attach/generate media assets, and send drafts for review or publish.

SMEs (Regional Ops, Maintenance, Guest/Owner Relations Leads): Read/comment/review access on drafts tied to their intakes or assigned sign-offs (ideally restricted from editing global prompt templates or other domains' work-in-progress drafts unless explicitly permitted).

Market / Area Directors & Ops Leadership: Optional read-only visibility into prototypes/courses relevant to their region or domain.

Frontline Cleaners & Maintenance Techs: Do not use the studio; they receive published modules/job aids via Page 4 and Page 5.

Database Connection (Supabase)
Combine Postgres tables in Supabase with Supabase Storage (for generated audio/images/exports) and Supabase Edge Functions or backend routes (so LLM/media API keys stay server-side rather than exposed in browser code):

Core tables & storage to support Page 3:

course_prototypes (id, intake_id, gap_analysis_id, course_id, title, version_label, language_code, target_audience, tone_spec, status, created_by, updated_at)

prototype_sections (id, prototype_id, section_type, title, script_body, scenario_options, sort_order, updated_at)

learning_assets (id, prototype_id, course_id, asset_type, title, external_url, storage_path, metadata, status, created_at)

ai_prompts (id, title, category, prompt_template, default_model, language_code, created_by, updated_at)

Storage bucket (e.g., course-assets, private by default with signed URLs or controlled access) for audio files, generated images, and job-aid PDFs.

How the frontend connects:

Call a server-side endpoint or Supabase Edge Function when generating/regenerating scripts or assets so API keys remain protected, then save structured output into course_prototypes, prototype_sections, and learning_assets.

Use the Supabase client to load drafts, autosave edits, browse ai_prompts, and update sprint/course status when sending to SME review or publishing.

Security & RLS:

Enable RLS on course_prototypes, prototype_sections, learning_assets, and ai_prompts (plus Storage policies on storage.objects for course-assets).

Enforce role checks via profiles.role (and/or JWT app_metadata) using (select auth.uid()), and keep all third-party AI API keys strictly on the server.