Page 7 (Agile Sprint Board) is your project-management and sign-off tracker for running multiple course and SOP builds at once across different operational domains (like Housekeeping, Field Tech, Guest Services, and Owner Relations). While Page 3 builds the content and Page 4 catalogs it, Page 7 keeps work moving and prevents bottlenecks when busy Subject Matter Experts (SMEs) need to review drafts.

What It Should Do
Visualize course build stages: Track training items across clear pipeline columns—such as Backlog / Intake, SME Interview, AI Drafting & Prototyping, SME Review, and Deployed / Measuring.

Manage multi-domain sprints: Group builds into time-boxed sprints (e.g., by region or operational priority), show sprint progress, and filter by sprint, domain, priority, or owner.

Track SME sign-offs & nudges: Highlight which SME owes a review, when it's due, and let you send a reminder/nudge or jump straight to the draft.

Connect builds to live impact: Surface completion or SLA movement once a module is deployed so you can see whether the sprint delivered results.

User Flow
Select or filter a sprint: Open the board, pick an active sprint from the sprint selector, and filter cards by domain, priority, or SME if needed.

Create or move cards: Click + Create New Sprint or + in a column to add a build item (or convert an item from Page 2: SME Intake & Gap Analysis), then drag or update a card's status as it moves from intake to AI drafting, SME review, and deployment.

Unblock SME reviews: Open the SME Sign-Off Tracker or click Nudge SME / View Review Draft on a card stuck in SME Review to follow up or open the draft in Page 3.

Confirm deployment impact: Once moved to Deployed / Measuring, check completion rates and operational KPI impact alongside Page 1 and Page 4.

Who It Is Accessible To
Instructional Designer / AI Learning Specialist (Admin): Full access to create sprints, add/edit/move any card, assign SMEs, send nudges, and manage sign-off states.

SMEs (Regional Ops, Maintenance, Guest/Owner Relations Leads): Can view cards/sprints in their domain or assigned to them, leave review feedback/sign-offs, and update review status where permitted.

Market / Area Directors & Ops Leadership: Read-focused visibility into sprints and deliverable timelines relevant to their markets or operational teams.

Frontline Cleaners & Maintenance Techs: Do not use the sprint board; they consume finished training via Page 5.

Database Connection (Supabase)
Store sprints, board items, and SME sign-off records in Supabase Postgres, optionally pairing with Supabase Realtime so card moves and sign-offs update live, and Supabase Edge Functions (or server routes) if Nudge SME sends Slack, email, or WhatsApp notifications:

Core tables to support Page 7:

sprints (id, name, region_or_scope, start_date, end_date, goal_pct, status, created_at)

sprint_items (id, sprint_id, intake_id, course_id, prototype_id, title, domain, priority, stage, progress_note, sme_id, due_date, sort_order, updated_at)

sme_signoffs (id, sprint_item_id, prototype_id, sme_id, status, feedback_notes, due_date, signed_off_at)

profiles (id, full_name, role, region, avatar_url) (joined for SME names, avatars, and role/region checks)

How the frontend connects:

Fetch the active sprint and its sprint_items (joined with profiles and sme_signoffs) via the Supabase client, ordering items by stage and sort_order.

When a card moves columns or reorders, update stage, sort_order, and updated_at in Supabase (using an RPC or batch update if reordering multiple items in a column cleanly), and subscribe to Realtime changes on sprint_items and sme_signoffs if you want multi-user live sync.

Trigger external nudge messages through a backend route or Supabase Edge Function so notification tokens/API keys stay off the client.

Security & RLS:

Enable RLS on sprints, sprint_items, and sme_signoffs.

Grant IDs/admins full read/write/delete access; allow SMEs to read sprints/items in their scope and update sign-off status/notes on items assigned to them (sme_id = (select auth.uid())) without altering unrelated sprint settings; and scope director reads by role/region.