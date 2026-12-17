Page 2 (SME Intake & Gap Analysis Hub) is where raw operational problems from busy leads (like Regional Directors, Area Managers, and Maintenance Leads) get captured asynchronously, diagnosed for why the gap is happening, and turned into structured learning objectives before you spend time building content.

What It Should Do
Capture async SME submissions: Let operational leads submit messy inputs—voice notes, Zoom transcripts, rough bullet notes, or uploaded SOP docs—without forcing a long live meeting.

Run structured gap analysis: Compare Current State vs. Desired State, separate knowledge/skill gaps from tooling, access, or process gaps (so you don't build a course for something that actually needs a checklist or app fix), and record root causes.

Map curriculum & learning objectives: Turn a diagnosed problem into clear, measurable learning objectives and target formats (e.g., 2-minute mobile microlearning + photo checklist vs. branching scenario).

Convert into action: Move approved items straight into Page 3 (AI Content & Prototyping Studio) to draft materials or onto Page 7 (Agile Sprint Board) to track delivery.

User Flow
Submit or pick an intake: An SME clicks + New Intake Request (or submits via a shared intake link/form) and attaches notes, audio, or a doc; alternatively, you filter the queue (All, Pending Review, In Analysis, Converted to Sprint) and pick an item.

Analyze the gap: Select an intake to load its Current State → Desired State → Learning Intervention workspace, document the root cause and recommended format, and refine the proposed learning objectives.

Hand off to build or sprint:

Click Auto-Draft Course in AI Studio to pre-fill Page 3 with the intake context, root cause, and learning objectives.

Click Create Sprint Ticket to add a card to Page 7 and assign an SME sign-off owner.

Store source files: Upload audio memos, transcripts, or raw SOP files to Supabase Storage and link their storage paths to the intake record.

Who It Is Accessible To
Instructional Designer / AI Learning Specialist (Admin): Full create, edit, gap-analysis, objective-mapping, AI-draft, and sprint-conversion access across all domains and regions.

SMEs (Regional Ops, Maintenance, Guest/Owner Relations Leads): Can submit new intakes, upload reference docs/audio, view their own submissions and items assigned to them, and comment/confirm objectives—without altering global admin settings.

Market / Area Directors & Ops Leadership: Can view intakes, gap analyses, and curriculum maps for their markets/domains to align on priorities.

Frontline Cleaners & Maintenance Techs: Not intended for this hub; they consume finished job aids and microlearning on Page 5.

Database Connection (Supabase)
Pair Postgres tables in Supabase with Supabase Storage (for voice memos, transcripts, and SOP attachments) and optional Edge Functions (for transcription, summarization, or automated gap-triage helpers):

Core tables & storage to support Page 2:

sme_intakes (id, title, domain, region, priority, status, input_type, raw_notes, attachment_path, submitted_by, created_at)

gap_analyses (id, intake_id, current_state, desired_state, gap_type, root_cause, recommended_solution, analyzed_by, updated_at)

learning_objectives (id, gap_analysis_id, objective_text, target_format, target_duration_sec, sort_order)

sprint_items (id, intake_id, course_id, stage, sme_id, priority, due_date) (linked when converted to a sprint)

Storage bucket (e.g., sme-intake-files, kept private by default) storing audio/doc uploads keyed by user/intake path.

How the frontend connects:

Upload attachments directly to the private Supabase Storage bucket from the authenticated client, save the returned object path in sme_intakes.attachment_path, and generate short-lived signed URLs on demand when playing audio or viewing files.

Fetch intakes joined with gap_analyses and learning_objectives via the Supabase client, and use a Postgres transaction or RPC when converting an intake into a sprint item or AI studio draft so status updates stay atomic.

Security & RLS:

Enable RLS on sme_intakes, gap_analyses, and learning_objectives (and configure Storage policies on storage.objects for the bucket).

Allow IDs/admins full management, let SMEs insert intakes and read/update records where they are submitted_by or assigned reviewer, and restrict broad reads/edits according to profiles.role (and region where scoped).
